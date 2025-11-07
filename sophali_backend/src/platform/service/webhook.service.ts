import Stripe from 'stripe';
import { userService } from './index';
import dotenv from 'dotenv';

dotenv.config({ debug: false });

const stripePercentFee = Number(process.env.STRIPE_PERCENT_FEE || 0.029);
const stripeFixedFee = Number(process.env.STRIPE_FIXED_FEE || 30);
const stripeACHFee = Number(process.env.STRIPE_ACH_FEE || 0.008);

interface WebhookEvent {
    id: string;
    type: string;
    data: {
        object: any;
    };
}

interface PaymentIntent {
    id: string;
    amount: number;
    metadata?: {
        user_id?: string;
        type?: string;
    };
    last_payment_error?: {
        code?: string;
    };
}

interface SetupIntent {
    id: string;
    metadata?: {
        user_id?: string;
    };
}

interface Account {
    id: string;
    capabilities?: any;
    requirements?: any;
}

class WebhookService {
    private stripe: Stripe;

    constructor() {
        this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
    }

    /**
     * Verify webhook signature and construct event
     */
    async verifyWebhookSignature(req: any): Promise<WebhookEvent> {
        const sig = req.headers['stripe-signature'];
        
        // Validate webhook secret exists
        if (!process.env.STRIPE_WEBHOOK_SECRET) {
            throw new Error('STRIPE_WEBHOOK_SECRET not configured');
        }
        try {
            const event = this.stripe.webhooks.constructEvent(
                req.body, 
                sig, 
                process.env.STRIPE_WEBHOOK_SECRET as string
            );
            return event;
        } catch (err: any) {
            console.error('[WEBHOOK] Signature verification error:', err.message);
            throw new Error(`Webhook signature verification failed: ${err.message}`);
        }
    }

    /**
     * Process webhook event based on event type
     */
    async processWebhookEvent(event: WebhookEvent): Promise<void> {
        console.log(`[WEBHOOK] Received event: ${event.type} (ID: ${event.id})`);

        switch (event.type) {
            case 'payment_intent.succeeded':
                await this.handlePaymentIntentSucceeded(event);
                break;
            case 'payment_intent.payment_failed':
                await this.handlePaymentIntentFailed(event);
                break;
            case 'payment_intent.canceled':
                await this.handlePaymentIntentCanceled(event);
                break;
            case 'setup_intent.succeeded':
                await this.handleSetupIntentSucceeded(event);
                break;
            case 'account.updated':
                await this.handleAccountUpdated(event);
                break;
            default:
                console.log(`[WEBHOOK] Unhandled event type: ${event.type}`);
        }
    }

   

    /**
     * Handle successful payment intent
     */
    private async handlePaymentIntentSucceeded(event: WebhookEvent): Promise<void> {
        try {

            const paymentIntent: PaymentIntent = event.data.object;
            const paymentType = paymentIntent.metadata?.type;
            const userId = paymentIntent.metadata?.user_id;
            const amount = paymentIntent.amount;
            const paymentIntentId = paymentIntent.id;
            const eventId = event.id;
            if(!userId) {
                console.log("UsetId no exist");
                return;
            }
            if(!paymentType) {
                console.log("paymentType no exist");
                return;
            }
            if(userId && paymentType && paymentType === "card") {
                const stripeFee = Math.round(amount * stripePercentFee + stripeFixedFee);
                // Round topUpAmount: e.g. 45.4 to 45, 45.5 to 46
                const topUpAmount = amount - stripeFee;
                await userService.topupUserWallet(userId, topUpAmount);
            } else if( paymentType === "bank") {
                const stripeFee = Math.round(amount * stripeACHFee);
                const topUpAmount = amount - stripeFee;
                await userService.topupUserWallet(userId, topUpAmount);
            } else {

            }
            // console.log("paymentIntent", paymentIntent);
            console.log("*************************")
            console.log(`[WEBHOOK] Payment succeeded - User: ${userId}, Amount: ${amount}, PI: ${paymentIntentId}, Event: ${eventId}`);

            console.log(`[WEBHOOK] Successfully topped up wallet for user ${userId} with amount ${amount}`);

            // TODO: Store webhook event ID to prevent duplicates
            // await webhookEventDA.create({ eventId, processedAt: new Date() });

            // TODO: Add ledger entry, send confirmation email, etc.

        } catch (error: any) {
            console.error(`[WEBHOOK] Failed to process payment for user`, error);
            throw error;
        }
    }

    /**
     * Handle failed payment intent
     */
    private async handlePaymentIntentFailed(event: WebhookEvent): Promise<void> {
        const paymentIntent: PaymentIntent = event.data.object;
        const userId = paymentIntent.metadata?.user_id;
        const failureCode = paymentIntent.last_payment_error?.code;

        console.log(`[WEBHOOK] Payment failed - User: ${userId}, Code: ${failureCode}`);

        // TODO: Handle failed payments - notify user, log for retry, etc.
        // Examples:
        // - Send failure notification to user
        // - Log for retry analysis
        // - Update payment status in database
        // - Trigger alternative payment methods
    }

    /**
     * Handle canceled payment intent
     */
    private async handlePaymentIntentCanceled(event: WebhookEvent): Promise<void> {
        const paymentIntent: PaymentIntent = event.data.object;
        const userId = paymentIntent.metadata?.user_id;

        console.log(`[WEBHOOK] Payment canceled - User: ${userId}`);

        // TODO: Handle canceled payments
        // Examples:
        // - Update payment status in database
        // - Release any held resources
        // - Send cancellation notification to user
    }

    /**
     * Handle successful setup intent (payment method setup)
     */
    private async handleSetupIntentSucceeded(event: WebhookEvent): Promise<void> {
        const setupIntent: SetupIntent = event.data.object;
        const userId = setupIntent.metadata?.user_id;

        console.log(`[WEBHOOK] Setup intent succeeded - User: ${userId}`);

        // TODO: Handle successful payment method setup
        // Examples:
        // - Mark payment method as verified
        // - Update user's default payment method
        // - Send confirmation to user
    }

    /**
     * Handle account updates (for Stripe Connect accounts)
     */
    private async handleAccountUpdated(event: WebhookEvent): Promise<void> {
        const account: Account = event.data.object;

        console.log(`[WEBHOOK] Account updated - Account: ${account.id}`);

        // TODO: Handle account updates (capabilities, requirements, etc.)
        // Examples:
        // - Update merchant account status
        // - Check for new requirements
        // - Update account capabilities
        // - Notify merchant of status changes
    }

    /**
     * Create webhook response
     */
    createWebhookResponse(success: boolean, error?: string) {
        return {
            status: success ? 200 : 200, // Always return 200 to Stripe
            data: {
                received: true,
                ...(error && { error })
            }
        };
    }
}

export default WebhookService;
