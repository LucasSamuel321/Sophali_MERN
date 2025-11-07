import axios from "axios";
import { useContext } from "react";
import { Alert } from "react-native";
import { config } from "../config";
import { GlobalContext } from "../context";
import { MainItem, MainItemFormData } from "../types/menu";
import { toast } from "./use-toast";

interface MainItemsState {
  items: MainItem[];
  isExpanded: boolean;
}

const useMainItems = () => {
    const { state, update }: any = useContext(GlobalContext);

    const updateMainItems = async (mainItems: Partial<MainItemsState>) => {
        try {
            update({ mainItems: { ...state.mainItems, ...mainItems } });
        } catch (error: any) {
            console.log("Update Main Items Error!: ", error.message);
        }
    }

    const getMainItems = async (foodTruckId: string) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/mainItems/getMainItems`, { foodTruckId });
            if(result.data.status === 'success') {
                const mainItems: MainItemsState = {
                    items: result.data.data || [],
                    isExpanded: false
                };
                update({ mainItems });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Something went wrong."
                });
            }
        } catch (error: any) {
            console.log("Get Main Items Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to fetch main items."
            });
        }
    }

    const addMainItem = async (itemData: FormData) => {
        try {
            const headers = itemData instanceof FormData 
                ? { 'Content-Type': 'multipart/form-data' }
                : { 'Content-Type': 'application/json' };
            const result = await axios.post(`${config.serverUrl}/merchant/mainItems/addMainItem`, itemData, { headers });
            if(result.data.status === 'success') {
                const newItem: MainItem = result.data.data;
                update({ 
                    mainItems: { 
                        ...state.mainItems, 
                        items: [...state.mainItems.items, newItem] 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Main item added successfully."
                });
                return true;
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to add main item."
                });
                return false;
            }
        } catch (error: any) {
            console.log("Add Main Item Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to add main item."
            });
            return false;
        }
    }

    const updateMainItem = async (id: string, itemData: Partial<MainItemFormData>) => {
        try {
            const result = await axios.put(`${config.serverUrl}/merchant/mainItems/updateMainItem`, { id, ...itemData });
            if(result.data.status === 'success') {
                const updatedItem: MainItem = result.data.mainItem;
                update({ 
                    mainItems: { 
                        ...state.mainItems, 
                        items: state.mainItems.items.map((item: MainItem) => 
                            item.id === id ? updatedItem : item
                        ) 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Main item updated successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to update main item."
                });
            }
        } catch (error: any) {
            console.log("Update Main Item Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to update main item."
            });
        }
    }

    const deleteMainItem = async (id: string) => {
        try {
            const result = await axios.delete(`${config.serverUrl}/merchant/mainItems/deleteMainItem`, { data: { id } });
            if(result.data.status === 'success') {
                update({ 
                    mainItems: { 
                        ...state.mainItems, 
                        items: state.mainItems.items.filter((item: MainItem) => item.id !== id) 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Main item deleted successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to delete main item."
                });
            }
        } catch (error: any) {
            console.log("Delete Main Item Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to delete main item."
            });
        }
    }

    return {
        mainItems: state.mainItems,
        updateMainItems,
        getMainItems,
        addMainItem,
        updateMainItem,
        deleteMainItem
    }
}

export default useMainItems;