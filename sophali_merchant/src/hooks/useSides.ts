import axios from "axios";
import { useContext } from "react";
import { config } from "../config";
import { GlobalContext } from "../context";
import { Side, SideFormData } from "../types/menu";
import { toast } from "./use-toast";

interface SidesState {
  items: Side[];
  isExpanded: boolean;
}

const useSides = () => {
    const { state, update }: any = useContext(GlobalContext);

    const updateSides = async (sides: Partial<SidesState>) => {
        try {
            update({ sides: { ...state.sides, ...sides } });
        } catch (error: any) {
            console.log("Update Sides Error!: ", error.message);
        }
    }

    const getSides = async (foodTruckId: string) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/sides/getSides`, { foodTruckId });
            if(result.data.status === 'success') {
                const sides: SidesState = {
                    items: result.data.data || [],
                    isExpanded: false
                };
                update({ sides });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Something went wrong."
                });
            }
        } catch (error: any) {
            console.log("Get Sides Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to fetch sides."
            });
        }
    }

    const addSide = async (itemData: FormData) => {
        try {
            const result = await axios.post(`${config.serverUrl}/merchant/sides/addSide`, itemData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            if(result.data.status === 'success') {
                const newItem: Side = result.data.data;
                update({ 
                    sides: { 
                        ...state.sides, 
                        items: [...state.sides.items, newItem] 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Side added successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to add side."
                });
            }
        } catch (error: any) {
            console.log("Add Side Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to add side."
            });
        }
    }

    const updateSide = async (id: string, itemData: Partial<SideFormData>) => {
        try {
            const result = await axios.put(`${config.serverUrl}/merchant/sides/updateSide`, { id, ...itemData });
            if(result.data.status === 'success') {
                const updatedItem: Side = result.data.side;
                update({ 
                    sides: { 
                        ...state.sides, 
                        items: state.sides.items.map((item: Side) => 
                            item.id === id ? updatedItem : item
                        ) 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Side updated successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to update side."
                });
            }
        } catch (error: any) {
            console.log("Update Side Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to update side."
            });
        }
    }

    const deleteSide = async (id: string) => {
        try {
            const result = await axios.delete(`${config.serverUrl}/merchant/sides/deleteSide`, { data: { id } });
            if(result.data.status === 'success') {
                update({ 
                    sides: { 
                        ...state.sides, 
                        items: state.sides.items.filter((item: Side) => item.id !== id) 
                    } 
                });
                toast({
                    type: "success",
                    title: "Success!",
                    description: "Side deleted successfully."
                });
            } else {
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to delete side."
                });
            }
        } catch (error: any) {
            console.log("Delete Side Error!: ", error.message);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to delete side."
            });
        }
    }

    return {
        sides: state.sides,
        updateSides,
        getSides,
        addSide,
        updateSide,
        deleteSide
    }
}

export default useSides;