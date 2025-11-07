
import axios from 'axios';
import { config } from '../config';

const authService = {
    deleteAccount: async (data: any) => {
        const result = await axios.post(`${config.serverUrl}/merchant/deleteAccount`, data)
        console.log("data", result.data);
        return result.data;
    }
}

export default authService;