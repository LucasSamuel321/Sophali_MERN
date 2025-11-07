import { Schema, model } from 'mongoose';
import { Country, Gender, UserType } from '../../@types';

export interface Wallet {
  walletName: string;
  balance: number;
}

// Payment method interfaces that comply with PCI DSS
export interface PaymentMethod {
  id: string;
  type: 'card' | 'google_pay' | 'apple_pay';
  isDefault: boolean;
  last4?: string; // Only last 4 digits for display purposes
  brand?: string; // Visa, MasterCard, etc.
  expiryMonth?: number;
  expiryYear?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Card-specific payment method (stores only non-sensitive data)
export interface CardPaymentMethod extends PaymentMethod {
  type: 'card';
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  cardholderName: string;
  // DO NOT store: card number, CVV, full expiry date
}

// Digital wallet payment methods
export interface GooglePayMethod extends PaymentMethod {
  type: 'google_pay';
  googlePayToken: string; // Reference token from Google Pay
}

export interface ApplePayMethod extends PaymentMethod {
  type: 'apple_pay';
  applePayToken: string; // Reference token from Apple Pay
}

// Payment method schema that complies with PCI DSS
const PaymentMethodSchema = new Schema({
  id: { type: String, required: true }, // Payment processor token/reference
  type: { 
    type: String, 
    enum: ['card', 'google_pay', 'apple_pay'], 
    required: true 
  },
  isDefault: { type: Boolean, default: false },
  last4: { type: String }, // Only last 4 digits
  brand: { type: String }, // Visa, MasterCard, etc.
  expiryMonth: { type: Number, min: 1, max: 12 },
  expiryYear: { type: Number, min: new Date().getFullYear() },
  cardholderName: { type: String },
  googlePayToken: { type: String },
  applePayToken: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Bank account interface for secure storage (PCI DSS compliant)
export interface BankAccount {
  id: string; // External payment processor token/reference (e.g., Stripe bank account token)
  accountHolderName: string;
  bankName?: string; // Optional, often auto-detected from routing number
  last4?: string; // Only last 4 digits of account number for display
  routingNumberLast4?: string; // Only last 4 digits of routing number for display
  accountType: 'Checking' | 'Savings';
  isActive: boolean;
  isVerified: boolean; // Whether the bank account has been verified
  createdAt: Date;
  updatedAt: Date;
}

// Bank account schema (for payouts, not payments) - SECURE VERSION
const BankAccountSchema = new Schema({
  id: { type: String, required: true }, // Payment processor token (Stripe, etc.)
  accountHolderName: { type: String, required: true },
  bankName: { type: String }, // Optional, often auto-detected from routing number
  last4: { type: String, match: /^\d{4}$/ }, // Only last 4 digits of account number
  routingNumberLast4: { type: String, match: /^\d{4}$/ }, // Only last 4 digits of routing number
  accountType: { type: String, enum: ['Checking', 'Savings'], required: true },
  isActive: { type: Boolean, default: true },
  isVerified: { type: Boolean, default: false }, // Bank account verification status
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const UserSchema = new Schema({
  id: { type: String, required: true},
  stripe_account_id: { type: String, default: "" }, 
  user_type: { type: Number, required: true }, // UserType: {0: Admin, 1: Merchant, 2: EndUser, 3: Driver}
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  screenName: { type: String, required: true },
  gender: { type: Number, enum: [0, 1], required: true }, // 0: Male, 1: Female
  password: { type: String, required: true },
  email: { type: String, required: true },
  phone_number: { type: String, required: true },
  company_name: { type: String, default: "" },
  avatarImage: { type: String, default: "avatar.png" },
  //address
  streetNumber: { type: String, required: true },
  streetDirection: { type: String, required: true },
  streetName: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  country: { type: Number, enum: [0, 1], default: 0 }, // 0: US, 1: Canada
  deliveryPoints: { type: [String], default: [] },
  
  // Payment methods (PCI DSS compliant)
  paymentMethods: { type: [PaymentMethodSchema], default: [] },
  walletBalance: { type: Number, default: 0 },
  // Bank accounts for payouts (not for payments) - SECURE TOKEN-BASED STORAGE
  // NEVER store full account numbers or routing numbers directly
  // Use payment processor tokens (Stripe, etc.) for secure bank account management
  bankAccounts: { type: [BankAccountSchema], default: [] },
  
  isBanned: { type: Boolean, default: false }
});

export const UserModel = model('User', UserSchema); 