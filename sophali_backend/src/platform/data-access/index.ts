import DataAccess from "./basic";
import { 
    UserModel, 
    FoodTruckModel, 
    VariationTypeModel,
    AddOnModel,
    CategoryModel,
    MainItemModel, 
    SideModel,
    DrinkModel,
    PromotionModel,
    ComboModel,
    CartModel,
    OrderModel,
    PurchasedItemModel,
    OrderHistoryModel, 
    PurchaseHistoryModel,
} from "../models";

// Create a DataAccess instance for each model
const userDA = new DataAccess(UserModel);
const foodTruckDA = new DataAccess(FoodTruckModel);
const variationTypeDA = new DataAccess(VariationTypeModel);
const addOnDA = new DataAccess(AddOnModel);
const categoryDA = new DataAccess(CategoryModel);
const mainItemDA = new DataAccess(MainItemModel);
const sideDA = new DataAccess(SideModel);
const drinkDA = new DataAccess(DrinkModel);
const comboDA = new DataAccess(ComboModel);
const cartDA = new DataAccess(CartModel);
const orderDA = new DataAccess(OrderModel);
const purchasedItemDA = new DataAccess(PurchasedItemModel);
const orderHistoryDA = new DataAccess(OrderHistoryModel);
const purchaseHistoryDA = new DataAccess(PurchaseHistoryModel);
const promotionDA = new DataAccess(PromotionModel);

export {
    categoryDA,
    userDA,
    foodTruckDA,
    mainItemDA,
    orderHistoryDA,
    purchasedItemDA,
    orderDA,
    cartDA,
    variationTypeDA,
    addOnDA,
    sideDA,
    drinkDA,
    comboDA,
    purchaseHistoryDA,
    promotionDA,
};


