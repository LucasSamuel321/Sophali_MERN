import { Schema, model } from 'mongoose';
import { CartItemType, ItemType } from '../../@types';
import { AddOnSchema } from './AddOn.model';
import { EssentialInclusionSchema } from './MainItem.model';
import { PromotionSchema } from './Promotion.model';

import { VariationElementSchema } from './Variation.model';


export const VariationSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true }, // Meat, Spicy, Size
  description: { type: String, required: true },
  element: { type: VariationElementSchema, default: null },
});

const CartItemSchema = new Schema({
  id: { type: String, required: true },
  owner: { type: String, required: true, ref: "User" },
  foodTruckId:{ type: String, required: true},
  itemType: {  type: String, default: "mainItem" },
  itemId: { type: String, required: true },
  quantity: { type: Number, required: true }, 
  removedInclusions: { type: EssentialInclusionSchema, default: null },
  variants: { type: [VariationSchema], default: [] },
  addOns: { type: [AddOnSchema], default: [] },
  promotions: { type: [PromotionSchema], default: [] },
  isGift: { type: Boolean, default: false },
  variantsForMainItem: { type: [VariationSchema], default: [] },
  variantsForSide: { type: [VariationSchema], default: [] },
  variantsForDrink: { type: [VariationSchema], default: [] },
  addOnsForMainItem: { type: [AddOnSchema], default: [] },
  addOnsForSide: { type: [AddOnSchema], default: [] },
  eatingType: { type: Number, enum: [0, 1, 2, 3], default: 0 }, // 0: EATNOW, 1: EATLATER, 2: GIFT, 3: ALREADYPAID
  totalPrice: { type: Number, default: 0 },
});


export const CartModel = model('CartItem', CartItemSchema); 