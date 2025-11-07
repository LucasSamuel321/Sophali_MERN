import PurchasedItemsService from "./purchasedItems.service";
import FoodTruckService from "./foodTruck.service";
import MenuService from "./menu.service";
import UserService from "./user.service";
import OrderService from "./order.service";
import PaymentService from "./payment.servie";
import CartItemService from "./cartItem.service.ts";
import CartService from "./cart.service";
import CouponService from "./coupon.service";
import DiscountService from "./discount.service";
import PurchaseHistoryService from "./purchaseHistory.service";
import OrderHisotryService from "./orderHistory.service";
import ChattingService from "./chatting.service";
import AddOnsService from "./addOn.service";
import VariantsService from "./variants.service";
import PromotionService from "./promotion.service";
import MainItemService from "./mainItem.service";
import DrinkService from "./drink.service";
import SideService from "./side.service";
import ComboService from "./combo.service";
import WebhookService from "./webhook.service";

const menuService = new MenuService();
const foodTruckService = new FoodTruckService();
const purchasedItemsService = new PurchasedItemsService();
const userService = new UserService();
const orderService = new OrderService();
const paymentService = new PaymentService();
const cartItemService = new CartItemService();
const cartService = new CartService();
const couponService = new  CouponService();
const discountService = new DiscountService();
const purchaseHistoryService = new PurchaseHistoryService();
const orderHistoryService = new OrderHisotryService();
const chattingService = new ChattingService();
const addOnsService = new AddOnsService();
const variantsService = new VariantsService();
const promotionService = new PromotionService();
const mainItemService = new MainItemService();
const drinkService = new DrinkService();
const sideService = new SideService();
const comboService = new ComboService();
const webhookService = new WebhookService();


export { 
    menuService,
    foodTruckService,
    purchasedItemsService,
    userService,
    orderService,
    paymentService,
    cartItemService,
    cartService,
    couponService,
    discountService,
    purchaseHistoryService,
    orderHistoryService,
    chattingService,
    addOnsService,
    variantsService,
    promotionService,
    mainItemService,
    drinkService,
    sideService,
    comboService,
    webhookService,
};