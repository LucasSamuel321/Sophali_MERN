import { Schema, model } from 'mongoose';

// Sub-schema to capture operational hours per day
// Example data for operational hours (times are now numbers, e.g., 5 for 05:00, 17 for 17:00, 13.5 for 13:30):
// [
//   { day: 'Monday', openTime: 9, closeTime: 17, closed: false },
//   { day: 'Tuesday', openTime: 9, closeTime: 17, closed: false },
//   { day: 'Wednesday', openTime: 9, closeTime: 17, closed: false },
//   { day: 'Thursday', openTime: 9, closeTime: 17, closed: false },
//   { day: 'Friday', openTime: 9, closeTime: 17, closed: false },
//   { day: 'Saturday', openTime: 10, closeTime: 15, closed: false },
//   { day: 'Sunday', closed: true },
//   { day: 'Special', openTime: 13.5, closeTime: 17, closed: false } // 13:30 = 13.5
// ]
const OperationalHoursSchema = new Schema(
  {
    day: {
      type: String,
      enum: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      required: true
    },
    openTime: { type: Number }, // e.g., 9 for 09:00, 13.5 for 13:30
    closeTime: { type: Number }, // e.g., 17 for 17:00, 15.5 for 15:30
    closed: { type: Boolean, default: false }
  },
  { _id: false }
);

const FoodTruckSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  owner: { type: String, required: true, ref: "User" },
  address: { type: String, required: true },
  description: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  logoImageUrl: { type: String, default: "default_truck_image.png"},
  coverImageUrl: { type: String, default: "default_truck_image.png"},
  star: { type: Number, default: 4.5 },
  maxPrice: { type: Number, required: true },
  minPrice: { type: Number, required: true },
  freeDelivery: { type: Boolean, default: false },
  active: { type: Boolean, default: false },
  operationalHours: { type: [OperationalHoursSchema], default: [] }
});

export const FoodTruckModel = model('FoodTruck', FoodTruckSchema); 