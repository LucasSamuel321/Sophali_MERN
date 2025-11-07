// Menu Item Types based on backend schemas

export interface EssentialInclusion {
  id: string;
  name: string;
  description?: string;
}

export interface AddOn {
  id: string;
  name: string;
  extraPrice: number;
  isActive: boolean;
}

export interface VariationElement {
  name: string;
  extra_price: number;
}

export interface Variation {
  id: string;
  name: string;
  description: string;
  elements: VariationElement[];
}

export interface Promotion {
  id: string;
  name: string;
  description?: string;
  discountPercentage?: number;
  discountAmount?: number;
  isActive: boolean;
}

export interface MainItem {
  id: string;
  name: string;
  categoryId: string;
  foodTruckId: string;
  imageUrl: string;
  description: string;
  basePrice: number;
  star: number;
  calories: number[];
  prepareTime: number;
  essentialInclusions: EssentialInclusion[];
  addOns: AddOn[];
  variants: Variation[];
  promotions: Promotion[];
  isActive: boolean;
}

export interface Side {
  id: string;
  name: string;
  description: string;
  foodTruckId: string;
  star: number;
  calories: number[];
  prepareTime: number;
  promotions: Promotion[];
  variants: Variation[];
  addOns: AddOn[];
  imageUrl: string;
  basePrice: number;
  isActive: boolean;
}

export interface Drink {
  id: string;
  name: string;
  description: string;
  foodTruckId: string;
  variants: Variation[];
  imageUrl: string;
  basePrice: number;
  star: number;
  calories: number[];
  prepareTime: number;
  promotions: Promotion[];
  isActive: boolean;
}

export interface Combo {
  id: string;
  name: string;
  foodTruckId: string;
  imageUrl: string;
  description: string;
  basePrice: number;
  star: number;
  calories: number;
  prepareTime: number;
  mainItem: string | null; // Single ObjectId reference
  mainItemQuantity: number; // Quantity of main item
  side: string | null; // Single ObjectId reference
  sideQuantity: number; // Quantity of side
  drink: string | null; // Single ObjectId reference
  drinkQuantity: number; // Quantity of drink
  promotions: Promotion[];
  isActive: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: (MainItem | Side | Drink | Combo)[];
  isExpanded?: boolean;
}

// Form data types for creating/editing items
export interface MainItemFormData {
  name: string;
  categoryId: string;
  description: string;
  basePrice: string;
  imageUrl: string;
  star: number;
  calories?: number[];
  prepareTime?: number;
  essentialInclusions?: EssentialInclusion[];
  addOns?: AddOn[];
  variants?: Variation[];
  promotions?: Promotion[];
  isActive?: boolean;
}

export interface SideFormData {
  name: string;
  description: string;
  basePrice: string;
  imageUrl: string;
  star?: number;
  calories?: number;
  prepareTime?: number;
  variants?: Variation[];
  promotions?: Promotion[];
  addOns?: AddOn[];
  isActive?: boolean;
}

export interface DrinkFormData {
  name: string;
  description: string;
  basePrice: string;
  imageUrl: string;
  star?: number;
  prepareTime?: number;
  variants?: Variation[];
  promotions?: Promotion[];
  isActive?: boolean;
}

export interface ComboItem {
  id: string;
  quantity: number;
}

export interface ComboFormData {
  name: string;
  description: string;
  basePrice: number;
  imageUrl: string;
  star?: number;
  calories?: number;
  prepareTime?: number;
  mainItem?: string | null; // Single ObjectId reference
  mainItemQuantity?: number; // Quantity of main item
  side?: string | null; // Single ObjectId reference
  sideQuantity?: number; // Quantity of side
  drink?: string | null; // Single ObjectId reference
  drinkQuantity?: number; // Quantity of drink
  promotions?: Promotion[];
  isActive?: boolean;
}
