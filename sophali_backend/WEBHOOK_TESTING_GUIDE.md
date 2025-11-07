# Webhook Testing Guide

## Quick Test Commands

### 1. Test Webhook Endpoint
```bash
# Test if your webhook endpoint is accessible
curl -X POST http://localhost:3005/webhook \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'
```

### 2. Test with Stripe CLI (Recommended)
```bash
# Install Stripe CLI first: https://stripe.com/docs/stripe-cli

# Login to your Stripe account
stripe login

# Forward events to your local server
stripe listen --forward-to localhost:3005/webhook

# In another terminal, trigger test events:
stripe trigger payment_intent.succeeded
stripe trigger payment_intent.payment_failed
stripe trigger setup_intent.succeeded
```

### 3. Test with ngrok (Alternative)
```bash
# Install ngrok: https://ngrok.com/
ngrok http 3005

# Use the ngrok URL in Stripe dashboard:
# Example: https://abc123.ngrok.io/webhook
```

## Manual Testing Steps

### 1. Create a Test Payment Intent
```javascript
// Use your existing API endpoint
POST /api/create-payment-intent-for-topup-via-card
{
  "amount": 1000, // $10.00 in cents
  "currency": "usd",
  "user_id": "your-test-user-id"
}
```

### 2. Complete the Payment
- Use Stripe's test card: `4242424242424242`
- Any future expiry date
- Any 3-digit CVC

### 3. Check Webhook Logs
Look for these log messages:
```
[WEBHOOK] Received event: payment_intent.succeeded (ID: evt_...)
[WEBHOOK] Payment succeeded - User: user-id, Amount: 1000, PI: pi_...
[WEBHOOK] Successfully topped up wallet for user user-id with amount 1000
```

### 4. Verify Database
Check that the user's wallet balance was updated:
```javascript
// In your database
db.users.findOne({id: "your-test-user-id"})
// Should show increased walletBalance
```

## Common Test Scenarios

### 1. Successful Payment
- ✅ Payment intent created
- ✅ Payment completed
- ✅ Webhook received
- ✅ Wallet updated

### 2. Failed Payment
- ✅ Payment intent created
- ❌ Payment failed (insufficient funds, declined card, etc.)
- ✅ Webhook received
- ✅ Failure logged

### 3. Invalid Webhook
- ❌ Wrong signature
- ✅ Error logged
- ✅ 400 response sent

### 4. Missing User ID
- ✅ Payment succeeds
- ✅ Webhook received
- ❌ No user_id in metadata
- ✅ Error logged

## Debugging Tips

### 1. Enable Debug Logging
Add this to your webhook handler for more detailed logs:
```javascript
console.log('[WEBHOOK] Full event:', JSON.stringify(event, null, 2));
```

### 2. Check Environment Variables
```bash
# Verify your webhook secret is set
echo $STRIPE_WEBHOOK_SECRET

# Should output: whsec_...
```

### 3. Monitor Stripe Dashboard
- Go to **Developers > Webhooks**
- Click on your webhook endpoint
- Check **Recent deliveries** for success/failure status

### 4. Test Different Events
```bash
# Test various webhook events
stripe trigger payment_intent.succeeded
stripe trigger payment_intent.payment_failed
stripe trigger payment_intent.canceled
stripe trigger setup_intent.succeeded
stripe trigger account.updated
```

## Production Testing

### 1. Use Test Mode
- Always test in Stripe's test mode first
- Use test API keys and webhook secrets
- Use test card numbers

### 2. Gradual Rollout
- Start with a small subset of users
- Monitor webhook success rates
- Gradually increase traffic

### 3. Monitor Metrics
- Webhook delivery success rate
- Payment success rate
- Wallet update success rate
- Error rates

## Troubleshooting Checklist

- [ ] Webhook secret configured correctly
- [ ] Webhook endpoint accessible from internet
- [ ] All required events selected in Stripe dashboard
- [ ] HTTPS enabled (for production)
- [ ] Database connection working
- [ ] User exists in database
- [ ] Payment intent metadata includes user_id
- [ ] No firewall blocking webhook requests
- [ ] Server logs show webhook events
- [ ] Database shows wallet updates

## Test Card Numbers

Use these test card numbers for testing:

- **Successful payment**: `4242424242424242`
- **Declined payment**: `4000000000000002`
- **Insufficient funds**: `4000000000009995`
- **Expired card**: `4000000000000069`
- **Incorrect CVC**: `4000000000000127`

All test cards use:
- Any future expiry date (e.g., 12/25)
- Any 3-digit CVC (e.g., 123)
- Any billing address

## Next Steps After Testing

1. **Implement Idempotency**: Store processed webhook event IDs
2. **Add Monitoring**: Set up alerts for webhook failures
3. **Add Retry Logic**: Handle temporary failures gracefully
4. **Add Notifications**: Send confirmation emails to users
5. **Add Analytics**: Track payment success/failure rates
