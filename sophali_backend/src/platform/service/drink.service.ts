import { drinkDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';

class DrinkService {

    async addDrink(data: any) {
        const drink = await drinkDA.create({
            id: uuidv4(),
            name: data.name,
            foodTruckId: data.foodTruckId,
            imageUrl: data.imageUrl,
            description: data.description,
            basePrice: Number(data.basePrice),
            prepareTime: Number(data.prepareTime),
            variants: JSON.parse(data.variants),
            promotions: JSON.parse(data.promotions),
            isActive: data.isActive
        });
        return drink;
    }

    async getDrinks(data: any) {
        const { foodTruckId } = data;
        const drinks = await drinkDA.findAll({ foodTruckId });
        return drinks;
    }

    async removeDrink(data: any) {
        const { id } = data;
        await drinkDA.deleteOne( { id } );
    }    
}

export default DrinkService;