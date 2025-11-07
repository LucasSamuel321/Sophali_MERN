import { comboDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';

class ComboService {

    async addCombo(data: any) {
        console.log("addCombo data", data);
        const combo = await comboDA.create({
            id: uuidv4(),
            name: data.name,
            foodTruckId: data.foodTruckId,
            imageUrl: data.imageUrl,
            description: data.description,
            basePrice: Number(data.basePrice),
            star: Number(data.star) || 4.5,
            calories: Number(data.calories) || 400,
            prepareTime: Number(data.prepareTime) || 10,
            mainItem: data.mainItem || null,
            mainItemQuantity: Number(data.mainItemQuantity) || 0,
            side: data.side || null,
            sideQuantity: Number(data.sideQuantity) || 0,
            drink: data.drink || null,
            drinkQuantity: Number(data.drinkQuantity) || 0,
            promotions: data.promotions ? JSON.parse(data.promotions) : [],
            isActive: data.isActive === "true" ? true : false
        });
        console.log("addCombo combo", combo);
        return combo;
    }

    async getCombos(data: any) {
        const { foodTruckId } = data;
        const combos = await comboDA.findAllCombos( { foodTruckId } );
        return combos;
    }

    async getComboById(data: any) {
        const { id } = data;
        const combo = await comboDA.findOneCombo({ id } );
        return combo;
    }

    async updateCombo(data: any) {
        const { id, ...updateData } = data;
        const combo = await comboDA.updateOne(
            { id }, 
            updateData 
        );
        return combo;
    }

    async removeCombo(data: any) {
        const { id } = data;
        await comboDA.deleteOne({ id });
    }    
}

export default ComboService;
