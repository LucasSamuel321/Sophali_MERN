# Stripe Webhook Setup Guide

## Overview
This guide explains how to properly set up and use Stripe webhooks for your Sophali payment system.

## What Are Webhooks?
Webhooks are HTTP callbacks that Stripe sends to your server when specific events occur (like successful payments). They ensure your application stays in sync with Stripe's systems.

## Current Implementation

### 1. Webhook Endpoint
Your webhook endpoint is configured at: `POST /webhook`

### 2. Supported Events
The following events are currently handled:

- `payment_intent.succeeded` - When a payment is successfully completed
- `payment_intent.payment_failed` - When a payment fails
- `payment_intent.canceled` - When a payment is canceled
- `setup_intent.succeeded` - When a payment method is successfully set up
- `account.updated` - When a Stripe Connect account is updated

### 3. Security Features
- ✅ Webhook signature verification
- ✅ Raw body parsing for webhook requests
- ✅ Proper error handling and logging
- ✅ Idempotency considerations

## Setup Instructions

### 1. Get Your Webhook Secret
1. Go to your [Stripe Dashboard](https://dashboard.stripe.com)
2. Navigate to **Developers > Webhooks**
3. Click **Add endpoint**
4. Set the endpoint URL to: `https://yourdomain.com/webhook`
5. Select the events you want to listen for:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `payment_intent.canceled`
   - `setup_intent.succeeded`
   - `account.updated`
6. Copy the **Signing secret** (starts with `whsec_`)

### 2. Configure Environment Variables
Add to your `.env` file:
```env
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
```

### 3. Test Your Webhook (Development)

#### Option A: Using Stripe CLI (Recommended)
```bash
# Install Stripe CLI
# https://stripe.com/docs/stripe-cli

# Login to your Stripe account
stripe login

# Forward events to your local server
stripe listen --forward-to localhost:3005/webhook

# In another terminal, trigger a test event
stripe trigger payment_intent.succeeded
```

#### Option B: Using ngrok (Alternative)
```bash
# Install ngrok
# https://ngrok.com/

# Expose your local server
ngrok http 3005

# Use the ngrok URL in Stripe dashboard
# Example: https://abc123.ngrok.io/webhook
```

## How It Works

### Payment Flow with Webhooks

1. **User initiates payment** → Frontend creates payment intent
2. **Payment processed** → Stripe processes the payment
3. **Webhook triggered** → Stripe sends webhook to your server
4. **Wallet updated** → Your server updates user's wallet balance
5. **Confirmation sent** → User receives confirmation

### Webhook Processing Flow

```
Stripe Event → Signature Verification → Event Processing → Database Update → Response
```

## Troubleshooting

### Common Issues

#### 1. Webhook Signature Verification Failed
**Error**: `Webhook signature verification failed`

**Solutions**:
- Verify your `STRIPE_WEBHOOK_SECRET` is correct
- Ensure you're using the raw body for webhook requests
- Check that the webhook secret matches your endpoint

#### 2. Webhook Not Receiving Events
**Symptoms**: No webhook logs in your server

**Solutions**:
- Verify webhook URL is accessible from internet
- Check Stripe dashboard for webhook delivery status
- Ensure events are selected in webhook configuration
- Test with Stripe CLI or ngrok

#### 3. Duplicate Webhook Processing
**Symptoms**: User wallet credited multiple times

**Solutions**:
- Implement idempotency keys in your database
- Check for duplicate event IDs
- Use Stripe's idempotency features

#### 4. User Wallet Not Updated
**Symptoms**: Payment succeeds but wallet balance unchanged

**Solutions**:
- Check webhook logs for errors
- Verify `user_id` is in payment intent metadata
- Ensure user exists in database
- Check database connection

### Debugging Steps

1. **Check Webhook Logs**
   ```bash
   # Look for webhook-related logs
   tail -f your-server-logs | grep WEBHOOK
   ```

2. **Verify Webhook Endpoint**
   ```bash
   # Test your webhook endpoint
   curl -X POST http://localhost:3005/webhook \
     -H "Content-Type: application/json" \
     -d '{"test": "data"}'
   ```

3. **Check Stripe Dashboard**
   - Go to **Developers > Webhooks**
   - Click on your webhook endpoint
   - Check **Recent deliveries** for failed attempts

4. **Monitor Database**
   ```javascript
   // Check if user wallet is being updated
   db.users.findOne({id: "user_id_here"})
   ```

## Security Best Practices

### 1. Always Verify Signatures
```javascript
// Your webhook already does this
event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
```

### 2. Use HTTPS in Production
- Webhooks must be sent to HTTPS endpoints
- Use valid SSL certificates

### 3. Implement Rate Limiting
```javascript
// Add rate limiting for webhook endpoints
const webhookLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/webhook', webhookLimiter);
```

### 4. Log Everything
- Log all webhook events
- Monitor for suspicious activity
- Set up alerts for failed webhooks

## Production Checklist

- [ ] Webhook secret configured
- [ ] HTTPS endpoint available
- [ ] All required events selected
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Monitoring set up
- [ ] Rate limiting enabled
- [ ] Database idempotency implemented

## Testing Checklist

- [ ] Payment intent succeeded webhook
- [ ] Payment intent failed webhook
- [ ] Payment intent canceled webhook
- [ ] Setup intent succeeded webhook
- [ ] Account updated webhook
- [ ] Invalid signature handling
- [ ] Duplicate event handling
- [ ] Database error handling

## Support

If you're still having issues:

1. Check Stripe's [webhook documentation](https://stripe.com/docs/webhooks)
2. Review your webhook logs
3. Test with Stripe CLI
4. Contact Stripe support if needed

## Next Steps

1. **Add Idempotency**: Store processed webhook IDs to prevent duplicates
2. **Add Notifications**: Send email/SMS confirmations to users
3. **Add Analytics**: Track payment success/failure rates
4. **Add Retry Logic**: Handle temporary failures gracefully
5. **Add Monitoring**: Set up alerts for webhook failures
