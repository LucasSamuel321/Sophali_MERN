import { promotionDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';

class PromotionService {

    async addPromotion(data: any) {
        const { name, rules, foodTruckId } = data;
        const promotion = await promotionDA.create({
            id: uuidv4(),
            name,
            foodTruckId,
            rules,
            isActive: true
        });
        return promotion;
    }

    async getPromotion(data: any) {
        const { foodTruckId } = data;
        const promotions = await promotionDA.findAll({ filter: { foodTruckId } });
        return promotions;
    }

    async removePromotion(data: any) {
        const { id } = data;
        await promotionDA.deleteOne({ id });
    }
}

export default PromotionService;