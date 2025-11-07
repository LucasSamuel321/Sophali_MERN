import { mainItemDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';

class MainItemService {

    async addMainItem(data: any) {
        const mainItem = await mainItemDA.create({
            id: uuidv4(),
            name: data.name,
            categoryId: data.categoryId,
            foodTruckId: data.foodTruckId,
            imageUrl: data.imageUrl,
            description: data.description,
            basePrice: Number(data.basePrice),
            // calories: data.calories,
            prepareTime: Number(data.prepareTime),
            essentialInclusions: JSON.parse(data.essentialInclusions),
            addOns: JSON.parse(data.addOns),
            variants: JSON.parse(data.variants),
            promotions: JSON.parse(data.promotions),
            isActive: data.isActive === "true" ? true : false
        });
        return mainItem;
    }

        async getMainItems(data: any) {
            const { foodTruckId } = data;
            const mainItems = await mainItemDA.findAll({ foodTruckId });
            return mainItems;
        }

        async removeMainItem(data: any) {
            const { id } = data;
            await mainItemDA.deleteOne({ id });
        }
}

export default MainItemService;