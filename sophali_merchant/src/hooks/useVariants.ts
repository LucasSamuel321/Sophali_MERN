import axios from "axios";
import { useContext } from "react";
import { config } from "../config";
import { GlobalContext } from "../context";
import { toast } from "./use-toast";

interface AdditiveItem {
  name: string;
  extraPrice: number;
}

interface AdditiveSection {
  id: string;
  title: string;
  subtitle: string;
  items: AdditiveItem[];
  isExpanded: boolean;
}

const useVariants = () => {
    const { state, update }: any = useContext(GlobalContext);
    
    const updateVariants = async (variants: AdditiveSection[]) => {
        try {
            update({ variants: [...state.variants, ...variants] })
        } catch (error: any) {
            console.log("Update Variants Error!: ", error.message);
        }
    }

    const toggleSection = (sectionId: string) => {
        const updatedVariants = state.variants.map((section: AdditiveSection) => 
            section.id === sectionId 
                ? { ...section, isExpanded: !section.isExpanded }
                : section
        );
        update({ variants: updatedVariants });
    };
    
    
    const deleteItem = async (sectionId: string, name: string) => {
        const result = await axios.post(`${config.serverUrl}/merchant/variants/removeElement`, { name, type_id: sectionId });
        if(result.data.status === 'success') {
            const updatedVariants = state.variants.map((section: AdditiveSection) => 
                section.id === sectionId 
                    ? {
                        ...section,
                        items: section.items.filter((item: AdditiveItem) => item.name !== name)
                    }
                    : section
            );
            update({ variants: updatedVariants });
        } else {
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            })
        }
    };
    
    const deleteAllItems = async (sectionId: string) => {
        const result = await axios.post(`${config.serverUrl}/merchant/variants/removeType`, { type_id: sectionId });
        if(result.data.status === 'success') {
            const updatedVariants = state.variants.filter((section: AdditiveSection) => 
                section.id !== sectionId 
            );
            update({ variants: updatedVariants });
        } else {
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            })
        }
    };

    const addVariantType = async (title: string, subtitle: string) => {

        const result = await axios.post(`${config.serverUrl}/merchant/variants/addType`, { title, subtitle, foodTruckId: state.foodTruck?.id });
        if(result.data.status === 'success') {
            const newVariantType: AdditiveSection = {
                id: result.data.data?.id,
                title: result.data.data?.name,
                subtitle: result.data.data?.description,
                items: [],
                isExpanded: false
            };
            update({ variants: [...state.variants, newVariantType] });
            toast({
                type: "success",
                title: "Success!",
                description: "Variant type added successfully."
            })
        } else {
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            })
        }
    }
    
    const addVariantElement = async (sectionId: string, name: string, extraPrice: number = 0) => {
        const result = await axios.post(`${config.serverUrl}/merchant/variants/addElement`, { name, extra_price:extraPrice, type_id: sectionId });
        if(result.data.status === 'success') {
            const newElement: AdditiveItem = {
                name,
                extraPrice
            };
            const updatedVariants = state.variants.map((section: AdditiveSection) => 
                section.id === sectionId 
                    ? {
                        ...section,
                        items: [...section.items, newElement]
                    }
                    : section
            );
            update({ variants: updatedVariants });
        } 
    }

    const publishChanges = () => {
        // Here you would typically save to backend
        console.log('Publishing changes:', state.variants);
        // You could add a success callback or notification here
    }

    const getVariants = async (foodTruckId: string) => {
        const result = await axios.post(`${config.serverUrl}/merchant/variants/getVariants`, { foodTruckId });
        if(result.data.status === 'success') {
            const variants = result.data.variants.map((variant: any) => ({
                id: variant.id,
                title: variant.name,
                subtitle: variant.description,
                items: variant.elements.map((item:any) => ({
                    name: item.name,
                    extraPrice: item.extra_price
                })),
                isExpanded: true
            }));
            update({ variants });
        } else {
            toast({
                type: "error",
                title: "Error!",
                description: "Something went wrong."
            })
        }
    }

    return {
        variants: state.variants,
        updateVariants,
        toggleSection,
        deleteItem,
        deleteAllItems,  
        addVariantType,
        addVariantElement,
        publishChanges,
        getVariants,
    }
}

export default useVariants;