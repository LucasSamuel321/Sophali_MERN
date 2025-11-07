import express from 'express';
import routers from './routes';
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import dbConnect from './MongoConnection';
import { Stripe } from "stripe";
import { webhookService } from './platform/service';
import { adminController } from './platform/controller';

// Suppress dotenv console logs during testing
dotenv.config({ debug: false });

const PORT = process.env.PORT || 3005;
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string | "dfd");
const app = express();

// CORS middleware
app.use(cors({
    origin: "*",
    credentials: true,
}));

// For webhooks we need raw body; for other endpoints JSON is OK
app.use((req, res, next) => {
  if (req.originalUrl === '/sophali_webhook') {
    // Skip JSON parsing for webhook endpoint
    next();
  } else {
    // Apply JSON parsing for all other endpoints
    bodyParser.json()(req, res, next);
  }
});

// URL encoding middleware (skip for webhook)
app.use((req, res, next) => {
  if (req.originalUrl === '/sophali_webhook') {
    next();
  } else {
    express.urlencoded({ extended: true })(req, res, next);
  }
});

// ScrappingFoodsOfRestaurantService();
// ScrappingRestaurantsService();

// Add logging middleware only in non-test environments
if (process.env.NODE_ENV !== 'test') {
    app.use((req, res, next) => {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
        next();
    });
}

/* 2) Webhook to listen for payment success and credit ledger */
app.post('/sophali_webhook', bodyParser.raw({ type: 'application/json' }), async (req: any, res: any) => {
    try {
        // Verify webhook signature and construct event
        const event = await webhookService.verifyWebhookSignature(req);
        // Process the webhook event
        await webhookService.processWebhookEvent(event);
        
        // Return success response
        const response = webhookService.createWebhookResponse(true);
        res.status(response.status).json(response.data);
        
    } catch (error: any) {
        console.error(`[WEBHOOK] Error:`, error.message);
        
        // Return error response (still 200 to prevent Stripe retries)
        const response = webhookService.createWebhookResponse(false, error.message);
        res.status(response.status).json(response.data);
    }
});

// Only initialize server if this file is run directly (not imported for testing)
if (require.main === module) {
    const dbName = process.env.MONGO_DB_NAME || 'sophali_db';
    
    const initializeServer = async () => {
        try {
            await dbConnect(dbName);
            app.use('/api', routers);
            
            app.listen(PORT,  () => {
                console.log(`Server is running on port ${PORT}`);
            });
        } catch (err) {
            console.error('MongoDB connection error:', err);
        }
    }

    initializeServer();
}

const RegisterAdmin = async () => { 
    await adminController.RegisterAdmin();
}

RegisterAdmin();

export default app;
// Debug: Log incoming requests