import { Schema, model } from 'mongoose';

export const PromotionSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  foodTruckId: { type: String, required: true, ref: "FoodTruck" },
  rules: { type: [String], required: true },
  isActive: { type: Boolean, default: true },
});

export const PromotionModel = model('Promotion', PromotionSchema);
export default PromotionModel;