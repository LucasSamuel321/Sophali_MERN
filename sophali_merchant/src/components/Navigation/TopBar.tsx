import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COMPONENT_SIZES, FONT_SIZES, ICON_SIZES, SPACING } from '../../constants/ResponsiveConstants';
import useFoodTruck from '@/src/hooks/useFoodTruck';

interface TopBarProps {
  currentTime?: string;
  activeTab?: string;
  onTabPress?: (tab: string) => void;
  onMenuPress?: () => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
  onClosePress?: () => void;
  showCloseButton?: boolean;
  notificationCount?: number;
}

const TopBar: React.FC<TopBarProps> = ({
  activeTab = 'KOB',
  onTabPress,
  onMenuPress,
  onNotificationPress,
  onProfilePress,
  onClosePress,
  showCloseButton = false,
  notificationCount = 0,
}) => {
  const tabs = [
    { id: 'Dashboard', icon: 'grid-outline', label: 'Dashboard' },
    { id: 'KOB', icon: 'document-text-outline', label: 'KOB', badge: notificationCount },
    { id: 'Menu', icon: 'restaurant-outline', label: 'Menu' },
    { id: 'Promotions', icon: 'pricetag-outline', label: 'Promotions' },
  ];

  const { foodTruck } = useFoodTruck();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        
        <View style={styles.leftSection}>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Ionicons name="menu" size={ICON_SIZES.MD} color="#333" />
          </TouchableOpacity>
          
          <View style={styles.tabContainer}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.tab,
                  activeTab === tab.id && styles.activeTab
                ]}
                onPress={() => onTabPress?.(tab.id)}
              >
                <Ionicons 
                  name={tab.icon as any} 
                  size={ICON_SIZES.SM} 
                  color={activeTab === tab.id ? '#fff' : '#333'} 
                />
                <Text style={[
                  styles.tabLabel,
                  activeTab === tab.id && styles.activeTabLabel
                ]}>
                  {tab.label}
                </Text>
                {/* {tab.badge && tab.badge > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{tab.badge}</Text>
                  </View>
                )} */}
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.rightSection}>
          <TouchableOpacity style={styles.iconButton} onPress={onNotificationPress}>
            <Ionicons name="notifications" size={ICON_SIZES.MD} color="#333" />
            {notificationCount > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>A</Text>
              </View>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileButton} onPress={onProfilePress}>
            
            <Image style={styles.profileImage} source={{ uri: foodTruck?.logoImageUrl }} />
          </TouchableOpacity>
          
          {showCloseButton && (
            <TouchableOpacity style={styles.closeButton} onPress={onClosePress}>
              <Ionicons name="close" size={ICON_SIZES.MD} color="#333" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 1)',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.XS,
    paddingVertical: SPACING.XS,
    // height: COMPONENT_SIZES.HEADER_HEIGHT,
  },

  time: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '600',
    color: '#333',
  },
  leftSection: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  menuButton: {
    padding: SPACING.XS,
    marginRight: SPACING.SM,
  },
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.SM,
    paddingVertical: SPACING.XS,
    marginHorizontal: SPACING.XS,
    borderRadius: 36,
    position: 'relative',
  },
  activeTab: {
    backgroundColor: 'rgba(24, 28, 46, 1)',
  },
  tabLabel: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '500',
    color: '#333',
    marginLeft: SPACING.XS,
  },
  activeTabLabel: {
    color: '#fff',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: FONT_SIZES.XS,
    fontWeight: 'bold',
  },
  rightSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  iconButton: {
    padding: SPACING.XS,
    marginRight: SPACING.SM,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#ef4444',
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 'bold',
  },
  profileButton: {
    marginRight: SPACING.SM,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: {
    color: '#fff',
    fontSize: FONT_SIZES.XS,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: SPACING.XS,
  },
});

export default TopBar;

