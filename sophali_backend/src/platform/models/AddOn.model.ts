import { Schema, model } from 'mongoose';

export const AddOnSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true }, 
  foodTruckId: { type: String, ref: "FoodTruck" },
  extraPrice: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
});

export const AddOnModel = model('AddOn', AddOnSchema);
export default AddOnModel;