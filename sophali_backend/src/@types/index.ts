//Enumerator
export enum Gender {
    Male,
    Female
  }
  
export enum UserType {
    ADMIN, 
    MERCHANT,
    ENDUSER,
    DRIVER
  }

export enum Country {
    US,
    CANADA
}

export enum Tag {
    HALAL,
    KOSHER,
    VEGEN,
}

export enum CartItemType {
    EATNOW,
    EATLATER,
    GIFT,
    ALREADYPAID
}

export enum OrderStatus {
    PENDING,
    ACCEPT,
    REJECT,
    READY,
    END
}

export enum ItemType {
    MAINITEM,
    SIDE,
    DRINK,
    COMBO
}

// Interfaces
export interface AddOn {
  element: string;
  price: number;
}

export interface UserProfileData {
  first_name: string;
  last_name: string;
  screenName: string;
  gender: Number;
  email: string;
  phone_number: string;
  company_name: string;
  password: string;
  streetNumber: string;
  streetDirection: string;
  streetName: string;
  city: string;
  state: string;
  zipCode: string;
  country: Number;
  bankName: string,
  bankRoutingNumber: string,
  bankAccountNumber: string,
  bankAccountHolder: string,
  bankAccountType: string,
}

