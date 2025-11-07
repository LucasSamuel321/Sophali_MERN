import express from "express";
import { endUserController } from "../platform/controller";

const endUserRouter = express.Router();

//Auth controller
endUserRouter.post("/register", endUserController.signup.bind(endUserController));
endUserRouter.post("/login", endUserController.signin.bind(endUserController));
endUserRouter.post("/get-userData", endUserController.getUserData.bind(endUserController));

//Payment controller
endUserRouter.post("/addCard", endUserController.addCard.bind(endUserController));
endUserRouter.post("/my-payment-methods", endUserController.getUserPaymentMethods.bind(endUserController));
endUserRouter.post("/createPaymentIntentForTopupViaCard", endUserController.createPaymentIntentForTopupViaCard.bind(endUserController));
endUserRouter.post("/setupIntentForPaymentViaBankAccount", endUserController.setupIntentForPaymentViaBankAccount.bind(endUserController));
endUserRouter.post("/createPaymentIntentForTopupViaBankAccount", endUserController.createPaymentIntentForTopupViaBankAccount.bind(endUserController));
endUserRouter.post("/createPaymentIntentForPaymentViaDirectDebit", endUserController.createPaymentIntentForPaymentViaDirectDebit.bind(endUserController));
endUserRouter.post("/pay-by-wallet", endUserController.transferFundsToMerchantByWallet.bind(endUserController));
endUserRouter.post("/create-setup-intent", endUserController.createSetupIntent.bind(endUserController));
endUserRouter.post("/confirm-setup-intent", endUserController.confirmSetupIntent.bind(endUserController));
endUserRouter.post("/get-setup-intent", endUserController.getSetupIntent.bind(endUserController));
endUserRouter.post("/verify-setup-microdeposits", endUserController.verifySetupMicrodeposits.bind(endUserController));
endUserRouter.post("/verify-payment-microdeposits", endUserController.verifyPaymentMicrodeposits.bind(endUserController));

//Home page controller
endUserRouter.post("/get-food-trucks-near-you", endUserController.getFoodtrucksNearyou.bind(endUserController));
endUserRouter.post("/foods/getFoods", endUserController.getFoods.bind(endUserController));

//Cart controller
endUserRouter.post("/cart/addSearchedItemToCart", endUserController.addSearchedItemToCart.bind(endUserController));
endUserRouter.post("/cart/getCartItems", endUserController.getCartItems.bind(endUserController));
endUserRouter.post("/cart/update-quantity", endUserController.updateQuantityOfCartItem.bind(endUserController));
endUserRouter.post("/cart/delete", endUserController.deleteCart.bind(endUserController));

export default endUserRouter;