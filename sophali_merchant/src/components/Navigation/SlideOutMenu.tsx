import useFoodTruck from '@/src/hooks/useFoodTruck';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FONT_SIZES, ICON_SIZES, SPACING } from '../../constants/ResponsiveConstants';

interface SlideOutMenuProps {
  isVisible: boolean;
  onClose: () => void;
  onItemPress?: (item: string) => void;
  activeItem?: string;
  restaurantName?: string;
  restaurantAddress?: string;
}

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
}

const SlideOutMenu: React.FC<SlideOutMenuProps> = ({
  isVisible,
  onClose,
  onItemPress,
  activeItem = 'Dashboard',
  restaurantName = 'Curry On Wheels',
  restaurantAddress = '1 Yonge St., Toronto',
}) => {
  const menuItems: MenuItem[] = [
    { id: 'Dashboard', label: 'Dashboard', icon: 'grid-outline' },
    { id: 'KOB', label: 'KOB', icon: 'document-text-outline', badge: 18 },
    { id: 'Menu', label: 'Menu', icon: 'restaurant-outline' },
    { id: 'Promotions', label: 'Promotions', icon: 'pricetag-outline' },
    { id: 'Reports', label: 'Reports', icon: 'bar-chart-outline' },
    { id: 'Settings', label: 'Settings', icon: 'settings-outline' },
    { id: 'Logout', label: 'Logout', icon: 'log-out-outline' },
  ];

  const { foodTruck } = useFoodTruck();

  if (!isVisible) {
    return null;
  }

  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={styles.backdrop} onPress={onClose} />
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onClose}>
            <Ionicons name="arrow-back" size={ICON_SIZES.MD} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.restaurantInfo}>
          <View style={styles.logoContainer}>
            <Image 
              style={styles.logo} 
              source={{ uri: foodTruck?.logoImageUrl }}
              defaultSource={{uri: "https://res.cloudinary.com/do99dohrh/image/upload/v1760739320/truckLogo_jyhpqn.png"}}
            />
          </View>
          <View style={styles.restaurantInfoText}>
            <Text style={styles.restaurantName}>{foodTruck?.name || 'Sandwich truck'}</Text>
            <Text
              style={styles.restaurantAddress}
              numberOfLines={3}
              ellipsizeMode="tail"
            >
              {foodTruck?.address || '1234 N 35th Ave, Phoenix, AZ 85019, United States'}
            </Text>
          </View>
        </View>

        <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                activeItem === item.id && styles.activeMenuItem
              ]}
              onPress={() => onItemPress?.(item.id)}
            >
              <View style={styles.menuItemContent}>
                <Ionicons 
                  name={item.icon as any} 
                  size={ICON_SIZES.MD} 
                  color={activeItem === item.id ? '#fff' : '#d1d5db'} 
                />
                <Text style={[
                  styles.menuItemLabel,
                  activeItem === item.id && styles.activeMenuItemLabel
                ]}>
                  {item.label}
                </Text>
              </View>
              {item.badge && item.badge > 0 && (
                <View style={[
                  styles.badge,
                  activeItem === item.id && styles.activeBadge
                ]}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 280,
    height: '100%',
    backgroundColor: 'rgba(14, 30, 43, 1)',
    paddingTop: SPACING.XL,
  },
  header: {
    paddingHorizontal: SPACING.MD,
    paddingBottom: SPACING.MD,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: SPACING.MD,
    paddingBottom: SPACING.MD,
    width: '100%',
  },
  logoContainer: {
    // marginBottom: SPACING.MD,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#f97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#fff',
    fontSize: FONT_SIZES.SM,
    fontWeight: 'bold',
  },
  restaurantInfoText: {
    flex: 1,
    marginLeft: SPACING.MD,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  restaurantName: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'left',
    marginBottom: SPACING.XS,
  },
  restaurantAddress: {
    fontSize: FONT_SIZES.SM,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'left',
    lineHeight: 18,
  },
  menuContainer: {
    flex: 1,
    paddingTop: SPACING.MD,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.MD,
    marginHorizontal: SPACING.SM,
    borderRadius: 8,
  },
  activeMenuItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemLabel: {
    fontSize: FONT_SIZES.MD,
    fontWeight: '500',
    color: '#d1d5db',
    marginLeft: SPACING.MD,
  },
  activeMenuItemLabel: {
    color: '#fff',
  },
  badge: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.XS,
  },
  activeBadge: {
    backgroundColor: '#fff',
  },
  badgeText: {
    color: '#fff',
    fontSize: FONT_SIZES.XS,
    fontWeight: 'bold',
  },
});

export default SlideOutMenu;

