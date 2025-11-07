# PCI DSS Implementation Guide for Payment Methods

## 🚨 CRITICAL SECURITY REQUIREMENTS

**NEVER store the following sensitive data in your database:**
- Full credit card numbers
- CVV/CVC codes
- Full expiry dates
- PIN numbers
- Magnetic stripe data

## Backend Implementation

### 1. Database Schema (Already Implemented)

The User model now includes:
- `paymentMethods`: Array of payment method references
- `bankAccounts`: For payouts (not payments)

### 2. Payment Processing Flow

```typescript
// 1. User enters card details on frontend
// 2. Frontend sends to payment processor (Stripe, PayPal, etc.)
// 3. Payment processor returns a token
// 4. Backend stores ONLY the token + non-sensitive data
// 5. For future payments, use the token
```

### 3. Required Backend Dependencies

```bash
npm install stripe @types/stripe
npm install express-rate-limit helmet
npm install cors
```

### 4. Security Middleware

```typescript
// Add to your main app.ts or server.ts
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';

// Rate limiting for payment endpoints
const paymentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: 'Too many payment attempts, please try again later'
});

app.use(helmet()); // Security headers
app.use('/api/payment-methods', paymentLimiter);
```

### 5. Environment Variables

```env
# .env file
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
GOOGLE_PAY_MERCHANT_ID=your_merchant_id
APPLE_PAY_MERCHANT_ID=your_merchant_id
```

## Frontend Implementation

### 1. Required Dependencies

```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
npm install @google-pay/button-react
npm install react-apple-pay
```

### 2. Payment Form Components

#### Credit Card Form
```tsx
import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const CreditCardForm = ({ onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    if (!stripe || !elements) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: elements.getElement(CardElement),
    });

    if (error) {
      console.error('[error]', error);
      setLoading(false);
      return;
    }

    // Send to backend
    const response = await fetch('/api/payment-methods/card', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paymentToken: paymentMethod.id,
        last4: paymentMethod.card.last4,
        brand: paymentMethod.card.brand,
        expiryMonth: paymentMethod.card.exp_month,
        expiryYear: paymentMethod.card.exp_year,
        cardholderName: paymentMethod.billing_details.name
      })
    });

    if (response.ok) {
      onSuccess();
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button type="submit" disabled={!stripe || loading}>
        {loading ? 'Adding...' : 'Add Card'}
      </button>
    </form>
  );
};
```

#### Google Pay Button
```tsx
import React from 'react';
import { GooglePayButton } from '@google-pay/button-react';

const GooglePayComponent = ({ onSuccess }) => {
  const handleGooglePayPayment = async (paymentData) => {
    try {
      const response = await fetch('/api/payment-methods/google-pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          googlePayToken: paymentData.paymentMethodData.tokenizationData.token
        })
      });

      if (response.ok) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error adding Google Pay:', error);
    }
  };

  return (
    <GooglePayButton
      environment="TEST"
      paymentRequest={{
        apiVersion: 2,
        apiVersionMinor: 0,
        allowedPaymentMethods: [
          {
            type: 'CARD',
            parameters: {
              allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
              allowedCardNetworks: ['MASTERCARD', 'VISA'],
            },
            tokenizationSpecification: {
              type: 'PAYMENT_GATEWAY',
              parameters: {
                gateway: 'stripe',
                gatewayMerchantId: 'exampleGatewayMerchantId',
              },
            },
          },
        ],
        merchantInfo: {
          merchantId: '12345678901234567890',
          merchantName: 'Demo Merchant',
        },
        transactionInfo: {
          totalPriceStatus: 'FINAL',
          totalPriceLabel: 'Total',
          totalPrice: '0.00',
          currencyCode: 'USD',
          countryCode: 'US',
        },
      }}
      onLoadPaymentData={handleGooglePayPayment}
    />
  );
};
```

#### Apple Pay Button
```tsx
import React from 'react';
import ApplePayButton from 'react-apple-pay';

const ApplePayComponent = ({ onSuccess }) => {
  const handleApplePayPayment = async (paymentData) => {
    try {
      const response = await fetch('/api/payment-methods/apple-pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applePayToken: paymentData.token
        })
      });

      if (response.ok) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error adding Apple Pay:', error);
    }
  };

  return (
    <ApplePayButton
      onPaymentAuthorized={handleApplePayPayment}
      onPaymentButtonPressed={() => {}}
      onValidateMerchant={() => {}}
      merchantIdentifier="merchant.com.yourapp"
      supportedNetworks={['visa', 'masterCard', 'amex']}
      countryCode="US"
      buttonType="plain"
      buttonStyle="black"
    />
  );
};
```

### 3. Payment Methods List Component

```tsx
import React, { useState, useEffect } from 'react';

const PaymentMethodsList = () => {
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    try {
      const response = await fetch('/api/payment-methods/my-payment-methods');
      const data = await response.json();
      setPaymentMethods(data.paymentMethods);
    } catch (error) {
      console.error('Error fetching payment methods:', error);
    } finally {
      setLoading(false);
    }
  };

  const setDefault = async (methodId) => {
    try {
      await fetch('/api/payment-methods/set-default', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentMethodId: methodId })
      });
      fetchPaymentMethods(); // Refresh list
    } catch (error) {
      console.error('Error setting default:', error);
    }
  };

  const removeMethod = async (methodId) => {
    if (window.confirm('Are you sure you want to remove this payment method?')) {
      try {
        await fetch('/api/payment-methods/remove', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ paymentMethodId: methodId })
        });
        fetchPaymentMethods(); // Refresh list
      } catch (error) {
        console.error('Error removing method:', error);
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Payment Methods</h2>
      {paymentMethods.map(method => (
        <div key={method.id} className="payment-method-item">
          <div>
            {method.type === 'card' && (
              <span>{method.brand} •••• {method.last4}</span>
            )}
            {method.type === 'google_pay' && <span>Google Pay</span>}
            {method.type === 'apple_pay' && <span>Apple Pay</span>}
            {method.isDefault && <span className="default-badge">Default</span>}
          </div>
          <div>
            {!method.isDefault && (
              <button onClick={() => setDefault(method.id)}>
                Set as Default
              </button>
            )}
            <button onClick={() => removeMethod(method.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
```

## Security Checklist

### Backend Security
- [ ] HTTPS only (no HTTP)
- [ ] Input validation and sanitization
- [ ] Rate limiting on payment endpoints
- [ ] Authentication middleware
- [ ] CORS configuration
- [ ] Security headers (helmet)
- [ ] Logging and monitoring
- [ ] Regular security audits

### Frontend Security
- [ ] HTTPS only
- [ ] No sensitive data in localStorage/sessionStorage
- [ ] Secure communication with backend
- [ ] Input validation
- [ ] Error handling without exposing sensitive info

### PCI DSS Compliance
- [ ] No card data stored in database
- [ ] Use payment processor tokens
- [ ] Secure transmission (HTTPS)
- [ ] Access controls
- [ ] Audit logging
- [ ] Regular security testing

## Testing

### Test Cards (Stripe)
- Visa: 4242 4242 4242 4242
- MasterCard: 5555 5555 5555 4444
- American Express: 3782 822463 10005

### Test Environment
- Use test API keys
- Test with small amounts
- Verify error handling
- Test all payment methods

## Production Deployment

1. **SSL Certificate**: Ensure HTTPS is enabled
2. **Environment Variables**: Use production API keys
3. **Monitoring**: Set up logging and alerting
4. **Backup**: Regular database backups
5. **Updates**: Keep dependencies updated
6. **Compliance**: Regular PCI DSS audits

## Common Mistakes to Avoid

1. **Storing card data**: Never store full card numbers
2. **Logging sensitive data**: Don't log payment tokens
3. **Weak authentication**: Implement proper user authentication
4. **Missing validation**: Validate all inputs
5. **No error handling**: Handle errors gracefully
6. **Insecure transmission**: Always use HTTPS

## Support and Resources

- [Stripe Documentation](https://stripe.com/docs)
- [Google Pay API](https://developers.google.com/pay/api)
- [Apple Pay Documentation](https://developer.apple.com/apple-pay/)
- [PCI DSS Official Site](https://www.pcisecuritystandards.org/)

Remember: Security is not a one-time task. Regularly review and update your security measures!
