import { Schema, model } from 'mongoose';
import { Country, Gender, UserType, OrderStatus } from '../../@types';


const OrderSchema = new Schema({
  id: { type: String, required: true},
  purchasedItemId: { type: String, required: true, ref: "PurchasedItem"},
  orderStatus: { type: Number, enum: Object.values(OrderStatus), default: OrderStatus.PENDING },
  time: { type: Date , default: Date.now() }
});

export const OrderModel = model('Order', OrderSchema); 