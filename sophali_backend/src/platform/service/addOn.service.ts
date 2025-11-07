import { addOnDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';

class AddOnsService {

    async addAddOn(data: any) {
        const { name, extraPrice, foodTruckId } = data;
        const addOn = await addOnDA.create({
            id: uuidv4(),
            name,
            foodTruckId,
            extraPrice,
            isActive: true
        });
        return addOn;
    }

    async getAddOn(data: any) {
        const { foodTruckId } = data;
        const addOns = await addOnDA.findAll({ foodTruckId });
        return addOns;
    }

    async removeAddOn(data: any) {
        const { id } = data;
        await addOnDA.deleteOne({ filter: { id } });
    }
}

export default AddOnsService;