import axios from 'axios';
import { useContext } from 'react';
import { config } from '../config';
import { GlobalContext } from '../context';
import { toast } from './use-toast';

const useFoodTruck = () => {
    const { state, update }: any = useContext(GlobalContext);
   
    const registerFoodTruck = async (data: any) => {
        try {
            // Check if data is FormData (for image uploads) or regular object
            const headers = data instanceof FormData 
                ? { 'Content-Type': 'multipart/form-data' }
                : { 'Content-Type': 'application/json' };

            const result = await axios.post(`${config.serverUrl}/merchant/truck/register`, data, { headers });
            const responseData = result.data;
            if(responseData.status === 'success') {
                update({ foodTruck: responseData.data });
                return { status: "success" }
            } else {
                toast({
                    title: 'Error!',
                    description: responseData.message,
                    type: 'error'
                });
                return { status: "error" }
            }
        } catch (error: any) {
            console.error('Food truck registration error:', error);
            toast({
                title: 'Error!',
                description: error.response?.data?.message || 'Failed to register food truck',
                type: 'error'
            });
            return { status: "error" }
        }
    }

    const updateFoodTruck = async (data: any) => {
        try {
            // Check if data is FormData (for image uploads) or regular object
            const headers = data instanceof FormData 
                ? { 'Content-Type': 'multipart/form-data' }
                : { 'Content-Type': 'application/json' };

            const result = await axios.put(`${config.serverUrl}/merchant/truck/update`, data, { headers });
            update({ foodTruck: result.data });
            toast({
                title: 'Success!',
                description: 'Food truck updated successfully!',
                type: 'success'
            });
            return result.data;
        } catch (error: any) {
            console.error('Food truck update error:', error);
            toast({
                title: 'Error!',
                description: error.response?.data?.message || 'Failed to update food truck',
                type: 'error'
            });
            throw error;
        }
    }

    const toggleFoodTruckStatus = async (active: boolean) => {
        try {
            const result = await axios.patch(`${config.serverUrl}/merchant/truck/status`, { active });
            update({ foodTruck: { ...state.foodTruck, active } });
            toast({
                title: 'Success!',
                description: `Food truck ${active ? 'activated' : 'deactivated'} successfully!`,
                type: 'success'
            });
            return result.data;
        } catch (error: any) {
            console.error('Food truck status toggle error:', error);
            toast({
                title: 'Error!',
                description: error.response?.data?.message || 'Failed to update food truck status',
                type: 'error'
            });
            throw error;
        }
    }

    return {
        foodTruck: state.foodTruck,
        registerFoodTruck,
        updateFoodTruck,
        toggleFoodTruckStatus
    }
}

export default useFoodTruck;