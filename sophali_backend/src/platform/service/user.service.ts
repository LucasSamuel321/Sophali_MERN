import { UserType } from "../../@types";
import { userDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';
import Stripe from 'stripe';
import { Country } from '../../@types';
import { paymentService } from ".";

class UserService {
    private stripe: Stripe;

    constructor() {
        this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
    }

    async registerAdmin(profileData: any) {
        
    }

    async signup(profileData: any, userType: Number) {
        try {
            // Debug: Log the received data
           
            // Validate and convert gender and country to numbers
            const genderValue = Number(profileData.gender);
            const countryValue = Number(profileData.country);
            
            // Validate enum values
            if (![0, 1].includes(genderValue)) {
                return {
                    status: "error",
                    message: "Invalid gender value. Must be 0 (Male) or 1 (Female)"
                };
            }
            
            if (![0, 1].includes(countryValue)) {
                return {
                    status: "error",
                    message: "Invalid country value. Must be 0 (US) or 1 (Canada)"
                };
            }
            
            console.log("Converted gender:", genderValue, "country:", countryValue);
            
            // Check if user already exists
            const existingUser = await userDA.findOne({
                    email: profileData.email,
                    user_type: userType
            });
            
            if (existingUser) {
                // return {
                //     status: "error",
                //     message: "Same User already exists"
                // };
            }

            // Create Stripe account based on user type
            let stripeAccountId = "";
            try {
                if (userType === UserType.MERCHANT) {
                    // Merchants need Connect accounts to receive payments and withdraw funds
                    const stripeAccount: any = await paymentService.createStripeConnectAccount(profileData);
                    if (stripeAccount.status === "success") {
                        stripeAccountId = stripeAccount.data.stripe_account_id;
                        const bankAccountToken = await paymentService.createBankAccountToken({
                            accountNumber: profileData.bankAccountNumber,
                            routingNumber: profileData.bankRoutingNumber,
                            accountHolderName: profileData.bankAccountHolder,
                            accountHolderType: 'individual',
                            country: 'US',
                            currency: 'usd'
                        });
                        if(bankAccountToken.status === 'error') {
                            console.log("error: ", bankAccountToken.message);
                            return {
                                status: "error",
                                message: bankAccountToken.message
                            };
                        }
                        const addBankAccountToConnectAccountResult = await paymentService.addBankAccountToConnectAccount(
                            stripeAccountId, 
                            bankAccountToken.data?.token
                        );
                        if(addBankAccountToConnectAccountResult.status === "error") {
                            return {
                                status: "error",
                                message: addBankAccountToConnectAccountResult.message
                            };
                        }
                        console.log("external_account", addBankAccountToConnectAccountResult.data);
                        console.log("Stripe Connect account created for merchant:", stripeAccountId);
                    } else {
                        console.warn("Stripe Connect account creation failed for merchant:", stripeAccount.message);
                        // For merchants, this is critical - return error
                        return {
                            status: "error",
                            message: "Failed to create payment account for merchant. Please try again."
                        };
                    }
                } else {
                    // Regular users get customer accounts for making payments
                    const stripeAccount: any = await paymentService.createStripeCustomer(profileData);
                    if (stripeAccount.status === "success") {
                        stripeAccountId = stripeAccount.data.stripe_account_id;
                        console.log("Stripe customer created for user:", stripeAccountId);
                    } else {
                        console.warn("Stripe customer creation failed, but continuing with user signup:", stripeAccount.message);
                    }
                }
            } catch (stripeError) {
                if (userType === UserType.MERCHANT) {
                    // Critical for merchants - return error
                    console.error("Stripe Connect account creation failed for merchant:", stripeError);
                    return {
                        status: "error",
                        message: "Failed to create payment account for merchant. Please try again."
                    };
                } else {
                    return {
                        status: "error",
                        message: "Failed to create payment account for end user. Please try again."
                    };
                    // Non-critical for regular users - continue
                    console.warn("Stripe customer creation failed, but continuing with user signup:", stripeError);
                }
            }

            // Generate user ID and hash password
            const id = uuidv4();
            const password = await bcrypt.hash(profileData.password, 10);

            // Prepare user data matching the User model structure
            const userData = { 
                id, 
                stripe_account_id: stripeAccountId,
                user_type: userType,
                first_name: profileData.first_name,
                last_name: profileData.last_name,
                screenName: profileData.screenName,
                gender: genderValue,
                password,
                email: profileData.email,
                phone_number: profileData.phone_number,
                company_name: profileData.company_name,
                avatarImage: "avatar.png",
                streetNumber: profileData.streetNumber,
                streetDirection: profileData.streetDirection,
                streetName: profileData.streetName,
                city: profileData.city,
                state: profileData.state,
                zipCode: profileData.zipCode,
                country: countryValue,
                deliveryPoints: [],
                paymentMethods: [],
                bankAccounts: userType === UserType.MERCHANT ? [{
                    id: profileData.bankAccountNumber.slice(-4).trim(),
                    accountHolderName: profileData.bankAccountHolder.trim(),
                    bankName: profileData.bankName.trim(),
                    last4: profileData.bankAccountNumber.slice(-4).trim(),
                    routingNumberLast4: profileData.bankRoutingNumber.slice(-4).trim(),
                    accountType: profileData.bankAccountType,
                    isActive: profileData.bankAccountNumber.trim() !== "" && profileData.bankRoutingNumber.trim() !== "",
                    isVerified: false,
                    createdAt: new Date(),
                    updatedAt: new Date()
                }] : [],
                isBanned: false
            };
            const user = await userDA.create(userData);
            
            return { 
                status: "success", 
                message: "User created successfully", 
                data: user 
            };
        } catch (error: any) {
            console.error('User signup error:', error);
            return {
                status: "error",
                message: "Failed to create user. Please try again."
            };
        }
    }

    async signin(profileData: any, userType: UserType) {
        try {
            const data = await userDA.findOne(
                {
                    email: profileData.email,
                    user_type: userType
                
            });
            
            if (data) {
                const hashPassword = await bcrypt.compare(profileData.password, data.password);
                if (hashPassword) {
                    return { status: "success", message: "User logged in successfully", data: data };
                } else {
                    return { status: "error", message: "Wrong Password." };
                }
            } else {
                return { status: "error", message: "The account doesn't exist, Register" };
            }
        } catch (error: any) {
            console.error('User signin error:', error);
            return { status: "error", message: "Login failed. Please try again." };
        }
    }

    async deleteMerchantAccountOnly(id: string) {
        try {
            await userDA.deleteOne( { id: id  });
        } catch (error: any) {
            console.error('User deleteAccount error:', error);
        }
    }

    async topupUserWallet(id: string, amount: number) {
        try {
            await userDA.updateOne({ id: id }, { $inc: { walletBalance: amount } });
        } catch (error: any) {
            console.error('User updateWallet error:', error);
        }
    }
    async deductUserWallet(id: string, amount: number) {
        try {
            await userDA.updateOne({ id: id }, { $inc: { walletBalance: amount } });
        } catch (error: any) {
            console.error('User updateWallet error:', error);
        }
    }
    
    async getUserData(id: string) {
        try {
            const userData = await userDA.findOne({id});
            return userData;
        } catch (error: any) {
            console.error('User updateWallet error:', error);
        }
    }

}

export default UserService;