# Navigation System

This directory contains the navigation components for the restaurant management system, designed to match the Figma design.

## Components

### 1. TopBar
The top navigation bar that displays:
- Current time
- Navigation tabs (Dashboard, KOB, Menu, Promotions, Availability)
- Notification bell with badge
- Profile/restaurant logo
- Close button (optional)

**Props:**
- `currentTime`: Current time string (default: '12:00')
- `activeTab`: Currently active tab
- `onTabPress`: Callback when a tab is pressed
- `onMenuPress`: Callback when menu button is pressed
- `onNotificationPress`: Callback when notification bell is pressed
- `onProfilePress`: Callback when profile is pressed
- `onClosePress`: Callback when close button is pressed
- `showCloseButton`: Whether to show close button
- `notificationCount`: Number of notifications

### 2. Sidebar
The left sidebar navigation that displays:
- Menu categories (Items, Additives, Extras, Variants)
- Admin options (Templates, Settings)
- Promotions (Promo Items, Specials, Ads)
- Collapsible functionality for tablets

**Props:**
- `activeSection`: Currently active section
- `activeItem`: Currently active item
- `onSectionPress`: Callback when section is pressed
- `onItemPress`: Callback when item is pressed
- `isCollapsed`: Whether sidebar is collapsed (tablet only)

### 3. SlideOutMenu
The slide-out menu for mobile devices that displays:
- Restaurant information and logo
- Navigation menu items
- Back button to close

**Props:**
- `isVisible`: Whether menu is visible
- `onClose`: Callback to close menu
- `onItemPress`: Callback when menu item is pressed
- `activeItem`: Currently active item
- `restaurantName`: Restaurant name
- `restaurantAddress`: Restaurant address

### 4. MainLayout
The main layout component that combines all navigation components:
- Manages responsive behavior (tablet vs mobile)
- Handles state for active tabs and sidebar items
- Provides unified navigation interface

**Props:**
- `children`: Content to render in main area
- `activeTab`: Currently active tab
- `activeSidebarItem`: Currently active sidebar item
- `onTabChange`: Callback when tab changes
- `onSidebarItemChange`: Callback when sidebar item changes
- `showSidebar`: Whether to show sidebar
- `showSlideOutMenu`: Whether to show slide-out menu

## Usage

```tsx
import { MainLayout } from '../components/Navigation';

const MyPage = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [activeSidebarItem, setActiveSidebarItem] = useState('Items');

  return (
    <MainLayout
      activeTab={activeTab}
      activeSidebarItem={activeSidebarItem}
      onTabChange={setActiveTab}
      onSidebarItemChange={setActiveSidebarItem}
    >
      {/* Your page content here */}
    </MainLayout>
  );
};
```

## Responsive Behavior

- **Tablet**: Shows sidebar on the left, can be collapsed
- **Mobile**: Shows slide-out menu when hamburger is pressed
- **All devices**: Top bar with navigation tabs

## Styling

All components use the responsive constants from `../constants/ResponsiveConstants` for consistent spacing, font sizes, and component dimensions across different screen sizes.

## Icons

The navigation uses Ionicons from `@expo/vector-icons` for consistent iconography throughout the application.

