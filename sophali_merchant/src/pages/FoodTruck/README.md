# Food Truck Management

This module provides comprehensive food truck registration and management functionality for merchants.

## Features

### 1. Food Truck Registration
- Complete registration form with all required fields
- Form validation for required fields
- Price range validation (max > min)
- Automatic owner assignment from user data
- Default values for optional fields

### 2. Food Truck Display
- Detailed view of registered food truck information
- Logo image display with fallback
- Status toggle (active/inactive)
- Edit functionality

### 3. Food Truck Editing
- Pre-filled form with existing data
- Same validation as registration
- Update functionality

## Components

### `FoodTruckRegisterModal`
- Modal component for food truck registration
- Form fields: name, address, description, logo URL, price range, free delivery
- Validation and error handling
- Loading states

### `FoodTruckDisplay`
- Displays food truck information in a card format
- Shows: name, description, address, price range, rating, free delivery status
- Status toggle switch
- Edit button

### `FoodTruckEditModal`
- Modal component for editing food truck information
- Pre-fills form with existing data
- Same validation as registration form

## Data Schema

The food truck follows this schema:
```typescript
{
  id: string;
  name: string;
  owner: string;
  address: string;
  description: string;
  logoImageUrl: string;
  star: number;
  maxPrice: number;
  minPrice: number;
  freeDelivery: boolean;
  active: boolean;
}
```

## API Endpoints

- `POST /merchant/truck/register` - Register new food truck
- `PUT /merchant/truck/update` - Update food truck information
- `PATCH /merchant/truck/status` - Toggle food truck status

## Usage

```typescript
import useFoodTruck from '@/src/hooks/useFoodTruck';

const { foodTruck, registerFoodTruck, updateFoodTruck, toggleFoodTruckStatus } = useFoodTruck();
```

## State Management

Food truck data is managed through the global context and can be accessed via the `useFoodTruck` hook. The state is automatically updated after successful API calls.
