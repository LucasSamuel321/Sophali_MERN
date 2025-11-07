import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FONT_SIZES, ICON_SIZES, SPACING } from '../../constants/ResponsiveConstants';

interface SidebarProps {
  activeTab?: string;
  activeSection?: string;
  activeItem?: string;
  onSectionPress?: (section: string) => void;
  onItemPress?: (item: string) => void;
  isCollapsed?: boolean;
}

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
}

interface MenuSection {
  id: string;
  title: string;
  items: MenuItem[];
}

const Sidebar: React.FC<SidebarProps> = ({
  activeTab = 'Dashboard',
  activeSection = 'Items',
  activeItem = 'Items',
  onSectionPress,
  onItemPress,
  isCollapsed = false,
}) => {
  // Define menu sections based on active tab
  const getMenuSections = (): MenuSection[] => {
    switch (activeTab) {
      case 'Menu':
        return [
          {
            id: 'MENUS',
            title: 'MENUS',
            items: [
              { id: 'Items', label: 'Items', icon: 'list-outline' },
              { id: 'Extras', label: 'Extras', icon: 'add-outline' },
              { id: 'Addons', label: 'Addons', icon: 'options-outline' },
              { id: 'Variants', label: 'Variants', icon: 'add-circle-outline' },
            ],
          },
          {
            id: 'ADMIN',
            title: 'ADMIN',
            items: [
              { id: 'Templates', label: 'Templates', icon: 'document-outline' },
              { id: 'Settings', label: 'Settings', icon: 'settings-outline' },
            ],
          },
        ];
      case 'Promotions':
        return [
          {
            id: 'PROMOTIONS',
            title: 'PROMOTIONS',
            items: [
              { id: 'Promo Items', label: 'Promo Items', icon: 'pricetag-outline' },
              { id: 'Specials', label: 'Specials', icon: 'star-outline' },
              { id: 'Ads', label: 'Ads', icon: 'megaphone-outline' },
            ],
          },
          {
            id: 'ADMIN',
            title: 'ADMIN',
            items: [
              { id: 'Templates', label: 'Templates', icon: 'document-outline' },
              { id: 'Settings', label: 'Settings', icon: 'settings-outline' },
            ],
          },
        ];
      default:
        return [];
    }
  };

  const menuSections = getMenuSections();

  // Don't show sidebar for tabs that don't have sub-navigation
  if (menuSections.length === 0) {
    return null;
  }

  if (isCollapsed) {
    return (
      <View style={[styles.container, styles.collapsedContainer]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {menuSections.map((section) => (
            <View key={section.id} style={styles.collapsedSection}>
              <Text style={styles.collapsedSectionTitle}>{section.title}</Text>
              {section.items.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.collapsedItem,
                    activeItem === item.id && styles.activeCollapsedItem
                  ]}
                  onPress={() => onItemPress?.(item.id)}
                >
                  <Ionicons 
                    name={item.icon as any} 
                    size={ICON_SIZES.MD} 
                    color={activeItem === item.id ? '#fff' : '#6b7280'} 
                  />
                  {item.badge && item.badge > 0 && (
                    <View style={styles.collapsedBadge}>
                      <Text style={styles.collapsedBadgeText}>{item.badge}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {menuSections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.item,
                  activeItem === item.id && styles.activeItem
                ]}
                onPress={() => onItemPress?.(item.id)}
              >
                <Ionicons 
                  name={item.icon as any} 
                  size={ICON_SIZES.SM} 
                  color={activeItem === item.id ? '#fff' : '#6b7280'} 
                />
                <Text style={[
                  styles.itemLabel,
                  activeItem === item.id && styles.activeItemLabel
                ]}>
                  {item.label}
                </Text>
                {item.badge && item.badge > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 180,
    backgroundColor: 'rgba(233, 233, 233, 1)',
    height: '100%',
  },
  collapsedContainer: {
    width: 60,
  },
  section: {
    marginBottom: SPACING.LG,
  },
  collapsedSection: {
    marginBottom: SPACING.MD,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.XS,
    fontWeight: '600',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
  },
  collapsedSectionTitle: {
    fontSize: FONT_SIZES.XS,
    fontWeight: '600',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    textAlign: 'center',
    paddingVertical: SPACING.SM,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
    marginHorizontal: SPACING.SM,
    borderRadius: 8,
    position: 'relative',
  },
  collapsedItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.SM,
    marginHorizontal: SPACING.XS,
    borderRadius: 8,
    position: 'relative',
  },
  activeItem: {
    backgroundColor: 'rgba(24, 28, 46, 1)',
  },
  activeCollapsedItem: {
    backgroundColor: '#1e3a8a',
  },
  itemLabel: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '500',
    color: 'rgba(103, 103, 103, 1)',
    marginLeft: SPACING.SM,
    flex: 1,
  },
  activeItemLabel: {
    color: '#fff',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 12,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collapsedBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#ef4444',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: FONT_SIZES.XS,
    fontWeight: 'bold',
  },
  collapsedBadgeText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 'bold',
  },
});

export default Sidebar;
