import { AddOn, Combo, Drink, MainItem, Side, Variation } from '../types/menu';

export type GlobalValueType = {
    isAuthenticated: string;
    chattingHistory: Object;
    userData: {
        id: string,
        name: string,
        location: string
    } | null;
    orders: Array<{
        id: string;
        name: string;
        amount: number;
        price: number;
        star: number;
        description: string;
        calories: string;
        prepareTime: string;
    }>;
    foodTruck: {
        id: string;
        name: string;
        owner: string;
        address: string;
        description: string;
        logoImageUrl: string;
        star: number;
        maxPrice: number;
        minPrice: number;
        freeDelivery: boolean;
        active: boolean;
    } | null;
    variants: Array<Variation>;
    addons: Array<AddOn>;
    mainItems: {
        items: MainItem[];
        isExpanded: boolean;
    };
    drinks: {
        items: Drink[];
        isExpanded: boolean;
    };
    sides: {
        items: Side[];
        isExpanded: boolean;
    };
    combos: {
        items: Combo[];
        isExpanded: boolean;
    };
};