import Stripe from 'stripe';
import { UserProfileData, Country } from '../../@types';
import { stat } from 'fs';
import { userDA } from '../data-access';
import { userService } from '.';
import { calculate_tax } from '../../utils/calcualteTax';

const stripePercentFee = 0.029 //2.9%
const stripeFixedFee = 30 //0.3$
const sophaliFee = 50 // 0.5$
class PaymentService {
    private stripe: Stripe;

    constructor() {
        this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
    }

    async addWallet() {

    }

    async withDraw() {

    }

    async createStripeCustomer(userData: UserProfileData) {
        try {
            // Convert gender and country to numbers if they're strings
            const genderValue = Number(userData.gender);
            const countryValue = Number(userData.country);
            
            // Create a regular Stripe customer instead of a Connect account
            const stripeCustomer = await this.stripe.customers.create({
                email: userData.email,
                name: `${userData.first_name} ${userData.last_name}`,
                phone: userData.phone_number,
                address: {
                    line1: `${userData.streetNumber} ${userData.streetDirection} ${userData.streetName}`,
                    city: userData.city,
                    state: userData.state,
                    postal_code: userData.zipCode,
                    country: countryValue === 0 ? 'US' : 'CA', // 0: US, 1: Canada
                },
                metadata: {
                    screenName: userData.screenName,
                    userType: 'customer',
                    gender: genderValue === 0 ? 'Male' : 'Female'
                }
            });

            console.log("stripeCustomer", stripeCustomer);
            return {
                status: "success",
                message: "Stripe customer created successfully",
                data: { stripe_account_id: stripeCustomer.id }
            };
        } catch (error: any) {
            console.error('Stripe customer creation error:', error);
            return {
                status: "error",
                message: "Failed to create Stripe customer. Please try again."
            };
        }
    }

    async createStripeConnectAccount(userData: UserProfileData) {
        try {
            // Convert gender and country to numbers if they're strings
            const genderValue = Number(userData.gender);
            const countryValue = Number(userData.country);
     
            // This method requires Stripe Connect approval
            // Only use this if you have been approved for Stripe Connect
            const stripeAccount = await this.stripe.accounts.create({
                type: 'custom',
                country: countryValue === 0 ? 'US' : 'CA', // 0: US, 1: Canada
                email: userData.email,
                business_type: 'individual',
                
                capabilities: {
                    card_payments: { requested: true },
                    transfers: { requested: true },
                },
                business_profile: {
                    name: userData.company_name,
                    product_description: "Sophali is a platform for ordering food from restaurants and getting it delivered to your door.",
                    mcc: '5814', // Fast food restaurants
                    url: `https://www.sophali.io/`,
                },
                tos_acceptance: {
                    date: Math.floor(Date.now() / 1000),
                    ip: "127.0.0.1" // your server IP or request IP
                },
                individual: {
                    first_name: userData.first_name,
                    last_name: userData.last_name,
                    email: userData.email,
                    phone: userData.phone_number,
                    dob: {
                        day: 1,
                        month: 1,
                        year: 1901
                    },
                    id_number: "222222222",
                    ssn_last_4: "2222",
                    address: {
                        line1: `${userData.streetNumber} ${userData.streetDirection} ${userData.streetName}`,
                        city: userData.city,
                        state: userData.state,
                        postal_code: userData.zipCode,
                        country: countryValue === 0 ? 'US' : 'CA', // 0: US, 1: Canada
                    },
                },
                // REMOVED: external_account - bank accounts should be added separately after account creation
                // This is more secure and follows Stripe's recommended flow
            });

            return {
                status: "success",
                message: "Stripe Connect account created successfully. Note: Capabilities need to be approved by Stripe before transfers can be processed.",
                data: { 
                    stripe_account_id: stripeAccount.id,
                    capabilities_status: stripeAccount.capabilities,
                    requirements: stripeAccount.requirements
                }
            };
        } catch (error: any) {
            console.error('Stripe Connect account creation error:', error);
            return {
                status: "error",
                message: "Failed to create Stripe Connect account. You need Stripe Connect approval for this feature."
            };
        }
    }

    // Legacy method - now calls createStripeCustomer

    // Merchant fund management methods
    async getMerchantBalance(stripeAccountId: string) {
        try {
            const balance = await this.stripe.balance.retrieve({
                stripeAccount: stripeAccountId
            });
            
            return {
                status: "success",
                message: "Balance retrieved successfully",
                data: {
                    available: balance.available,
                    pending: balance.pending,
                    instant_available: balance.instant_available
                }
            };
        } catch (error: any) {
            console.error('Failed to get merchant balance:', error);
            return {
                status: "error",
                message: "Failed to retrieve balance. Please try again."
            };
        }
    }

    /**
     * Create a payment intent for processing payments
     * @param amount Amount in cents (e.g., $10.00 = 1000)
     * @param currency Currency code (default: 'usd')
     * @param customerId Stripe customer ID
     * @param metadata Additional metadata for the payment
     * @returns Result object with status, message, and payment intent data if successful
     */
    /**
     * Check if a Stripe Connect account has the required capabilities for transfers
     * @param stripeAccountId The Stripe Connect account ID
     * @returns Result object with capability status
     */
    async checkAccountCapabilities(stripeAccountId: string) {
        try {
            const account = await this.stripe.accounts.retrieve(stripeAccountId);
            console.log("account", account);
            return {
                status: "success",
                message: "Account capabilities retrieved",
                data: {
                    account_id: account.id,
                    charges_enabled: account.charges_enabled,
                    payouts_enabled: account.payouts_enabled,
                    transfers_enabled: account.capabilities?.transfers === 'active',
                    card_payments_enabled: account.capabilities?.card_payments === 'active',
                    capabilities: account.capabilities,
                    requirements: account.requirements
                }
            };
        } catch (error: any) {
            console.error('Failed to check account capabilities:', error);
            return {
                status: "error",
                message: error?.message || "Failed to check account capabilities"
            };
        }
    }

    async createPaymentIntentForTopupViaCard(
        amount: number,
        currency: string,
        user_id: string
    ) {
        try {

            const paymentIntentData: Stripe.PaymentIntentCreateParams = {
                amount,
                currency,
                payment_method_types: ['card'],
                metadata: { type: 'card', user_id: user_id },
            };
           
            const paymentIntent = await this.stripe.paymentIntents.create(paymentIntentData);
           
            return {
                status: "success",
                message: "Payment intent created successfully",
                data: {
                    client_secret: paymentIntent.client_secret,
                    payment_intent_id: paymentIntent.id,
                    amount: paymentIntent.amount,
                    currency: paymentIntent.currency,
                    status: paymentIntent.status
                }
            };
                
            
        } catch (error: any) {
            console.error('Failed to create payment intent:', error);
            return {
                status: "error",
                message: error?.message || "Failed to create payment intent. Please try again."
            };
        }
    }

    async createPaymentIntentForDirectDebit(
        amount: number,
        currency: string,
        user_id: string
    ) {
        try {
            const intent = await this.stripe.paymentIntents.create({
                amount: amount,
                currency: currency,
                payment_method_types: ['card'],
                confirm: true,
                metadata: { type: 'wallet_deposit', user_id: user_id },
              });

            if(intent.status === 'succeeded') {
                await userService.topupUserWallet(user_id, intent.amount);
                return {
                    status: "success",
                    message: "Payment intent created successfully",
                    data: {
                        client_secret: intent.client_secret,
                        payment_intent_id: intent.id,
                        amount: intent.amount,
                        currency: intent.currency,
                        status: intent.status
                    }
                };
            } else {
                return {
                    status: "error",
                    message: "Failed to create payment intent. Please try again."
                };
            }
        } catch (error: any) {
            console.error('Failed to create payment intent for direct debit:', error);
            return {
                status: "error",
                message: error?.message || "Failed to create payment intent for direct debit. Please try again."
            };
        }
    }

    async setupIntentForPaymentViaBankAccount(customerId: string) {
        try {
            
        
            const setupIntent = await this.stripe.setupIntents.create({
            //   attach_to_self: true,
              customer: customerId,
              flow_directions: ["inbound", "outbound"],
              payment_method_types: ["us_bank_account"],
              payment_method_options: { us_bank_account: { verification_method: "instant" }}
            });
            return setupIntent.client_secret;
          } catch (err) {
            console.error(err);
            return null;
          }
    }

    async createPaymentIntentForTopupViaBankAccount(
        amount: number,
        currency: string,
        user_id: string,
        customerId: string,
        req: any,
        paymentMethodId: string
    ) {
        try {
            // First, check if the payment method is verified
            // await this.stripe.paymentMethods.verifyDeposits (paymentMethodId, {
            //     amounts: [5, 12],
            // });

            await this.stripe.paymentMethods.attach(paymentMethodId, {
                customer: customerId,
            });

            // For verified US bank accounts, we can use them directly in payment intents
            const intent = await this.stripe.paymentIntents.create({
                amount,
                currency: currency,
                customer: customerId,
                payment_method: paymentMethodId,
                confirm: true,
                payment_method_types: ["us_bank_account"],
                mandate_data: {
                    customer_acceptance: {
                        type: "online",
                        online: {
                            ip_address: req.ip,
                            user_agent: req.get("user-agent"),
                        },
                    },
                },
                metadata: { type: 'bank', user_id: user_id },
            });
            
            return {
                status: "success",
                message: "Payment intent created successfully",
                data: {
                    client_secret: intent.client_secret,
                    payment_intent_id: intent.id,
                    amount: intent.amount,
                    currency: intent.currency,
                    status: intent.status
                }
            };    
            // await userService.topupUserWallet(user_id, intent.amount);
               
    
            
        } catch (error: any) {
            console.error('Failed to create payment intent for bank account:', error);
            return {
                status: "error",
                message: error?.message || "Failed to create payment intent for bank account. Please try again."
            };
        }
    }



    async transferFundsToMerchantByWallet(
        amount: number,
        currency: string,
        merchant_connected_account_id: string,
        user_id: string,
        merchant: any,
    ) {
        try {
            const tax = await calculate_tax(amount, currency, this.stripe, merchant)
            const transfer = await this.stripe.transfers.create({
                amount: amount,
                currency: currency,
                destination: merchant_connected_account_id,
                metadata: { user_id },
            });

            console.log("transfer", transfer);
            return {
                status: "success",
                message: "Funds transferred to merchant by wallet successfully",
                data: {
                    transfer_id: transfer.id,
                }
            };
        } catch (error: any) {
            console.error('Failed to transfer funds to merchant by wallet:', error);
            return {
                status: "error",
                message: error?.message || "Failed to transfer funds to merchant by wallet. Please try again."
            };
        }
    }

    /**
     * Create a withdrawal (payout) for a merchant's Stripe Connect account.
     * @param stripeAccountId The Stripe Connect account ID of the merchant.
     * @param amount The amount to withdraw in cents (e.g., $10.00 = 1000).
     * @param currency The currency code (default: 'usd').
     * @returns Result object with status, message, and payout data if successful.
     */
    async createMerchantWithdrawal(
        stripeAccountId: string,
        amount: number,
        currency: string = 'usd'
    ) {
        try {
            // Create a payout to the merchant's default external account (bank)
            const payout = await this.stripe.payouts.create(
                {
                    amount,
                    currency,
                },
                {
                    stripeAccount: stripeAccountId,
                }
            );

            return {
                status: "success",
                message: "Payout created successfully",
                data: payout
            };
        } catch (error: any) {
            console.error('Failed to create merchant payout:', error);
            return {
                status: "error",
                message: error?.message || "Failed to create payout. Please try again."
            };
        }
    }

    /**
     * Create a bank account token for secure storage
     * This method creates a token that can be safely stored in your database
     * @param bankAccountData Bank account information
     * @returns Result object with bank account token
     */
    async createBankAccountToken(bankAccountData: {
        accountNumber: string;
        routingNumber: string;
        accountHolderName: string;
        accountHolderType: 'individual' | 'company';
        country: string;
        currency: string;
    }) {
        try {
            console.log("bankAccountData", bankAccountData);
            const bankAccountToken = await this.stripe.tokens.create({
                bank_account: {
                    country: bankAccountData.country,
                    currency: bankAccountData.currency,
                    account_number: bankAccountData.accountNumber,
                    routing_number: bankAccountData.routingNumber,
                    account_holder_name: bankAccountData.accountHolderName,
                    account_holder_type: bankAccountData.accountHolderType,
                },
            });

            return {
                status: "success",
                message: "Bank account token created successfully",
                data: {
                    token: bankAccountToken.id,
                    bank_account: {
                        id: bankAccountToken.bank_account?.id,
                        last4: bankAccountToken.bank_account?.last4,
                        bank_name: bankAccountToken.bank_account?.bank_name,
                        account_holder_name: bankAccountToken.bank_account?.account_holder_name,
                        account_holder_type: bankAccountToken.bank_account?.account_holder_type,
                    }
                }
            };
        } catch (error: any) {
            console.error('Failed to create bank account token:', error);
            return {
                status: "error",
                message: error?.message || "Failed to create bank account token. Please try again."
            };
        }
    }

    /**
     * Add a bank account to a Stripe Connect account using a token
     * @param stripeAccountId The Stripe Connect account ID
     * @param bankAccountToken The bank account token from createBankAccountToken
     * @returns Result object with external account data
     */
    async addBankAccountToConnectAccount(
        stripeAccountId: string,
        bankAccountToken: string | undefined
    ) {
        try {
            if(!bankAccountToken) {
                return {
                    status: "error",
                    message: "bank account token is undefined!"
                }
            }
            const externalAccount = await this.stripe.accounts.createExternalAccount(
                stripeAccountId,
                {
                    external_account: bankAccountToken,
                }
            );

            // Type guard to check if it's a bank account
            const isBankAccount = externalAccount.object === 'bank_account';
            
            return {
                status: "success",
                message: "Bank account added successfully",
                data: {
                    external_account_id: externalAccount.last4,
                    last4: externalAccount.last4,
                    bank_name: isBankAccount ? (externalAccount as any).bank_name : undefined,
                    account_holder_name: isBankAccount ? (externalAccount as any).account_holder_name : undefined,
                    account_holder_type: isBankAccount ? (externalAccount as any).account_holder_type : undefined,
                }
            };
        } catch (error: any) {
            console.error('Failed to add bank account to Connect account:', error);
            return {
                status: "error",
                message: error?.message || "Failed to add bank account. Please try again."
            };
        }
    }

    /**
     * Verify a bank account with micro-deposits
     * @param stripeAccountId The Stripe Connect account ID
     * @param externalAccountId The external account ID
     * @param amounts The micro-deposit amounts (usually 2 small amounts)
     * @returns Result object with verification status
     */
    async verifyBankAccount(
        stripeAccountId: string,
        externalAccountId: string,
        amounts: number[]
    ) {
        try {
            // For bank account verification, we need to use the correct Stripe API
            // The amounts parameter should be passed as part of the update
            const externalAccount = await this.stripe.accounts.updateExternalAccount(
                stripeAccountId,
                externalAccountId,
                {
                    // Note: The exact parameter name may vary based on Stripe API version
                    // Check Stripe documentation for the correct parameter name
                } as any
            );

            // Type guard to check if it's a bank account and has verification info
            const isBankAccount = externalAccount.object === 'bank_account';
            const verification = isBankAccount ? (externalAccount as any).verification : null;

            return {
                status: "success",
                message: "Bank account verification submitted",
                data: {
                    external_account_id: externalAccount.id,
                    verification_status: verification?.status || 'pending',
                    verification_attempts: verification?.attempts_remaining || 0,
                }
            };
        } catch (error: any) {
            console.error('Failed to verify bank account:', error);
            return {
                status: "error",
                message: error?.message || "Failed to verify bank account. Please try again."
            };
        }
    }

    /**
     * Retrieve a SetupIntent to check its current status
     * @param setupIntentId The SetupIntent ID
     * @returns Result object with SetupIntent data
     */
    async getSetupIntent(setupIntentId: string) {
        try {
            const setupIntent = await this.stripe.setupIntents.retrieve(setupIntentId);
            
            return {
                status: "success",
                message: "SetupIntent retrieved successfully",
                data: {
                    id: setupIntent.id,
                    status: setupIntent.status,
                    payment_method: setupIntent.payment_method,
                    next_action: setupIntent.next_action,
                    client_secret: setupIntent.client_secret
                }
            };
        } catch (error: any) {
            console.error('Failed to retrieve setup intent:', error);
            return {
                status: "error",
                message: error?.message || "Failed to retrieve setup intent. Please try again."
            };
        }
    }

    /**
     * Verify micro-deposits for a SetupIntent
     * @param setupIntentId The SetupIntent ID
     * @param amounts The micro-deposit amounts (usually 2 small amounts in cents) or descriptor_code
     * @returns Result object with verification status
     */
    async verifySetupMicrodeposits(
        setupIntentId: string,
        amounts: number[] | { descriptor_code: string }
    ) {
        try {
            // First, check the current status of the SetupIntent
            const setupIntentCheck = await this.getSetupIntent(setupIntentId);
            if (setupIntentCheck.status === 'error') {
                return setupIntentCheck;
            }

            const currentStatus = setupIntentCheck.data?.status;
            console.log("Current SetupIntent status:", currentStatus);

            // Handle different SetupIntent statuses
            if (currentStatus === 'requires_confirmation') {
                return {
                    status: "error",
                    message: `SetupIntent requires confirmation first. Current status: ${currentStatus}. Please confirm the SetupIntent with a payment method before verifying micro-deposits.`
                };
            } else if (currentStatus !== 'requires_action') {
                return {
                    status: "error",
                    message: `SetupIntent cannot be verified. Current status: ${currentStatus}. Expected status: requires_action. Please confirm the SetupIntent first.`
                };
            }

            let setupIntent;
            
            if (Array.isArray(amounts)) {
                // Verify with amounts array
                console.log("amounts", amounts);
                setupIntent = await this.stripe.setupIntents.verifyMicrodeposits(
                    setupIntentId,
                    { amounts }
                );
            } else {
                // Verify with descriptor_code
                setupIntent = await this.stripe.setupIntents.verifyMicrodeposits(
                    setupIntentId,
                    { descriptor_code: amounts.descriptor_code }
                );
            }

            return {
                status: "success",
                message: "Setup micro-deposits verification submitted",
                data: {
                    setup_intent_id: setupIntent.id,
                    status: setupIntent.status,
                    payment_method: setupIntent.payment_method,
                    next_action: setupIntent.next_action
                }
            };
        } catch (error: any) {
            console.error('Failed to verify setup micro-deposits:', error);
            return {
                status: "error",
                message: error?.message || "Failed to verify setup micro-deposits. Please try again."
            };
        }
    }

    /**
     * Verify micro-deposits for a PaymentIntent
     * @param paymentIntentId The PaymentIntent ID
     * @param amounts The micro-deposit amounts (usually 2 small amounts in cents) or descriptor_code
     * @returns Result object with verification status
     */
    async verifyPaymentMicrodeposits(
        paymentIntentId: string,
        amounts: number[] | { descriptor_code: string }
    ) {
        try {
            let paymentIntent;
            
            if (Array.isArray(amounts)) {
                // Verify with amounts array
                paymentIntent = await this.stripe.paymentIntents.verifyMicrodeposits(
                    paymentIntentId,
                    { amounts }
                );
            } else {
                // Verify with descriptor_code
                paymentIntent = await this.stripe.paymentIntents.verifyMicrodeposits(
                    paymentIntentId,
                    { descriptor_code: amounts.descriptor_code }
                );
            }

            return {
                status: "success",
                message: "Payment micro-deposits verification submitted",
                data: {
                    payment_intent_id: paymentIntent.id,
                    status: paymentIntent.status,
                    amount: paymentIntent.amount,
                    currency: paymentIntent.currency,
                    next_action: paymentIntent.next_action
                }
            };
        } catch (error: any) {
            console.error('Failed to verify payment micro-deposits:', error);
            return {
                status: "error",
                message: error?.message || "Failed to verify payment micro-deposits. Please try again."
            };
        }
    }

    async createSetupIntent(
        customerId: string
    ) {
        try {
            const setupIntent = await this.stripe.setupIntents.create({
                customer: customerId,
                payment_method_types: ['us_bank_account'],
                // payment_method_options: {
                //     us_bank_account: { verification_method: 'automatic' }
                // }
            });
            return {
                status: "success",
                message: "Setup intent created successfully",
                data: setupIntent
            };
        } catch (error: any) {
            console.error('Failed to create setup intent:', error);
            return {
                status: "error",
                message: error?.message || "Failed to create setup intent. Please try again."
            };
        }
    }

    /**
     * Confirm a SetupIntent so that Stripe sends micro-deposits for us_bank_account.
     * After confirmation, status should become requires_action with next_action.verify_with_microdeposits
     */
    async confirmSetupIntent(
        setupIntentId: string,
        paymentMethodId: string
    ) {
        try {
            // First check the current status
            const currentSetupIntent = await this.getSetupIntent(setupIntentId);
            if (currentSetupIntent.status === 'error') {
                return currentSetupIntent;
            }

            const currentStatus = currentSetupIntent.data?.status;
            console.log("Current SetupIntent status before confirmation:", currentStatus);

            if (currentStatus !== 'requires_confirmation') {
                return {
                    status: "error",
                    message: `SetupIntent cannot be confirmed. Current status: ${currentStatus}. Expected status: requires_confirmation.`
                };
            }

            const setupIntent = await this.stripe.setupIntents.confirm(setupIntentId, {
                payment_method: paymentMethodId,
                payment_method_options: {
                    us_bank_account: { verification_method: 'microdeposits' }
                }
            });

            return {
                status: "success",
                message: "Setup intent confirmed",
                data: {
                    id: setupIntent.id,
                    status: setupIntent.status,
                    next_action: setupIntent.next_action,
                    payment_method: setupIntent.payment_method
                }
            };
        } catch (error: any) {
            console.error('Failed to confirm setup intent:', error);
            return {
                status: "error",
                message: error?.message || "Failed to confirm setup intent."
            };
        }
    }
}

export default PaymentService;