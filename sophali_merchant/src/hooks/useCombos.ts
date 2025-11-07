import axios from "axios";
import { useContext } from "react";
import { config } from "../config";
import { GlobalContext } from "../context";
import { Combo, ComboFormData } from "../types/menu";
import { toast } from "./use-toast";

interface CombosState {
  items: Combo[];
  isExpanded: boolean;
}

const useCombos = () => {
    const { state, update }: any = useContext(GlobalContext);

    const updateCombos = async (combos: Partial<CombosState>) => {
        try {
            update({ combos: { ...state.combos, ...combos } });
        } catch (error: any) {
            console.log("Update Combos Error!: ", error.message);
        }
    }

    const getCombos = async (foodTruckId: string) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/combos/getCombos`, { foodTruckId });
            if(result.data.status === 'success') {
                console.log("combos", result.data.data.length)
                const combos: CombosState = {
                    items: result.data.data || [],
                    isExpanded: false
                };
                update({ combos });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Something went wrong."
                });
            }
        } catch (error: any) {
            console.log("Get Combos Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to fetch combos."
            });
        }
    }

    const addCombo = async (itemData: FormData) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/combos/addCombo`, itemData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            if(result.data.status === 'success') {
                const newItem: Combo = result.data.data;
                update({ 
                    combos: { 
                        ...state.combos, 
                        items: [...state.combos.items, newItem] 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Combo added successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to add combo."
                });
            }
        } catch (error: any) {
            console.log("Add Combo Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to add combo."
            });
        }
    }

    const updateCombo = async (id: string, itemData: Partial<ComboFormData>) => {
        try {
            const result = await axios.put(`${config.serverUrl}/merchant/combos/updateCombo`, { id, ...itemData }, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            if(result.data.status === 'success') {
                const updatedItem: Combo = result.data.data;
                update({ 
                    combos: { 
                        ...state.combos, 
                        items: state.combos.items.map((item: Combo) => 
                            item.id === id ? updatedItem : item
                        ) 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Combo updated successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to update combo."
                });
            }
        } catch (error: any) {
            console.log("Update Combo Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to update combo."
            });
        }
    }

    const deleteCombo = async (id: string) => {
        try {
            const result = await axios.delete(`${config.serverUrl}/merchant/combos/deleteCombo`, { data: { id } });
            if(result.data.status === 'success') {
                update({ 
                    combos: { 
                        ...state.combos, 
                        items: state.combos.items.filter((item: Combo) => item.id !== id) 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Combo deleted successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to delete combo."
                });
            }
        } catch (error: any) {
            console.log("Delete Combo Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to delete combo."
            });
        }
    }

    return {
        combos: state.combos,
        updateCombos,
        getCombos,
        addCombo,
        updateCombo,
        deleteCombo
    }
}

export default useCombos;