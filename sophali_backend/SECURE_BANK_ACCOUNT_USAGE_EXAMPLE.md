# Secure Bank Account Implementation - Usage Examples

## Overview

This guide shows how to use the updated PaymentService with secure bank account handling. The service now follows PCI DSS compliance and uses token-based storage instead of storing sensitive bank account data directly.

## Key Changes Made

1. **Fixed Stripe Error**: Removed invalid `account_holder_type` parameter
2. **Removed Hardcoded Data**: No more test bank account numbers in production code
3. **Secure Token-Based Approach**: Bank accounts are now handled using Stripe tokens
4. **Updated Interfaces**: Removed insecure bank account fields from UserProfileData

## Usage Examples

### 1. Creating a Stripe Connect Account (Merchant Registration)

```typescript
import PaymentService from './src/platform/service/payment.servie';

const paymentService = new PaymentService();

// Create a Stripe Connect account for a merchant
const userData = {
  first_name: "John",
  last_name: "Doe",
  screenName: "johndoe",
  gender: 0, // 0: Male, 1: Female
  email: "john@example.com",
  phone_number: "+1234567890",
  password: "securepassword",
  streetNumber: "123",
  streetDirection: "N",
  streetName: "Main St",
  city: "New York",
  state: "NY",
  zipCode: "10001",
  country: 0, // 0: US, 1: Canada
  // Note: No bank account data here - handled separately
};

const result = await paymentService.createStripeConnectAccount(userData);

if (result.status === "success") {
  console.log("Stripe Connect account created:", result.data.stripe_account_id);
  // Store the stripe_account_id in your user record
} else {
  console.error("Failed to create account:", result.message);
}
```

### 2. Adding a Bank Account Securely (Step-by-Step)

```typescript
// Step 1: Create a bank account token (this is secure)
const bankAccountData = {
  accountNumber: "000123456789", // User's actual account number
  routingNumber: "110000000",    // User's actual routing number
  accountHolderName: "John Doe",
  accountHolderType: "individual", // Must be 'individual' or 'company'
  country: "US",
  currency: "usd"
};

const tokenResult = await paymentService.createBankAccountToken(bankAccountData);

if (tokenResult.status === "success") {
  const bankAccountToken = tokenResult.data.token;
  const bankAccountInfo = tokenResult.data.bank_account;
  
  // Step 2: Add the bank account to the Connect account
  const stripeAccountId = "acct_xxx"; // From step 1
  const addResult = await paymentService.addBankAccountToConnectAccount(
    stripeAccountId,
    bankAccountToken
  );
  
  if (addResult.status === "success") {
    // Step 3: Store only the secure data in your database
    const secureBankAccount = {
      id: addResult.data.external_account_id, // Stripe's external account ID
      accountHolderName: bankAccountInfo.account_holder_name,
      last4: bankAccountInfo.last4,
      bankName: bankAccountInfo.bank_name,
      accountType: "Checking", // From your form
      isActive: true,
      isVerified: false, // Will be true after verification
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    // Save to your database using the updated User model
    await UserModel.updateOne(
      { id: userId },
      { $push: { bankAccounts: secureBankAccount } }
    );
    
    console.log("Bank account added securely!");
  }
}
```

### 3. Bank Account Verification (Micro-Deposits)

```typescript
// After Stripe sends micro-deposits to the user's bank account
// User enters the amounts they received

const verificationAmounts = [32, 45]; // User enters these amounts

const verifyResult = await paymentService.verifyBankAccount(
  stripeAccountId,
  externalAccountId,
  verificationAmounts
);

if (verifyResult.status === "success") {
  // Update verification status in database
  await UserModel.updateOne(
    { 
      id: userId, 
      'bankAccounts.id': externalAccountId 
    },
    { 
      $set: { 
        'bankAccounts.$.isVerified': true,
        'bankAccounts.$.updatedAt': new Date()
      } 
    }
  );
  
  console.log("Bank account verified successfully!");
}
```

### 4. Creating Payouts (Withdrawals)

```typescript
// Create a payout to the merchant's verified bank account
const payoutResult = await paymentService.createMerchantWithdrawal(
  stripeAccountId,
  10000, // $100.00 in cents
  'usd'
);

if (payoutResult.status === "success") {
  console.log("Payout created:", payoutResult.data.id);
} else {
  console.error("Payout failed:", payoutResult.message);
}
```

### 5. Frontend Integration Example

```typescript
// Frontend form submission
const handleBankAccountSubmit = async (formData) => {
  try {
    // Send bank account data to your backend
    const response = await fetch('/api/bank-accounts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userToken}`
      },
      body: JSON.stringify({
        accountNumber: formData.accountNumber,
        routingNumber: formData.routingNumber,
        accountHolderName: formData.accountHolderName,
        accountHolderType: 'individual', // or 'company'
        accountType: formData.accountType // 'Checking' or 'Savings'
      })
    });

    const result = await response.json();
    
    if (result.success) {
      // Show success message
      alert('Bank account added successfully! Please check for micro-deposits.');
    } else {
      // Show error message
      alert('Failed to add bank account: ' + result.message);
    }
  } catch (error) {
    console.error('Error:', error);
    alert('An error occurred. Please try again.');
  }
};
```

## Backend API Endpoint Example

```typescript
// Express.js route handler
app.post('/api/bank-accounts', authenticateUser, async (req, res) => {
  try {
    const { accountNumber, routingNumber, accountHolderName, accountHolderType, accountType } = req.body;
    const userId = req.user.id;
    
    // Step 1: Create bank account token
    const tokenResult = await paymentService.createBankAccountToken({
      accountNumber,
      routingNumber,
      accountHolderName,
      accountHolderType,
      country: 'US',
      currency: 'usd'
    });
    
    if (tokenResult.status !== "success") {
      return res.status(400).json({
        success: false,
        message: tokenResult.message
      });
    }
    
    // Step 2: Add to Connect account
    const user = await UserModel.findOne({ id: userId });
    if (!user.stripe_account_id) {
      return res.status(400).json({
        success: false,
        message: "Stripe account not found. Please complete merchant registration first."
      });
    }
    
    const addResult = await paymentService.addBankAccountToConnectAccount(
      user.stripe_account_id,
      tokenResult.data.token
    );
    
    if (addResult.status !== "success") {
      return res.status(400).json({
        success: false,
        message: addResult.message
      });
    }
    
    // Step 3: Store secure data in database
    const secureBankAccount = {
      id: addResult.data.external_account_id,
      accountHolderName,
      last4: tokenResult.data.bank_account.last4,
      bankName: tokenResult.data.bank_account.bank_name,
      accountType,
      isActive: true,
      isVerified: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    await UserModel.updateOne(
      { id: userId },
      { $push: { bankAccounts: secureBankAccount } }
    );
    
    res.json({
      success: true,
      message: "Bank account added successfully. Please check for micro-deposits.",
      bankAccountId: addResult.data.external_account_id
    });
    
  } catch (error) {
    console.error('Bank account creation error:', error);
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again."
    });
  }
});
```

## Security Benefits

1. **No Sensitive Data Storage**: Account numbers and routing numbers are never stored in your database
2. **Token-Based Security**: Uses Stripe's secure tokenization system
3. **PCI DSS Compliance**: Follows industry security standards
4. **Verification Required**: Bank accounts must be verified before use
5. **Audit Trail**: All operations are logged by Stripe

## Testing

Use Stripe's test bank account numbers for development:

```typescript
// Test bank account numbers (Stripe test mode)
const testBankAccounts = {
  success: '000123456789',     // Will succeed
  decline: '000000000000',     // Will be declined
  insufficient_funds: '000123456789' // Will fail with insufficient funds
};

// Test routing numbers
const testRoutingNumbers = {
  success: '110000000',        // Will succeed
  invalid: '000000000'         // Will be invalid
};
```

## Migration from Old System

If you have existing bank account data:

1. **Stop using old methods**: Don't create new accounts with the old approach
2. **Migrate existing data**: Contact users to re-enter bank account details
3. **Secure deletion**: Remove old bank account data from your database
4. **Update frontend**: Use the new secure form handling

## Error Handling

Common errors and solutions:

- **"account_holder_type must be individual or company"**: Use 'individual' or 'company', not 'checking' or 'savings'
- **"Stripe Connect approval required"**: You need Stripe Connect approval for Connect accounts
- **"Invalid bank account"**: Check account number and routing number format
- **"Verification required"**: Bank account needs micro-deposit verification

## Resources

- [Stripe Connect Documentation](https://stripe.com/docs/connect)
- [Stripe Bank Accounts API](https://stripe.com/docs/api/bank_accounts)
- [PCI DSS Compliance Guide](https://www.pcisecuritystandards.org/)
- [Stripe Test Data](https://stripe.com/docs/testing)
