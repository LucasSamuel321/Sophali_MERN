import { Schema, model } from 'mongoose';
import { PromotionSchema } from './Promotion.model';


const ComboSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  foodTruckId: { type: String, required: true, ref: "FoodTruck" },
  type: { type: String, default: "combo" },
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
  basePrice: { type: Number, required: true },
  star: { type: Number, default: 4.5 },
  calories: { type: Number, default: 400 },
  prepareTime: { type: Number, default: 10 },
  mainItem: { type: String, ref: "MainItem", default: null },
  mainItemQuantity: { type: Number, default: 0 },
  side: { type: String, ref: "Side", default: null },
  sideQuantity: { type: Number, default: 0 },
  drink: { type: String, ref: "Drink", default: null },
  drinkQuantity: { type: Number, default: 0 },
  promotions: { type: [PromotionSchema], default: [] },
  isActive: { type: Boolean, default: false },
});

export const ComboModel = model('Combo', ComboSchema); 