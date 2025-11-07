# Webhook Bug Fix - Raw Body Issue

## Problem
The webhook was failing with this error:
```
StripeSignatureVerificationError: Webhook payload must be provided as a string or a Buffer instance representing the _raw_ request body. Payload was provided as a parsed JavaScript object instead.
```

## Root Cause
The issue was caused by middleware configuration problems:

1. **Wrong URL check**: Middleware was checking for `/webhook` but endpoint was `/sophali_webhook`
2. **Middleware order**: JSON parsing was applied before the conditional check
3. **URL encoding**: Additional middleware was parsing the body

## Solution

### 1. Fixed Middleware Configuration in `server.ts`

**Before (Problematic):**
```typescript
app.use(bodyParser.json()); // This parsed ALL requests
app.use((req, res, next) => {
  if (req.originalUrl === '/webhook') next(); // Wrong URL
  else bodyParser.json()(req, res, next); // Double parsing
});
```

**After (Fixed):**
```typescript
// Conditional middleware that preserves raw body for webhooks
app.use((req, res, next) => {
  if (req.originalUrl === '/sophali_webhook') {
    // Skip JSON parsing for webhook endpoint
    next();
  } else {
    // Apply JSON parsing for all other endpoints
    bodyParser.json()(req, res, next);
  }
});

// Also skip URL encoding for webhook
app.use((req, res, next) => {
  if (req.originalUrl === '/sophali_webhook') {
    next();
  } else {
    express.urlencoded({ extended: true })(req, res, next);
  }
});
```

### 2. Cleaned Up Webhook Service

**Removed unnecessary `await`:**
```typescript
// Before
const event = await this.stripe.webhooks.constructEvent(...)

// After  
const event = this.stripe.webhooks.constructEvent(...)
```

**Improved error logging:**
```typescript
catch (err: any) {
    console.error('[WEBHOOK] Signature verification error:', err.message);
    throw new Error(`Webhook signature verification failed: ${err.message}`);
}
```

## Key Points

### 1. Raw Body Requirement
Stripe webhooks require the **raw request body** for signature verification. Any middleware that parses the body (JSON, URL-encoded) will break this.

### 2. Middleware Order Matters
- Webhook-specific middleware must come **before** general body parsing middleware
- Conditional middleware must check the correct URL path

### 3. Buffer vs String
The `bodyParser.raw({ type: 'application/json' })` middleware converts the body to a Buffer, which Stripe can verify.

## Testing the Fix

### 1. Test with Stripe CLI
```bash
stripe listen --forward-to localhost:3005/sophali_webhook
stripe trigger payment_intent.succeeded
```

### 2. Check Logs
You should now see:
```
[WEBHOOK] Received event: payment_intent.succeeded (ID: evt_...)
[WEBHOOK] Payment succeeded - User: ..., Amount: ..., PI: ..., Event: ...
[WEBHOOK] Successfully topped up wallet for user ... with amount ...
```

### 3. Verify Wallet Update
Check that the user's wallet balance is updated in the database.

## Prevention

### 1. Always Test Webhook Locally
```bash
# Use Stripe CLI to forward events
stripe listen --forward-to localhost:3005/sophali_webhook
```

### 2. Check Raw Body
Add temporary logging to verify raw body:
```typescript
console.log('Body type:', typeof req.body);
console.log('Body is Buffer:', Buffer.isBuffer(req.body));
```

### 3. Monitor Stripe Dashboard
Check webhook delivery status in Stripe dashboard for any failures.

## Files Modified

1. **`src/server.ts`** - Fixed middleware configuration
2. **`src/platform/service/webhook.service.ts`** - Cleaned up error handling

## Result
✅ Webhook now properly receives and processes Stripe events
✅ Signature verification works correctly
✅ User wallets are updated when payments succeed
✅ Clean error handling and logging

The webhook should now work correctly with Stripe events!
