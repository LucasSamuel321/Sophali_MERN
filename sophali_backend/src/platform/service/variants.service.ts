
import { v4 as uuidv4 } from 'uuid';
import { variationTypeDA } from '../data-access';

class VariantsService {


    async getVariants(data: any) {
        const { foodTruckId } = data;
        const variants = await variationTypeDA.findAll({ foodTruckId });
        return {
            status: "success",
            message: "Variants fetched successfully",
            data: variants
        };
    }

    async addVariantType(data: any) {
        const { title, subtitle, foodTruckId } = data;
  
        const variationType = await variationTypeDA.create({
            id: uuidv4(),
            name: title,
            description: subtitle,
            foodTruckId: foodTruckId
        })
        return {
            status: "success",
            message: "Variant type added successfully",
            data: variationType
        };
    }

    async addVariantElement(data: any) {
        const { type_id, name, extra_price } = data;
        await variationTypeDA.updateOne(
            { id: type_id },
            {
                $push: {
                    elements: {
                        name,
                        extra_price
                    }
                }
            }
        )
    }

    async removeVariantElement(data: any) {
        const { type_id, name } = data;
        await variationTypeDA.updateOne(
            { id: type_id },
            { $pull: { elements: { name: name } } 
        })
    }

    async removeVariantType(data: any) {
        const { type_id } = data;
        await variationTypeDA.deleteOne( { id: type_id })
    }


}

export default VariantsService;