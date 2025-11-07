import Stripe from "stripe";
import { UserType } from "../../@types";
import { cartService, foodTruckService, paymentService, userService } from "../service";
import dotenv from 'dotenv';
import { UserModel } from "../models";
import { ApplePayMethod, CardPaymentMethod, GooglePayMethod } from "../models/User";
import { calculate_tax } from "../../utils/calcualteTax";
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
class EndUserController {
    //Auth controller
    async signup(req: any, res: any) {
        try {
            const profileData = req.body;
            const user = await userService.signup(profileData, UserType.ENDUSER);
            if(user.status === 'success') {
                res.status(200).json({ 
                    status: "success",
                    message: "User created successfully",
                    data: user?.data
                });
            } else {
                res.status(200).json({ 
                    status: "error",
                    message: "Register failed",
                });
            }
        } catch (error:any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }
    async signin(req: any, res: any) {
        try {
            const profileData = req.body;
            const user = await userService.signin(profileData, UserType.ENDUSER);
            res.status(200).json(user);
        } catch (error:any) {
            console.log("error", error);
            res.status(500).json({ message: error.message });
        }
    }
    async getUserData(req: any, res: any) {
        try {
            const { id } = req.body;
            const userData = await userService.getUserData(id);
            if(userData) {
              res.status(200).json({
                status: "success",
                userData,
              });
              
            } else {
              res.status(200).json({
                status: "error",
                message: "User data doesn't exist.",
              });
            }
        } catch (error:any) {
            console.log("error", error);
            res.status(500).json({ message: error.message });
        }
    }



    //Payment controller
    async addCard(req: any, res: any) {
        try {
            console.log('addCardPaymentMethod', req.body);
            const userId = req.body?.userId;
            const { 
              paymentToken, // From payment processor (Stripe, etc.)
              last4, 
              brand, 
              expiryMonth, 
              expiryYear, 
              cardholderName 
            } = req.body;
      
            if (!userId || !paymentToken || !last4 || !brand || !expiryMonth || !expiryYear || !cardholderName) {
              return res.status(400).json({ status: 'error', error: 'Missing required fields' });
            }
      
            const user = await UserModel.findOne({ id: userId });
            if (!user) {
              return res.status(404).json({ status: 'error', error: 'User not found' });
            }

            const existingCard = user.paymentMethods.find((pm: any) => pm.type === 'card' && pm.last4 === last4);
            if (existingCard) {
              return res.status(400).json({ status: 'error', error: 'Card already exists' });
            }
      
            // Create new card payment method
            const newPaymentMethod: CardPaymentMethod = {
              id: paymentToken, // Payment processor token
              type: 'card',
              isDefault: user.paymentMethods.length === 0, // First payment method becomes default
              last4,
              brand,
              expiryMonth,
              expiryYear,
              cardholderName,
              isActive: true,
              createdAt: new Date(),
              updatedAt: new Date()
            };
      
            // If this is the first payment method, make it default
            if (user.paymentMethods.length === 0) {
              newPaymentMethod.isDefault = true;
            }
    
            user.paymentMethods.push(newPaymentMethod);
            await user.save();
      
            res.json({
              status: "success",
              message: 'Card payment method added successfully',
              paymentMethod: newPaymentMethod
            });
          } catch (error) {
            console.error('Error adding card payment method:', error);
            res.status(500).json({ status: 'error', error: 'Internal server error' });
          }
    }

    async getUserPaymentMethods(req: any, res: any) {
        try {
          const userId = req.body.id;
          
          if (!userId) {
            return res.status(401).json({ status: 'error', error: 'User ID required' });
          }
    
          const user = await UserModel.findOne({ id: userId });
          if (!user) {
            return res.status(404).json({ status: 'error', error: 'User not found' });
          }
    
          // Only return active payment methods
          const activePaymentMethods = user.paymentMethods.filter(pm => pm.isActive);
          
          res.json({
            status: "success",
            paymentMethods: activePaymentMethods
          });
        } catch (error) {
          console.error('Error fetching payment methods:', error);
          res.status(500).json({ status: 'error', error: 'Internal server error' });
        }
      }
    
      async addCardPaymentMethod(req: any, res: any) {
        try {
          console.log('addCardPaymentMethod', req.body);
          const userId = req.body?.userId;
          const { 
            paymentToken, // From payment processor (Stripe, etc.)
            last4, 
            brand, 
            expiryMonth, 
            expiryYear, 
            cardholderName 
          } = req.body;
    
          if (!userId || !paymentToken || !last4 || !brand || !expiryMonth || !expiryYear || !cardholderName) {
            return res.status(400).json({ error: 'Missing required fields' });
          }
    
          const user = await UserModel.findOne({ id: userId });
          if (!user) {
            return res.status(404).json({ error: 'User not found' });
          }
    
          // Create new card payment method
          const newPaymentMethod: CardPaymentMethod = {
            id: paymentToken, // Payment processor token
            type: 'card',
            isDefault: user.paymentMethods.length === 0, // First payment method becomes default
            last4,
            brand,
            expiryMonth,
            expiryYear,
            cardholderName,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date()
          };
    
          // If this is the first payment method, make it default
          if (user.paymentMethods.length === 0) {
            newPaymentMethod.isDefault = true;
          }
    
          user.paymentMethods.push(newPaymentMethod);
          await user.save();
    
          res.json({
            success: true,
            message: 'Card payment method added successfully',
            paymentMethod: newPaymentMethod
          });
        } catch (error) {
          console.error('Error adding card payment method:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    
      async addGooglePayMethod(req: any, res: any) {
        try {
          const userId = req.params.userId || req.user?.id;
          const { googlePayToken } = req.body;
    
          if (!userId || !googlePayToken) {
            return res.status(400).json({ error: 'Missing required fields' });
          }
    
          const user = await UserModel.findOne({ id: userId });
          if (!user) {
            return res.status(404).json({ error: 'User not found' });
          }
    
          const newPaymentMethod: GooglePayMethod = {
            id: googlePayToken,
            type: 'google_pay',
            isDefault: user.paymentMethods.length === 0,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
            googlePayToken: googlePayToken
          };
    
          user.paymentMethods.push(newPaymentMethod);
          await user.save();
    
          res.json({
            success: true,
            message: 'Google Pay method added successfully',
            paymentMethod: newPaymentMethod
          });
        } catch (error) {
          console.error('Error adding Google Pay method:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    
      async addApplePayMethod(req: any, res: any) {
        try {
          const userId = req.params.userId || req.user?.id;
          const { applePayToken } = req.body;
    
          if (!userId || !applePayToken) {
            return res.status(400).json({ error: 'Missing required fields' });
          }
    
          const user = await UserModel.findOne({ id: userId });
          if (!user) {
            return res.status(404).json({ error: 'User not found' });
          }
    
          const newPaymentMethod: ApplePayMethod = {
            id: applePayToken,
            type: 'apple_pay',
            isDefault: user.paymentMethods.length === 0,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
            applePayToken: applePayToken
          };
    
          user.paymentMethods.push(newPaymentMethod);
          await user.save();
    
          res.json({
            success: true,
            message: 'Apple Pay method added successfully',
            paymentMethod: newPaymentMethod
          });
        } catch (error) {
          console.error('Error adding Apple Pay method:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    
      async setDefaultPaymentMethod(req: any, res: any) {
        try {
          const userId = req.params.userId || req.user?.id;
          const { paymentMethodId } = req.body;
    
          if (!userId || !paymentMethodId) {
            return res.status(400).json({ error: 'Missing required fields' });
          }
    
          const user = await UserModel.findOne({ id: userId });
          if (!user) {
            return res.status(404).json({ error: 'User not found' });
          }
    
          // Reset all payment methods to non-default
          user.paymentMethods.forEach(pm => {
            pm.isDefault = false;
            pm.updatedAt = new Date();
          });
    
          // Set the specified payment method as default
          const targetMethod = user.paymentMethods.find(pm => pm.id === paymentMethodId);
          if (!targetMethod) {
            return res.status(404).json({ error: 'Payment method not found' });
          }
    
          targetMethod.isDefault = true;
          targetMethod.updatedAt = new Date();
          await user.save();
    
          res.json({
            success: true,
            message: 'Default payment method updated successfully'
          });
        } catch (error) {
          console.error('Error setting default payment method:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    
      async removePaymentMethod(req: any, res: any) {
        try {
          const userId = req.params.userId || req.user?.id;
          const { paymentMethodId } = req.body;
    
          if (!userId || !paymentMethodId) {
            return res.status(400).json({ error: 'Missing required fields' });
          }
    
          const user = await UserModel.findOne({ id: userId });
          if (!user) {
            return res.status(404).json({ error: 'User not found' });
          }
    
          const paymentMethod = user.paymentMethods.find(pm => pm.id === paymentMethodId);
          if (!paymentMethod) {
            return res.status(404).json({ error: 'Payment method not found' });
          }
    
          // Soft delete - mark as inactive
          paymentMethod.isActive = false;
          paymentMethod.updatedAt = new Date();
    
          // If this was the default method, set another one as default
          if (paymentMethod.isDefault) {
            const activeMethods = user.paymentMethods.filter(pm => pm.isActive && pm.id !== paymentMethodId);
            if (activeMethods.length > 0) {
              activeMethods[0].isDefault = true;
              activeMethods[0].updatedAt = new Date();
            }
          }
    
          await user.save();
    
          res.json({
            success: true,
            message: 'Payment method removed successfully'
          });
        } catch (error) {
          console.error('Error removing payment method:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }

    async createPaymentIntentForTopupViaCard(req: any, res: any) {
        try {
            const { amount, currency = 'usd', user_id } = req.body;
            // Validate required fields
            if (!amount) {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'Amount is required' 
                });
            }

            // Validate amount (must be positive and in cents)
            if (amount <= 0) {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'Amount must be greater than 0' 
                });
            }

            // Create payment intent using the payment service
            const result = await paymentService.createPaymentIntentForTopupViaCard(
                amount,
                currency,
                user_id
                
            );
            if (result.status === 'success') {
                res.status(200).json({
                    status: 'success',
                    message: 'Payment intent created successfully',
                    data: result.data?.client_secret
                });
            } else {
                res.status(400).json({
                    status: 'error',
                    message: result.message
                });
            }
        } catch (error: any) {
            console.error('Error creating payment intent:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }

    async createSetupIntent(req: any, res: any) {
      try {
        const { customerId } = req.body; // required: the Stripe Customer id for the user
        console.log("customerId", customerId);
        const setupIntent: any = await paymentService.createSetupIntent(customerId);
        if (setupIntent.status === 'success') {
            res.json({ status: "success", clientSecret: setupIntent?.data.client_secret, setupIntentId: setupIntent.data.id });
        } else {
            res.status(400).json({ status: 'error', message: setupIntent.message });
        }
      } catch (err: any) {
        console.error(err);
        res.status(500).json({ status: 'error', message: err.message });
      }
    }

    async confirmSetupIntent(req: any, res: any) {
      try {
        const { setupIntentId, paymentMethodId } = req.body;

        if (!setupIntentId || !paymentMethodId) {
          return res.status(400).json({ status: 'error', message: 'setupIntentId and paymentMethodId are required' });
        }

        const result = await paymentService.confirmSetupIntent(setupIntentId, paymentMethodId);
        if (result.status === 'success') {
          return res.json({ status: 'success', data: result.data });
        }

        return res.status(400).json({ status: 'error', message: result.message });
      } catch (err: any) {
        console.error('Error confirming setup intent:', err);
        res.status(500).json({ status: 'error', message: err.message });
      }
    }

    async getSetupIntent(req: any, res: any) {
      try {
        const { setupIntentId } = req.body;

        if (!setupIntentId) {
          return res.status(400).json({ status: 'error', message: 'setupIntentId is required' });
        }

        const result = await paymentService.getSetupIntent(setupIntentId);
        if (result.status === 'success') {
          return res.json({ status: 'success', data: result.data });
        }

        return res.status(400).json({ status: 'error', message: result.message });
      } catch (err: any) {
        console.error('Error getting setup intent:', err);
        res.status(500).json({ status: 'error', message: err.message });
      }
    }

    async verifySetupMicrodeposits(req: any, res: any) {
        try {
            const { setupIntentId, amounts } = req.body;
            
            // Validate required fields
            if (!setupIntentId || !amounts) {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'setupIntentId and amounts are required' 
                });
            }

            // Validate amounts format
            if (Array.isArray(amounts)) {
                if (amounts.length !== 2 || !amounts.every(amount => typeof amount === 'number' && amount > 0)) {
                    return res.status(400).json({ 
                        status: 'error', 
                        message: 'amounts must be an array of 2 positive numbers (in cents)' 
                    });
                }
            } else if (typeof amounts === 'object' && amounts.descriptor_code) {
                // Valid descriptor_code format
            } else {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'amounts must be an array of 2 numbers or an object with descriptor_code' 
                });
            }

            // Use payment service to verify micro-deposits
            const result = await paymentService.verifySetupMicrodeposits(setupIntentId, amounts);
            
            if (result.status === 'success') {
                res.status(200).json({
                    status: 'success',
                    message: 'Setup micro-deposits verification submitted successfully',
                    data: result.data
                });
            } else {
                // Provide more helpful error message with next steps
                const errorMessage = result.message;
                let nextSteps = '';
                
                if (errorMessage.includes('requires_confirmation')) {
                    nextSteps = ' Please call the confirm-setup-intent endpoint first with a payment method.';
                }
                
                res.status(400).json({
                    status: 'error',
                    message: errorMessage + nextSteps,
                    requiresConfirmation: errorMessage.includes('requires_confirmation')
                });
            }
        } catch (error: any) {
            console.error('Error verifying setup micro-deposits:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }

    async verifyPaymentMicrodeposits(req: any, res: any) {
        try {
            const { paymentIntentId, amounts } = req.body;
            
            // Validate required fields
            if (!paymentIntentId || !amounts) {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'paymentIntentId and amounts are required' 
                });
            }

            // Validate amounts format
            if (Array.isArray(amounts)) {
                if (amounts.length !== 2 || !amounts.every(amount => typeof amount === 'number' && amount > 0)) {
                    return res.status(400).json({ 
                        status: 'error', 
                        message: 'amounts must be an array of 2 positive numbers (in cents)' 
                    });
                }
            } else if (typeof amounts === 'object' && amounts.descriptor_code) {
                // Valid descriptor_code format
            } else {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'amounts must be an array of 2 numbers or an object with descriptor_code' 
                });
            }

            // Use payment service to verify micro-deposits
            const result = await paymentService.verifyPaymentMicrodeposits(paymentIntentId, amounts);
            
            if (result.status === 'success') {
                res.status(200).json({
                    status: 'success',
                    message: 'Payment micro-deposits verification submitted successfully',
                    data: result.data
                });
            } else {
                res.status(400).json({
                    status: 'error',
                    message: result.message
                });
            }
        } catch (error: any) {
            console.error('Error verifying payment micro-deposits:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }

    async setupIntentForPaymentViaBankAccount(req: any, res: any) {
      try {
        const { customerId } = req.body;
        const clientSecret = await paymentService.setupIntentForPaymentViaBankAccount(customerId);
        console.log("clientsecret", clientSecret)
        if(clientSecret) {
          res.status(200).json({
            status: "success",
            clientSecret
          })
        } else {
          res.status(200).json({
            status: "error",
            message: "Something was wrong."
          })
        }
      } catch (error) {
        console.log("error", error);
        res.status(200).json({
          status: "error",
          message: "Something was wrong."
        })
      }
    }

    async createPaymentIntentForTopupViaBankAccount(req: any, res: any) {
        try {
            const { amount, currency = 'usd', user_id, customerId, paymentMethodId } = req.body;
            console.log("req.body", req.body);
            // Validate required fields
            if (!amount) {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'customerId and amount are required' 
                });
            }

            // Validate amount (must be positive and in cents)
            if (amount <= 0) {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'Amount must be greater than 0' 
                });
            }

            // Create payment intent for bank account charging
            const result = await paymentService.createPaymentIntentForTopupViaBankAccount(amount, currency, user_id, customerId, req, paymentMethodId);

            if (result.status === 'success') {
                res.status(200).json({
                    status: 'success',
                    message: 'Payment intent created successfully for bank charging',
                    clientSecret: result.data?.client_secret,
                    paymentIntentId: result.data?.payment_intent_id
                });
            } else {
                res.status(400).json({
                    status: 'error',
                    message: result.message
                });
            }
        } catch (error: any) {
            console.error('Error creating bank charge payment intent:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }

    async createPaymentIntentForPaymentViaDirectDebit(req: any, res: any) {
      try {
        const { amount, currency = 'usd', user_id } = req.body;
        const result = await paymentService.createPaymentIntentForDirectDebit(amount, currency, user_id);
        if (result.status === 'success') {
          res.status(200).json({
            status: 'success',
            message: 'Payment intent created successfully for direct debit',
            clientSecret: result.data?.client_secret,
            paymentIntentId: result.data?.payment_intent_id
          });
        } else {
          res.status(400).json({
            status: 'error',
            message: result.message
          });
        }
      } catch (error: any) {
        console.error('Error creating direct debit payment intent:', error);
        res.status(500).json({ 
          status: 'error', 
          message: 'Internal server error' 
        });
      }
    }

    async transferFundsToMerchantByWallet(req: any, res: any) {
      try {
        const { amount, currency = 'usd', foodTruckId, user_id } = req.body;
        const foodTruck = await foodTruckService.getMyTruck(foodTruckId);
        const merchant = await userService.getUserData(foodTruck.owner);
        
        const result = await paymentService.transferFundsToMerchantByWallet(amount, currency,merchant.stripe_account_id, user_id, merchant );
        if (result.status === 'success') {
          await userService.deductUserWallet(user_id, amount);
          await userService.topupUserWallet(merchant.id, amount);
          res.status(200).json({
            status: 'success',
            message: 'Funds transferred to merchant by wallet successfully',
            data: result.data
          });
        } else {
          res.status(400).json({
            status: 'error',
            message: result.message
          });
        }
      } catch (error: any) {
        console.error('Error transferring funds to merchant by wallet:', error);
        res.status(500).json({ 
          status: 'error', 
          message: 'Internal server error' 
        });
      }
    } 

    //Home page controller
    async getFoodtrucksNearyou(req: any, res: any) {
        try {
            const { location, radius } = req.body;
            const foodtrucks = await foodTruckService.getFoodtrucksNearyou(location, radius);
            res.status(200).json({
                status: 'success',
                message: 'Foodtrucks near you fetched successfully',
                data: foodtrucks
            });
        } catch (error: any) {
            console.error('Error getting foodtrucks near you:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }

    async getFoods(req: any, res: any) {
        try {
            const { foodTruckIds } = req.body;
            const foods = await foodTruckService.getFoods(foodTruckIds);
            res.status(200).json({
                status: 'success',
                message: 'Foods fetched successfully',
                data: foods
            });
        } catch (error: any) {
            console.error('Error getting foods:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }

    //Cart controller
    async addSearchedItemToCart(req: any, res: any) {
        try {
            const cart = await cartService.addSearchedItemToCart(req.body);
            res.status(200).json({
                status: 'success',
                message: 'Cart added successfully',
                data: cart
            });
        } catch (error: any) {
            console.error('Error adding cart:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }
    async getCartItems(req: any, res: any) {
        try {
            const cart = await cartService.getCartItems(req.body);
            res.status(200).json({
                status: 'success',
                message: 'Cart fetched successfully',
                data: cart
            });
        } catch (error: any) {
            console.error('Error getting cart:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }

    async updateQuantityOfCartItem(req: any, res: any) {
        try {
            const { id, quantity } = req.body;
            const cart = await cartService.updateQuantityOfCartItem({ id, quantity });
            res.status(200).json({
                status: 'success',
                message: 'Cart updated successfully',
                data: cart
            });
        } catch (error: any) {
            console.error('Error updating quantity of cart item:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
    }
    async deleteCart(req: any, res: any) {
        try {
            const { id } = req.body;
            const cart = await cartService.deleteCart({ id });
            res.status(200).json({
                status: 'success',
                message: 'Cart deleted successfully',
                data: cart
            });
        } catch (error: any) {
            console.error('Error deleting cart:', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Internal server error' 
            });
        }
        
    }

}

export default EndUserController;