import { Schema, model } from 'mongoose';
import { VariationSchema } from './Variation.model';
import { PromotionSchema } from './Promotion.model';
import { AddOnSchema } from './AddOn.model';

const SideSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true }, 
  type: { type: String, default: "side" },
  description: { type: String, required: true },
  foodTruckId: { type: String, required: true, ref: "FoodTruck" },
  star: { type: Number, default: 4.5 },
  calories: { type: Number, default: 400 },
  prepareTime: { type: Number, default: 10 },
  promotions: { type: [PromotionSchema], default: [] },
  variants: { type: [VariationSchema], default: [] },
  addOns: { type: [AddOnSchema], default: [] },
  imageUrl: { type: String, required: true },
  basePrice: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
});

export const SideModel = model('Side', SideSchema); 