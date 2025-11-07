# Menu Items Management

This directory contains the components for managing menu items across different categories (Meals, Drinks, Sides, Combos).

## Components

### 1. AddItemModal
A comprehensive modal for adding new menu items with the following features:
- Basic item details (name, description, price, preparation time, taxable status)
- Template selection
- Image upload
- Promotions management
- Variations configuration
- Addons selection
- Additives configuration
- Live preview of the item

**Usage:**
```tsx
<AddItemModal
  visible={showModal}
  onClose={() => setShowModal(false)}
  onSave={(itemData) => handleSaveItem(itemData)}
  category="Meals"
/>
```

### 2. ItemDetailModal
A modal for viewing detailed information about a menu item with edit and delete actions.

**Usage:**
```tsx
<ItemDetailModal
  visible={showDetailModal}
  onClose={() => setShowDetailModal(false)}
  onEdit={(item) => handleEditItem(item)}
  onDelete={(itemId) => handleDeleteItem(itemId)}
  item={selectedItem}
/>
```

### 3. CategoryPage
A dedicated page for managing items within a specific category with:
- Grid view of items
- Add new item functionality
- Item detail view
- Edit and delete actions
- Empty state when no items exist

**Usage:**
```tsx
<CategoryPage
  category="Meals"
  items={mealsItems}
  onAddItem={(item) => handleAddItem(item)}
  onEditItem={(item) => handleEditItem(item)}
  onDeleteItem={(itemId) => handleDeleteItem(itemId)}
  onBack={() => handleBackToCategories()}
/>
```

## Data Structure

### MenuItem Interface
```typescript
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string;
  category: string;
  preparationTime?: string;
  taxable?: boolean;
  addons?: string[];
  icons?: { type: string; value: string }[];
}
```

### MenuCategory Interface
```typescript
interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
  isExpanded?: boolean;
}
```

## Features

### Navigation
- Main categories view with item counts
- Individual category pages with item management
- Back navigation to categories list

### Item Management
- Add new items with comprehensive form
- View item details in modal
- Edit existing items
- Delete items with confirmation
- Image upload support

### UI/UX
- Responsive grid layout for items
- Empty states for categories with no items
- Loading states and error handling
- Consistent design with the rest of the app
- Icon-based statistics display

### Data Persistence
- State management for categories and items
- Add/Edit/Delete operations
- Category-specific item filtering

## Usage Flow

1. **Main View**: User sees all categories with item counts
2. **Category Selection**: User taps on a category to view its items
3. **Item Management**: 
   - View items in grid layout
   - Add new items using the comprehensive form
   - View item details in modal
   - Edit or delete items
4. **Navigation**: Back to categories list

## Styling

All components use consistent styling defined in their respective StyleSheet objects, following the app's design system with:
- Light theme with subtle shadows
- Consistent spacing and typography
- Icon usage from Ionicons
- Responsive layouts
- Touch-friendly interaction areas

