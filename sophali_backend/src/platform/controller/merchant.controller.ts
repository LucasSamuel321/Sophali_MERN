import { UserType } from "../../@types";
import cloudinary from "../../utils/imageUpload/cloudinary";
import { addOnsService, comboService, drinkService, foodTruckService, mainItemService, menuService, sideService, userService, variantsService } from "../service";



class MerchantController {

    //Auth Controller
    async signup(req: any, res: any) {
        try {
            const data = req.body;
            console.log("register:data", data);
            const merchant = await userService.signup(data, UserType.MERCHANT);
            console.log("register:merchant", merchant);
            if(merchant.status === "success") {
                res.status(200).json({
                    status: "success",
                    message: "User created successfully",
                    data: merchant.data
                });
            } else {
                res.status(500).json({
                    status: "error",
                    message: merchant.message
                });
            }
        } catch (error:any) {
            console.log("Register-Error!", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }
    async signin(req: any, res: any) {
        try {
            const merchant = await userService.signin(req.body, UserType.MERCHANT);
            if(merchant.status === "success") {
                const truck = await foodTruckService.getMyTruck(merchant.data.id);
                res.status(200).json({
                    status: "success",
                    message: "User logged in successfully",
                    data: {
                        user: merchant.data,
                        truck: truck
                    }
                });
            } else {
                res.status(401).json({
                    status: "error",
                    message: merchant.message
                });
            }
        } catch (error:any) {
            console.log("error", error);
            res.status(500).json({ message: error.message });
        }
    }

    async deleteAccountOnly(req: any, res: any) {
        try {
            const { id } = req.body;
            await userService.deleteMerchantAccountOnly(id);
            res.status(200).json({ status: "success", message: "Account deleted successfully" });
        } catch (error:any) {
            console.log("error", error);
            res.status(500).json({ message: error.message });
        }
    }

    //Category Controller
    async addCategory(req: any, res: any) {
        try {
            const { name, foodTruckId } = req.body;
            const category = await menuService.addCategory(name, foodTruckId);
            res.status(200).json(category);
        } catch (error:any) {
            console.log("error", error);
            res.status(500).json({ message: error.message });
        }
    }

    
    /*FoodTruck controller */
    
    async getMyTruck(req: any, res: any) {
        try {
            const { owner } = req.body;
            const foodTruck = await foodTruckService.getMyTruck(owner);
            res.status(200).json(foodTruck);
        } catch (error: any) {
            console.log("error", error);
            res.status(500).json({ message: error. message})
        }
    }
    async registerTruck(req: any, res: any) {
        try {
            const data = req.body;
            // Handle two image uploads: "image" (logo) and "truckImage" (cover)
            let logoImageUrl = "default_truck_image.png";
            let coverImageUrl = "default_truck_image.png";

            if (req.files && req.files.image && req.files.image[0]) {
                const logoResult = await cloudinary.uploader.upload(req.files.image[0].path, {
                    folder: "sophali_app",
                });
                logoImageUrl = logoResult.secure_url;
            }

            if (req.files && req.files.truckImage && req.files.truckImage[0]) {
                const coverResult = await cloudinary.uploader.upload(req.files.truckImage[0].path, {
                    folder: "sophali_app",
                });
                coverImageUrl = coverResult.secure_url;
            }

            data.logoImageUrl = logoImageUrl;
            data.coverImageUrl = coverImageUrl;
            const truck = await foodTruckService.registerTruck(data);
            if(truck.status === "success") {
                res.status(200).json({
                    status: "success",
                    message: "Truck registered successfully",
                    data: truck.data
                });
                console.log("truck", truck);
            } else {
                res.status(500).json({
                    status: "error",
                    message: "Something went wrong"
                });
            }
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    /*Variants controller */

    async getVariants(req: any, res: any) {
        try {
            const data = req.body;
            const variants = await variantsService.getVariants(data);
            if(variants.status === "success") {
                res.status(200).json({
                    status: "success",
                    message: "Variants fetched successfully",
                    variants: variants.data
                });
            } else {
                res.status(500).json({
                    status: "error",
                    message: variants.message
                });
            }
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }
    async addVariantType(req: any, res: any) {
        try {
            const data = req.body;
            const variant = await variantsService.addVariantType(data);
            if(variant.status === "success") {
                res.status(200).json({
                    status: "success",
                    message: "Truck registered successfully",
                    data: variant.data
                });
            } else {
                res.status(500).json({
                    status: "error",
                    message: variant.message
                });
            }
        } catch (error: any) {
            console.log("error", error);
            res.status(500).json({ message: error.message });
        }
    }

    async removeVariantType(req: any, res: any) {
        try {
            const data = req.body;
            await variantsService.removeVariantType(data);
            res.status(200).json({
                status: "success",
                message: "Variant type removed successfully"
            });
        } catch (error: any) {
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async addVariantElement(req: any, res: any) {
        try {
            const data = req.body;
            await variantsService.addVariantElement(data);
            res.status(200).json({
                status: "success",
                message: "Variant element added successfully"
            });
        } catch (error: any) {
            console.log("error", error);
            res.status(500).json({ 
                status: "error", 
                message: error.message 
            });
        }
    }

    async removeVariantElement(req: any, res: any) {
        try {
            const data = req.body;
            await variantsService.removeVariantElement(data);
                res.status(200).json({
                    status: "success",
                    message: "Variant element removed successfully"
                });
        } catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    /*AddOn controller */
    async addAddOn(req: any, res: any) {
        try {
            const data = req.body;
            const addOn = await addOnsService.addAddOn(data);
            res.status(200).json({
                status: "success",
                message: "AddOn added successfully",
                data: addOn
            });
        } catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async getAddOn(req: any, res: any) {
        try {
            const data = req.body;
            const addOns = await addOnsService.getAddOn(data);
            res.status(200).json({
                status: "success",
                message: "AddOns fetched successfully",
                addOns: addOns
            });
        } catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async removeAddOn(req: any, res: any) {
        try {
            const data = req.body;
            await addOnsService.removeAddOn(data);
            res.status(200).json({
                status: "success",
                message: "AddOn removed successfully"
            });
        } catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    /*MainItem controller */
    async addMainItem(req: any, res: any) {
        try {
            const data = req.body;
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "sophali_app", // optional folder
            });
            data.imageUrl = result.secure_url;
                const mainItem = await mainItemService.addMainItem(data);
            res.status(200).json({
                status: "success",
                message: "MainItem added successfully",
                data: mainItem
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async getMainItems(req: any, res: any) {
        try {
            const data = req.body;
            const mainItems = await mainItemService.getMainItems(data);
            res.status(200).json({
                status: "success",
                message: "MainItems fetched successfully",
                data: mainItems
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async removeMainItem(req: any, res: any) {
        try {
            const data = req.body;
            await mainItemService.removeMainItem(data);
            res.status(200).json({
                status: "success",
                message: "MainItem removed successfully"
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    /*Drink controller */
    async addDrink(req: any, res: any) {
        try {
            const data = req.body;
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "sophali_app", // optional folder
            });
                data.imageUrl = result.secure_url;
                const drink = await drinkService.addDrink(data);
                res.status(200).json({
                    status: "success",
                    message: "Drink added successfully",
                    data: drink
                });
            
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async getDrinks(req: any, res: any) {
        try {
            const data = req.body;
            const drinks = await drinkService.getDrinks(data);
            res.status(200).json({
                status: "success",
                message: "Drinks fetched successfully",
                data: drinks
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async removeDrink(req: any, res: any) {
        try {
            const data = req.body;
            await drinkService.removeDrink(data);
            res.status(200).json({
                status: "success",
                message: "Drink removed successfully"
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    /*Side controller */
    async addSide(req: any, res: any) {
        try {
            const data = req.body;
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "sophali_app", // optional folder
            });
            data.imageUrl = result.secure_url;
            const side = await sideService.addSide(data);
            res.status(200).json({
                status: "success",
                message: "Side added successfully",
                data: side
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async getSides(req: any, res: any) {
        try {
            const data = req.body;
            const sides = await sideService.getSides(data);
            res.status(200).json({
                status: "success",
                message: "Sides fetched successfully",
                data: sides
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async removeSide(req: any, res: any) {
        try {
            const data = req.body;
            await sideService.removeSide(data);
            res.status(200).json({
                status: "success",
                message: "Side removed successfully"
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    /*Combo controller */
    async addCombo(req: any, res: any) {
        try {
            const data = req.body;
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "sophali_app", // optional folder
            });
            data.imageUrl = result.secure_url;
            const combo = await comboService.addCombo(data);
            res.status(200).json({
                status: "success",
                message: "Combo added successfully",
                data: combo
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async getCombos(req: any, res: any) {
        try {
            const data = req.body;
            const combos = await comboService.getCombos(data);
            res.status(200).json({
                status: "success",
                message: "Combos fetched successfully",
                data: combos
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async removeCombo(req: any, res: any) {
        try {
            const data = req.body;
            await comboService.removeCombo(data);
            res.status(200).json({
                status: "success",
                message: "Combo removed successfully"
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async getComboById(req: any, res: any) {
        try {
            const data = req.body;
            const combo = await comboService.getComboById(data);
            res.status(200).json({
                status: "success",
                message: "Combo fetched successfully",
                data: combo
            });
        }
        catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }

    async updateCombo(req: any, res: any) {
        try {
            const data = req.body;
            const combo = await comboService.updateCombo(data);
            res.status(200).json({
                status: "success",
                message: "Combo updated successfully",
                data: combo
            });
        } catch (error: any) {
            console.log("error", error);
            res.status(500).json({ status: "error", message: error.message });
        }
    }
}

export default MerchantController;