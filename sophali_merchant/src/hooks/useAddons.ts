import axios from "axios";
import { useContext } from "react";
import { config } from "../config";
import { GlobalContext } from "../context";
import { toast } from "./use-toast";

interface Addon {
  id: string;
  name: string;
  foodTruckId: string;
  extraPrice: number;
  isActive: boolean;
}

const useAddons = () => {
    const { state, update }: any = useContext(GlobalContext);

    const getAddons = async (foodTruckId: string) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/addOn/get`, { foodTruckId });

            if(result.data.status === 'success') {
                const addons = result.data.addOns.map((addon: any) => ({
                    id: addon.id,
                    name: addon.name,
                    foodTruckId: addon.foodTruckId,
                    extraPrice: addon.extraPrice,
                    isActive: addon.isActive
                }));
                update({ addons });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to fetch addons."
                });
            }
        } catch (error: any) {
            console.log("Get Addons Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            });
        }
    }

    const addAddon = async (name: string, extraPrice: number) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/addOn/add`, { 
                name, 
                extraPrice, 
                foodTruckId: state.foodTruck?.id 
            });
            if(result.data.status === 'success') {
                const newAddon: Addon = {
                    id: result.data.data?.id,
                    name: result.data.data?.name,
                    foodTruckId: result.data.data?.foodTruckId,
                    extraPrice: result.data.data?.extraPrice,
                    isActive: result.data.data?.isActive
                };
                update({ addons: [...state.addons, newAddon] });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Addon added successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Something went wrong."
                });
            }
        } catch (error: any) {
            console.log("Add Addon Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            });
        }
    }

    const updateAddon = async (id: string, name: string, extraPrice: number) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/addOn/updateAddon`, { 
                id, 
                name, 
                extraPrice 
            });
            if(result.data.status === 'success') {
                const updatedAddons = state.addons.map((addon: Addon) => 
                    addon.id === id 
                        ? { ...addon, name, extraPrice }
                        : addon
                );
                update({ addons: updatedAddons });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Addon updated successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Something went wrong."
                });
            }
        } catch (error: any) {
            console.log("Update Addon Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            });
        }
    }

    const deleteAddon = async (id: string) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/addOn/remove`, { id });
            if(result.data.status === 'success') {
                const updatedAddons = state.addons.filter((addon: Addon) => addon.id !== id);
                update({ addons: updatedAddons });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Addon deleted successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Something went wrong."
                });
            }
        } catch (error: any) {
            console.log("Delete Addon Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            });
        }
    }

    const toggleAddonStatus = async (id: string) => {
        try {
            const currentAddon = state.addons.find((addon: Addon) => addon.id === id);
            if (!currentAddon) return;

            const result = await axios.post(`${config.serverUrl}/merchant/addOn/toggleAddonStatus`, { 
                id, 
                isActive: !currentAddon.isActive 
            });
            if(result.data.status === 'success') {
                const updatedAddons = state.addons.map((addon: Addon) => 
                    addon.id === id 
                        ? { ...addon, isActive: !addon.isActive }
                        : addon
                );
                update({ addons: updatedAddons });
                toast({
                    type: "success",
                    title: "Success!",
                    description: `Addon ${!currentAddon.isActive ? 'activated' : 'deactivated'} successfully.`
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Something went wrong."
                });
            }
        } catch (error: any) {
            console.log("Toggle Addon Status Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            });
        }
    }

    return {
        addons: state.addons,
        getAddons,
        addAddon,
        updateAddon,
        deleteAddon,
        toggleAddonStatus
    }
}

export default useAddons;