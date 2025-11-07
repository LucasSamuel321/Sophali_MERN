import { Schema, model } from 'mongoose';
import { Tag } from '../../@types';
import { VariationSchema } from './Variation.model';
import { AddOnSchema } from './AddOn.model';
import { PromotionSchema } from './Promotion.model';

export const EssentialInclusionSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  removable: { type: Boolean, default: true }
});


const MainItemSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, default: "mainItem" },
  categoryId: { type: String, ref: "Category", default: null },
  foodTruckId: { type: String, required: true, ref: "FoodTruck" },
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
  basePrice: { type: Number, required: true },
  star: { type: Number, default: 4.5 },
  calories: { type: [Number], default: [400, 600] },
  prepareTime: { type: Number, default: 10 },
  essentialInclusions: { type: [EssentialInclusionSchema], default: [] },
  addOns: { type: [AddOnSchema], default: [] },
  variants: { type: [VariationSchema], default: [] },
  promotions: { type: [PromotionSchema], default: [] },
  isActive: { type: Boolean, default: false },
});

export const MainItemModel = model('MainItem', MainItemSchema); 
export default MainItemModel;