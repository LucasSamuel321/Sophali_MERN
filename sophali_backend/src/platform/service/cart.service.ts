import { cartDA, comboDA, drinkDA, foodTruckDA, mainItemDA, sideDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';
import { CartModel } from "../models";

class CartService {

    async addSearchedItemToCart(data: any) {
        console.log(data);
        let cart: any;
        if(data.itemType === 'mainItem' || data.itemType === 'side') {
            cart = await cartDA.create({
                id: uuidv4(),
                owner: data.owner,
                itemType: data.itemType,
                itemId: data.itemId,
                quantity: data.quantity,
                variants: data.variants,
                addOns: data.addOns,
                // promotions: data.promotions,
                eatingType: Number(data.eatingType),
                totalPrice: data.totalPrice,
            });
        } else if(data.itemType === 'drink') { 
            cart = await cartDA.create({
                id: uuidv4(),
                owner: data.owner,
                itemType: data.itemType,
                itemId: data.itemId,
                quantity: data.quantity,
                variants: data.variants,
                // promotions: data.promotions,
                eatingType: Number(data.eatingType),
                totalPrice: data.totalPrice,
            });
        } else {
            cart = await cartDA.create({
                id: uuidv4(),
                owner: data.owner,
                foodTruckId: data.foodTruckId,
                itemType: data.itemType,
                itemId: data.itemId,
                quantity: data.quantity,
                // promotions: data.promotions,
                variantsForMainItem: data.variantsForMainItem,
                variantsForSide: data.variantsForSide,
                variantsForDrink: data.variantsForDrink,
                addOnsForMainItem: data.addOnsForMainItem,
                addOnsForSide: data.addOnsForSide,
                eatingType: Number(data.eatingType),
                totalPrice: data.totalPrice,
            });
        }

        if(data.itemType === 'mainItem') {
            cart.itemId = await mainItemDA.findOne({ id: data.itemId  });
        } else if(data.itemType === 'side') {
            cart.itemId = await sideDA.findOne({ id: data.itemId  });
        } else if(data.itemType === 'drink') {
            cart.itemId = await drinkDA.findOne({ id: data.itemId  });
        } else {
            cart.itemId = await comboDA.findOne({ id: data.itemId  });
        }
        
        return cart;
    }

    async addGiftToCart(data: any) {
        // const cart = await cartDA.create({
        //     id: uuidv4(),
        //     owner: data.owner,
        //     itemType: data.itemType,
        //     itemId: data.itemId,
        // });
        // return cart;
    }
    
    async addPurchasedItemToCart(data: any) {
        // const cart = await cartDA.create({
        //     id: uuidv4(),
        //     owner: data.owner,
        //     itemType: data.itemType,
        //     itemId: data.itemId,
        // });
        // return cart;
    }
    async getCartItems(data: any) {
        const cart = await CartModel.aggregate([
            { $match: data },
            {
                $lookup: {
                    from: "mainitems",
                    let: { itemId: "$itemId", itemType: "$itemType" },
                    pipeline: [
                        { $match: { $expr: { $and: [
                            { $eq: ["$id", "$$itemId"] },
                            { $eq: ["$$itemType", "mainItem"] }
                        ] } } }
                    ],
                    as: "mainItemData"
                }
            },
            {
                $lookup: {
                    from: "sides",
                    let: { itemId: "$itemId", itemType: "$itemType" },
                    pipeline: [
                        { $match: { $expr: { $and: [
                            { $eq: ["$id", "$$itemId"] },
                            { $eq: ["$$itemType", "side"] }
                        ] } } }
                    ],
                    as: "sideData"
                }
            },
            {
                $lookup: {
                    from: "drinks",
                    let: { itemId: "$itemId", itemType: "$itemType" },
                    pipeline: [
                        { $match: { $expr: { $and: [
                            { $eq: ["$id", "$$itemId"] },
                            { $eq: ["$$itemType", "drink"] }
                        ] } } }
                    ],
                    as: "drinkData"
                }
            },
            {
                $lookup: {
                    from: "combos",
                    let: { itemId: "$itemId", itemType: "$itemType" },
                    pipeline: [
                        { $match: { $expr: { $and: [
                            { $eq: ["$id", "$$itemId"] },
                            { $eq: ["$$itemType", "combo"] }
                        ] } } }
                    ],
                    as: "comboData"
                }
            },
            {
                $addFields: {
                    itemData: {
                        $cond: [
                            { $eq: ["$itemType", "mainItem"] }, { $arrayElemAt: ["$mainItemData", 0] },
                            {
                                $cond: [
                                    { $eq: ["$itemType", "side"] }, { $arrayElemAt: ["$sideData", 0] },
                                    {
                                        $cond: [
                                            { $eq: ["$itemType", "drink"] }, { $arrayElemAt: ["$drinkData", 0] },
                                            { $arrayElemAt: ["$comboData", 0] }
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                }
            },
            {
                $project: {
                    mainItemData: 0,
                    sideData: 0,
                    drinkData: 0,
                    comboData: 0
                }
            }
        ]);
        // console.log("cart", cart);
        return cart;
        
    }
    async updateQuantityOfCartItem(data: any) {
        const cart = await cartDA.updateOne({ id: data.id }, { quantity: data.quantity } );
        return {
            status: 'success',
            message: 'Cart updated successfully',
            data: cart
        };
    }
    async deleteCart(data: any) {
        const cart = await cartDA.deleteOne( { id: data.id });
        return {
            status: 'success',
            message: 'Cart deleted successfully',
            data: cart
        };
    }
}

export default CartService;