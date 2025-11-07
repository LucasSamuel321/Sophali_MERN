import { Schema, model } from 'mongoose';
import { AddOnSchema } from './AddOn.model';
import { VariationSchema } from './Variation.model';


const PurchasedItemSchema = new Schema({
  id: { type: String, required: true},
  owner: { type: String, required: true, ref: "User" },
  itemId: { type: String, required: true },
  quantity: { type: Number, required: true },
  variants: { type: [VariationSchema], default: [] },
  addOns: { type: [AddOnSchema] , default: []},
  isGift: { type: Boolean, default: false },
});

export const PurchasedItemModel = model('PurchasedItem', PurchasedItemSchema); 