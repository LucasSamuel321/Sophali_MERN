import { drinkDA, sideDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';

class SideService {

    async addSide(data: any) {
        const side = await sideDA.create({
            id: uuidv4(),
            name: data.name,
            foodTruckId: data.foodTruckId,
            imageUrl: data.imageUrl,
            description: data.description,
            calories: data.calories,
            basePrice: Number(data.basePrice),
            prepareTime: Number(data.prepareTime),
            variants: JSON.parse(data.variants),
            addOns: JSON.parse(data.addOns),
            promotions: JSON.parse(data.promotions),
            isActive: data.isActive
        });
        return side;
    }

    async getSides(data: any) {
        const { foodTruckId } = data;
        const sides = await sideDA.findAll({ foodTruckId });
        return sides;
    }

    async removeSide(data: any) {
        const { id } = data;
        await sideDA.deleteOne({ id } );
    }    
}

export default SideService;