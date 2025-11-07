    import axios from "axios";
    import { useContext } from "react";
    import { config } from "../config";
    import { GlobalContext } from "../context";
    import { Drink, DrinkFormData } from "../types/menu";
    import { toast } from "./use-toast";

    interface DrinksState {
    items: Drink[];
    isExpanded: boolean;
    }

    const useDrinks = () => {
        const { state, update }: any = useContext(GlobalContext);

        const updateDrinks = async (drinks: Partial<DrinksState>) => {
            try {
                update({ drinks: { ...state.drinks, ...drinks } });
            } catch (error: any) {
                console.log("Update Drinks Error!: ", error.message);
            }
        }

        const getDrinks = async (foodTruckId: string) => {
            try {
                const result = await axios.post(`${config.serverUrl}/merchant/drinks/getDrinks`, { foodTruckId });
                if(result.data.status === 'success') {
                    const drinks: DrinksState = {
                        items: result.data.data || [],
                        isExpanded: false
                    };
                    update({ drinks });
                } else {
                    toast({
                        type: "error",
                        title: "Error!",
                        description: "Something went wrong."
                    });
                }
            } catch (error: any) {
                console.log("Get Drinks Error!: ", error.message);
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to fetch drinks."
                });
            }
        }

        const addDrink = async (itemData: FormData) => {
            try {
                const result = await axios.post(`${config.serverUrl}/merchant/drinks/addDrink`, itemData , {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
                if(result.data.status === 'success') {
                    const newItem: Drink = result.data.data;
                    update({ 
                        drinks: { 
                            ...state.drinks, 
                            items: [...state.drinks.items, newItem] 
                        } 
                    });
                    toast({
                        type: "success",
                        title: "Success!",
                        description: "Drink added successfully."
                    });
                } else {
                    toast({
                        type: "error",
                        title: "Error!",
                        description: "Failed to add drink."
                    });
                }
            } catch (error: any) {
                console.log("Add Drink Error!: ", error.message);
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to add drink."
                });
            }
        }

        const updateDrink = async (id: string, itemData: Partial<DrinkFormData>) => {
            try {
                const result = await axios.put(`${config.serverUrl}/merchant/drinks/updateDrink`, { id, ...itemData });
                if(result.data.status === 'success') {
                    const updatedItem: Drink = result.data.drink;
                    update({ 
                        drinks: { 
                            ...state.drinks, 
                            items: state.drinks.items.map((item: Drink) => 
                                item.id === id ? updatedItem : item
                            ) 
                        } 
                    });
                    toast({
                        type: "success",
                        title: "Success!",
                        description: "Drink updated successfully."
                    });
                } else {
                    toast({
                        type: "error",
                        title: "Error!",
                        description: "Failed to update drink."
                    });
                }
            } catch (error: any) {
                console.log("Update Drink Error!: ", error.message);
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to update drink."
                });
            }
        }

        const deleteDrink = async (id: string) => {
            try {
                const result = await axios.delete(`${config.serverUrl}/merchant/drinks/deleteDrink`, { data: { id } });
                if(result.data.status === 'success') {
                    update({ 
                        drinks: { 
                            ...state.drinks, 
                            items: state.drinks.items.filter((item: Drink) => item.id !== id) 
                        } 
                    });
                    toast({
                        type: "success",
                        title: "Success!",
                        description: "Drink deleted successfully."
                    });
                } else {
                    toast({
                        type: "error",
                        title: "Error!",
                        description: "Failed to delete drink."
                    });
                }
            } catch (error: any) {
                console.log("Delete Drink Error!: ", error.message);
                toast({
                    type: "error",
                    title: "Error!",
                    description: "Failed to delete drink."
                });
            }
        }

        return {
            drinks: state.drinks,
            updateDrinks,
            getDrinks,
            addDrink,
            updateDrink,
            deleteDrink
        }
    }

    export default useDrinks;