import { Schema, model } from 'mongoose';

export const VariationElementSchema = new Schema({
  name: { type: String, required: true },
  extra_price: { type: Number, required: true, default: 0 },
});

export const VariationSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true }, // Meat, Spicy, Size
  description: { type: String, required: true },
  foodTruckId: { type: String, ref: "FoodTruck" },
  elements: { type: [VariationElementSchema], default: [] },
  isActive: { type: Boolean, default: true },
});

export const VariationTypeModel = model('Variation', VariationSchema);
export default VariationTypeModel;