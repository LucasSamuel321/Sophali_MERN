import { calculateDistance } from "../../utils/calculateDistance";
import { comboDA, drinkDA, foodTruckDA, mainItemDA, sideDA } from "../data-access";
import { v4 as uuidv4 } from 'uuid';

class FoodTruckService {

    async getMyTruck(owner: string) {
        const data = await foodTruckDA.findOne({ owner });
        return data;
    }
    async registerTruck(foodTruck:any) {
        const id = uuidv4();
        const data: any = await foodTruckDA.create({ 
            id,  
            name: foodTruck.name,
            owner: foodTruck.owner,
            phoneNumber: foodTruck.phoneNumber,
            address: foodTruck.address,
            description: foodTruck.description,
            logoImageUrl: foodTruck.logoImageUrl,
            coverImageUrl: foodTruck.coverImageUrl,
            maxPrice: Number(foodTruck.maxPrice),
            minPrice: Number(foodTruck.minPrice),
            freeDelivery: foodTruck.freeDelivery === "true" ? true : false,
            operationalHours: JSON.parse(foodTruck.operationalHours),
            active: foodTruck.active === "true" ? true : false
        });
        return { status: "success", message: "Truck registered successfully", data: data };
    }

    async getFoodTrucks(filter: any = {}) {
        const data = await foodTruckDA.findAll(filter);
        return data;
    }

    async getFoodtrucksNearyou(location: string, radius: number) {

        const data: any = await foodTruckDA.findAll();
        // const filteredData = await Promise.all(data.map(async (foodTruck: any) => {
        //     const distance = await calculateDistance(location, foodTruck.address);
        //     if(distance && Number(distance.distance.split(" ")[0]) <= radius) {
        //         return {
        //             ...foodTruck,
        //             distance: distance.distance,
        //             duration: distance.duration
        //         }
        //     }
        //     return null;
        // }));
        // return filteredData.filter((foodTruck: any) => foodTruck !== null);
        return data;
    }

    async getFoods(foodTruckIds: string[]) {
        const [mainItems, combos, sides, drinks] = await Promise.all([
            mainItemDA.findAll({ foodTruckId: { $in: foodTruckIds } }),
            comboDA.findAllCombos({ foodTruckId: { $in: foodTruckIds } }),
            sideDA.findAll({ foodTruckId: { $in: foodTruckIds } }),
            drinkDA.findAll({ foodTruckId: { $in: foodTruckIds } })
        ]);
        return { mainItems, combos, sides, drinks };
    }
    
}

export default FoodTruckService;