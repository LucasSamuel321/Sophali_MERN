import { Schema, model } from 'mongoose';
import { VariationSchema } from './Variation.model';
import { PromotionSchema } from './Promotion.model';

const DrinkSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true }, 
  type: { type: String, default: "drink" },
  description: { type: String, required: true },
  foodTruckId: { type: String, required: true, ref: "FoodTruck" },
  variants: { type: [VariationSchema], default: [] },
  imageUrl: { type: String, required: true },
  basePrice: { type: Number, required: true },
  star: { type: Number, default: 4.5 },
  prepareTime: { type: Number, default: 10 },
  promotions: { type: [PromotionSchema], default: [] },
  isActive: { type: Boolean, default: false },
});

export const DrinkModel = model('Drink', DrinkSchema); 
