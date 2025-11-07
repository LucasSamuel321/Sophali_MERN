import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation as useNavigationExpo } from '@react-navigation/native';
import axios from 'axios';
import { useContext } from 'react';
import { config } from '../config';
import { GlobalContext, initialValue, useNavigation } from '../context';
import { toast } from './use-toast';
import useAddons from './useAddons';
import useCombos from './useCombos';
import useDrinks from './useDrinks';
import useMainItems from './useMainItems';
import useSides from './useSides';
import useVariants from './useVariants';

const useAuth = () => {
    const { state, update }: any = useContext(GlobalContext);
    const { setActiveTab } = useNavigation();
    const navigation = useNavigationExpo();
    const { getVariants } = useVariants();
    const { getAddons } = useAddons();
    const { getMainItems } = useMainItems();
    const { getDrinks } = useDrinks();
    const { getSides } = useSides();
    const { getCombos } = useCombos();
    const signup = async (data: any): Promise<{ success: boolean; user?: any; message?: string }> => {
        try {

            const request: any = await axios.post(`${config.serverUrl}/merchant/register`, data)
            const result = request.data;

            if (result.status === 'success') {
                return { success: true, user: result?.data };
            } else {
                toast({
                    title: "Error!",
                    description: result.message,
                    type: "error",
                })
                return { success: false, message: result.message };
            }
        } catch (error: any) {
            console.log("message", error.response)
            console.log("Sign Up Error!: ", error);
            toast({
                title: "Error!",
                description: error.response.data.message,
                type: "error",
            })
            return { success: false, message: error.response?.data?.message || 'Signup failed' };
        }
    }

    const signin = async (data: any) => {
        try {
            const request: any = await axios.post(`${config.serverUrl}/merchant/login`, data);
            const result = request.data;

            if (result.status === 'success') {
                toast({
                    title: "Success!",
                    description: "Sign in Success!",
                    type: "success",
                })
                update({ userData: { id: result.data.user.id, name: result.data.user.name, location: result.data.user.address } });
                update({ foodTruck: result.data.truck});
                await getDatas(result.data.user, result.data.truck);
                // Use useRouter from expo-router for navigation
                setActiveTab('KOB');
                navigation.navigate('KOB' as never);
                return true;
            } else {
                toast({
                    title: "Error!",
                    description: result.message,
                    type: "error",
                });
                return false;
            }
        } catch (error: any) {
            console.log("Sign In Error!: ", error.message);
            toast({
                title: error.status,
                description: error.response.data.message,
                type: "error",
            });
            return false
        }
    }

    const signout = async () => {
        try {
            await AsyncStorage.removeItem('isAuthenticated');
            await AsyncStorage.removeItem('userData');
            update({ ...initialValue })
        } catch (error: any) {
            console.log("Sign Up Error!: ", error.message);
            toast({
                title: error.status,
                description: error.message,
                type: "error",
            });
        }
    }

    const assign = (data:any) => {
        update({userData: {...data}})
    }

    const getDatas = async (userData: any, truckData: any) => {
        await getVariants(truckData?.id);
        await getAddons(truckData?.id);
        await getMainItems(truckData?.id);
        await getDrinks(truckData?.id);
        await getSides(truckData?.id);
        await getCombos(truckData?.id);
    }

    return {
        isAuth: state.isAuthenticated,
        userData: state.userData,
        signup,
        signin,
        signout,
        assign,
    }
}

export default useAuth;