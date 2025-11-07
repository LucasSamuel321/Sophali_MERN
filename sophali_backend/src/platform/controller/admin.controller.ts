import { UserType } from "../../@types";
import { userDA } from "../data-access";
import { foodTruckService, menuService, userService } from "../service";
import { v4 as uuidv4 } from 'uuid';


class AdminController {

    async RegisterAdmin () {
        try {
            const admin = await userDA.findOne({ user_type: 0});
            // if(admin) {
            //     console.log("admin already exists");
            //     return;
            // } else
             {
                const id = uuidv4();
                const adminData = {
                    id,
                    first_name: "Ali",
                    last_name: "Shah", 
                    user_type: 0,
                    screenName: "AliNawadShah",
                    gender: 0, // Male
                    password: "ali",
                    email: "Ali.shah@sophali.io",
                    phone_number: "14806007528",
                    company_name: "sophali",
                    streetNumber: "3820",
                    streetDirection: "E",
                    streetName: "Main St",
                    city: "Mesa",
                    state: "AZ",
                    zipCode: "85205",
                    country: 0 // US
                };
        
                // Import userService here to avoid circular dependency
                
                
                console.log("Registering admin user...");
                const result = await userDA.create(adminData);
                if (result) {
                    console.log("Admindata", result);
                } else {
                    console.log("⚠️ Admin registration result failed");
                }
            }
        } catch (error: any) {
            console.error("❌ Error registering admin:", error.message);
        }
    }
}

export default AdminController;