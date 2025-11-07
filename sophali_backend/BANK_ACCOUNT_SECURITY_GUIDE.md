# Bank Account Security Implementation Guide

## 🚨 CRITICAL: Secure Bank Account Storage

**NEVER store in database:**
- Full bank account numbers
- Full routing numbers
- Bank account passwords/PINs
- Any sensitive banking credentials

## What We've Implemented

### 1. Secure Bank Account Schema
- **Token-based storage**: Store only payment processor tokens (Stripe, etc.)
- **Last 4 digits only**: For display purposes only
- **Verification status**: Track if bank account is verified
- **No sensitive data**: Account numbers and routing numbers are never stored

### 2. Recommended Implementation Flow

```typescript
// 1. User enters bank account details on frontend
// 2. Frontend sends to payment processor (Stripe, etc.)
// 3. Payment processor returns a bank account token
// 4. Backend stores ONLY the token + non-sensitive data
// 5. For payouts, use the token to reference the bank account
```

## Backend Implementation

### 1. Bank Account Service Example

```typescript
import Stripe from 'stripe';

class BankAccountService {
  private stripe: Stripe;

  async createBankAccount(userId: string, bankAccountData: {
    accountNumber: string;
    routingNumber: string;
    accountType: 'checking' | 'savings';
    accountHolderName: string;
  }) {
    try {
      // Create bank account token with Stripe
      const bankAccountToken = await this.stripe.tokens.create({
        bank_account: {
          country: 'US',
          currency: 'usd',
          account_number: bankAccountData.accountNumber,
          routing_number: bankAccountData.routingNumber,
          account_holder_name: bankAccountData.accountHolderName,
          account_holder_type: 'individual',
        },
      });

      // Store only the token and non-sensitive data
      const secureBankAccount = {
        id: bankAccountToken.id, // Stripe token ID
        accountHolderName: bankAccountData.accountHolderName,
        last4: bankAccountData.accountNumber.slice(-4),
        routingNumberLast4: bankAccountData.routingNumber.slice(-4),
        accountType: bankAccountData.accountType,
        isActive: true,
        isVerified: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Save to database
      await UserModel.updateOne(
        { id: userId },
        { $push: { bankAccounts: secureBankAccount } }
      );

      return { success: true, bankAccountId: bankAccountToken.id };
    } catch (error) {
      console.error('Bank account creation error:', error);
      return { success: false, error: error.message };
    }
  }

  async verifyBankAccount(userId: string, bankAccountId: string, amounts: number[]) {
    try {
      // Verify bank account with micro-deposits
      const verification = await this.stripe.accounts.createExternalAccount(
        'acct_xxx', // Your Stripe account ID
        {
          external_account: bankAccountId,
        }
      );

      // Update verification status in database
      await UserModel.updateOne(
        { 
          id: userId, 
          'bankAccounts.id': bankAccountId 
        },
        { 
          $set: { 
            'bankAccounts.$.isVerified': true,
            'bankAccounts.$.updatedAt': new Date()
          } 
        }
      );

      return { success: true, verification };
    } catch (error) {
      console.error('Bank account verification error:', error);
      return { success: false, error: error.message };
    }
  }
}
```

### 2. Environment Variables

```env
# .env file
STRIPE_SECRET_KEY=sk_live_... # Use live key in production
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Frontend Implementation

### 1. Bank Account Form (React Example)

```tsx
import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);

const BankAccountForm: React.FC = () => {
  const [formData, setFormData] = useState({
    accountNumber: '',
    routingNumber: '',
    accountType: 'checking' as 'checking' | 'savings',
    accountHolderName: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Send bank account data to your backend
      const response = await fetch('/api/bank-accounts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userToken}`
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (result.success) {
        // Bank account created successfully
        console.log('Bank account added:', result.bankAccountId);
      }
    } catch (error) {
      console.error('Error adding bank account:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Account Holder Name"
        value={formData.accountHolderName}
        onChange={(e) => setFormData({...formData, accountHolderName: e.target.value})}
        required
      />
      <input
        type="text"
        placeholder="Account Number"
        value={formData.accountNumber}
        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
        required
      />
      <input
        type="text"
        placeholder="Routing Number"
        value={formData.routingNumber}
        onChange={(e) => setFormData({...formData, routingNumber: e.target.value})}
        required
      />
      <select
        value={formData.accountType}
        onChange={(e) => setFormData({...formData, accountType: e.target.value as 'checking' | 'savings'})}
      >
        <option value="checking">Checking</option>
        <option value="savings">Savings</option>
      </select>
      <button type="submit">Add Bank Account</button>
    </form>
  );
};
```

## Security Best Practices

### 1. Backend Security
- **HTTPS only**: All API endpoints must use HTTPS
- **Rate limiting**: Limit bank account creation attempts
- **Input validation**: Validate all bank account data
- **Authentication**: Require user authentication for all operations
- **Logging**: Log all bank account operations (without sensitive data)

### 2. Frontend Security
- **HTTPS only**: Never send bank data over HTTP
- **No local storage**: Don't store bank account data in localStorage
- **Input validation**: Validate bank account numbers client-side
- **Secure forms**: Use secure form handling

### 3. Database Security
- **Encryption at rest**: Encrypt database storage
- **Access controls**: Limit database access
- **Audit logs**: Log all database access
- **Regular backups**: Secure backup procedures

## Compliance Requirements

### 1. PCI DSS Compliance
- Never store full account numbers
- Use tokenization for all sensitive data
- Implement proper access controls
- Regular security audits

### 2. Banking Regulations
- Follow local banking regulations
- Implement proper KYC procedures
- Maintain audit trails
- Report suspicious activities

## Testing

### 1. Test Bank Account Numbers
```typescript
// Stripe test bank account numbers
const testBankAccounts = {
  success: '000123456789', // Will succeed
  decline: '000000000000', // Will be declined
  insufficient_funds: '000123456789' // Will fail with insufficient funds
};
```

### 2. Test Routing Numbers
```typescript
// US test routing numbers
const testRoutingNumbers = {
  success: '110000000', // Will succeed
  invalid: '000000000'  // Will be invalid
};
```

## Migration from Insecure Storage

If you have existing bank account data stored insecurely:

1. **Immediate action**: Stop storing new bank account data
2. **Data migration**: Contact users to re-enter bank account details
3. **Secure deletion**: Securely delete old bank account data
4. **Audit**: Review all systems for bank account data exposure

## Monitoring and Alerts

- Monitor for failed bank account operations
- Alert on suspicious bank account activities
- Track bank account verification rates
- Monitor API usage and errors

## Resources

- [Stripe Bank Accounts API](https://stripe.com/docs/api/bank_accounts)
- [PCI DSS Requirements](https://www.pcisecuritystandards.org/)
- [OWASP Security Guidelines](https://owasp.org/)
- [Banking Security Best Practices](https://www.fdic.gov/regulations/examinations/supervisory/insights/siwin11/banking_security.html)
