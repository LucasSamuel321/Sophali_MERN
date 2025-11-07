# Complete User Service Usage Example

## Updated User Service Features

The user service has been updated to handle complete profile data and create Stripe customers for all users. Here's how to use it:

### 1. Profile Data Structure

```typescript
const profileData = {
    first_name: "John",
    last_name: "Doe", 
    screenName: "johndoe123",
    gender: Gender.Male, // 0 for Male, 1 for Female
    email: "john.doe@example.com",
    phone_number: "+1234567890",
    password: "securePassword123",
    streetNumber: "123",
    streetDirection: "N",
    streetName: "Main Street",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: Country.US // 1 for US, 2 for Canada
};
```

### 2. User Signup

```typescript
import { userService } from "../platform/service";
import { UserType, Gender, Country } from "../@types";

// Example usage in a controller
async function signupUser(req: any, res: any) {
    try {
        const profileData = req.body;
        const userType = UserType.ENDUSER; // or UserType.MERCHANT
        
        const result = await userService.signup(profileData, userType);
        
        if (result.status === "success") {
            res.status(200).json({
                status: "success",
                message: "User created successfully",
                data: result.data
            });
        } else {
            res.status(400).json({
                status: "error",
                message: result.message
            });
        }
    } catch (error: any) {
        console.error("Signup error:", error);
        res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
}
```

### 3. Stripe Integration

The service now automatically creates Stripe customers for all users:

- **Regular Users**: Get a Stripe customer account for making payments
- **Merchants**: Can optionally get a Stripe Connect account (requires approval)

#### Stripe Customer Creation (Automatic)

```typescript
// This happens automatically during signup
const stripeCustomer = await paymentService.createStripeCustomer(profileData);
```

#### Stripe Connect Account Creation (Optional for Merchants)

```typescript
// Only use this if you have Stripe Connect approval
const connectAccount = await paymentService.createStripeConnectAccount(profileData);
```

### 4. Complete User Data Structure

The service creates users with all required fields:

```typescript
const userData = {
    id: "uuid-generated",
    stripe_account_id: "cus_xxx", // Stripe customer ID
    user_type: UserType.ENDUSER,
    first_name: "John",
    last_name: "Doe",
    screenName: "johndoe123",
    gender: Gender.Male,
    password: "hashedPassword",
    email: "john.doe@example.com",
    phone_number: "+1234567890",
    avatarImage: "avatar.png",
    streetNumber: "123",
    streetDirection: "N",
    streetName: "Main Street",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: Country.US,
    deliveryPoints: [],
    paymentMethods: [],
    bankAccounts: [],
    isBanned: false
};
```

### 5. Error Handling

The service includes comprehensive error handling:

- **Duplicate User Check**: Prevents creating users with same email and user type
- **Stripe Failures**: Won't block user creation if Stripe fails
- **Validation**: Ensures all required fields are present
- **Database Errors**: Handles database operation failures gracefully

### 6. Environment Setup

Make sure you have these environment variables:

```bash
# .env file
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### 7. Usage in Controllers

```typescript
// endUser.controller.ts
async signup(req: any, res: any) {
    try {
        const profileData = req.body;
        const user = await userService.signup(profileData, UserType.ENDUSER);
        res.status(200).json(user);
    } catch (error: any) {
        console.log("error", error);
        res.status(500).json({ message: error.message });
    }
}

// merchant.controller.ts (if you have one)
async signup(req: any, res: any) {
    try {
        const profileData = req.body;
        const user = await userService.signup(profileData, UserType.MERCHANT);
        res.status(200).json(user);
    } catch (error: any) {
        console.log("error", error);
        res.status(500).json({ message: error.message });
    }
}
```

### 8. Key Benefits

1. **Complete Profile Support**: Handles all user profile fields
2. **Automatic Stripe Integration**: Creates Stripe customers for all users
3. **Error Resilience**: User creation continues even if Stripe fails
4. **Type Safety**: Uses proper TypeScript interfaces
5. **Flexible**: Works for all user types (Admin, Merchant, EndUser, Driver)
6. **PCI Compliant**: Follows security best practices

### 9. Testing

Test the service with:

```typescript
// Test data
const testProfile = {
    first_name: "Test",
    last_name: "User",
    screenName: "testuser",
    gender: Gender.Male,
    email: "test@example.com",
    phone_number: "+1234567890",
    password: "testpass123",
    streetNumber: "456",
    streetDirection: "S",
    streetName: "Test Ave",
    city: "Test City",
    state: "TS",
    zipCode: "12345",
    country: Country.US
};

const result = await userService.signup(testProfile, UserType.ENDUSER);
console.log(result);
```

The service is now complete and ready to handle your user registration needs with full Stripe integration!
