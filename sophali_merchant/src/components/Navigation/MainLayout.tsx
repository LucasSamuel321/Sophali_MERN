import useAuth from '@/src/hooks/useAuth';
import { useNavigation as useNavigationNative } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '../../context/NavigationContext';
import { useNotificationContext } from '../../context/NotificationContext';
import { useResponsive } from '../../hooks/useResponsive';
import NotificationPanel from '../NotificationPanel';
import Sidebar from './Sidebar';
import SlideOutMenu from './SlideOutMenu';
import TopBar from './TopBar';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { isTablet } = useResponsive();
  const { 
    activeTab, 
    activeSidebarItem, 
    showSidebar,
    setActiveTab, 
    setActiveSidebarItem, 
    setShowSidebar 
  } = useNavigation();
  const navigation = useNavigationNative();

  const [currentTime, setCurrentTime] = useState('12:00');
  const [isSlideOutMenuVisible, setIsSlideOutMenuVisible] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isNotificationPanelVisible, setIsNotificationPanelVisible] = useState(false);
  const { unreadCount } = useNotificationContext();
  const { signout } = useAuth();

  // Update time every minute
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Determine if sidebar should be shown based on active tab
  const shouldShowSidebar = () => {
    return showSidebar && isTablet && ['Menu', 'Promotions'].includes(activeTab);
  };

  const handleMenuPress = () => {
    if (isTablet) {
      setIsSlideOutMenuVisible(true);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  const handleTabPress = (tab: string) => {
    navigation.navigate(tab as never);
    setActiveTab(tab);
    // Reset sidebar item when changing tabs
    if (tab === 'Menu') {
      setActiveSidebarItem('Items');
    } else if (tab === 'Promotions') {
      setActiveSidebarItem('Promo Items');
    }
  };

  const handleSidebarItemPress = (item: string) => {
    setActiveSidebarItem(item);
  };

  const handleSlideOutItemPress = (item: string) => {
    navigation.navigate(item as never);
    setActiveTab(item);
    setIsSlideOutMenuVisible(false);
    if(item === 'Logout') {
      signout();
    }
  };

  const handleNotificationPress = () => {
    setIsNotificationPanelVisible(true);
  };

  const handleProfilePress = () => {
    navigation.navigate('FoodTruck' as never);
    setActiveTab('FoodTruck');
    console.log('Profile pressed');
  };

  const handleCloseSlideOutMenu = () => {
    setIsSlideOutMenuVisible(false);
  };

  return (
    <View style={styles.container}>
      <TopBar
        currentTime={currentTime}
        activeTab={activeTab}
        onTabPress={handleTabPress}
        onMenuPress={handleMenuPress}
        onNotificationPress={handleNotificationPress}
        onProfilePress={handleProfilePress}
        notificationCount={unreadCount}
      />
      
      <View style={styles.contentContainer}>
        {shouldShowSidebar() && (
          <Sidebar
            activeTab={activeTab}
            activeItem={activeSidebarItem}
            onItemPress={handleSidebarItemPress}
            isCollapsed={isSidebarCollapsed}
          />
        )}
        
        <View style={[
          styles.mainContent,
          shouldShowSidebar() && { marginLeft: isSidebarCollapsed ? 60 : 5 }
        ]}>
          {children}
        </View>
      </View>

      <SlideOutMenu
        isVisible={isSlideOutMenuVisible}
        onClose={handleCloseSlideOutMenu}
        onItemPress={handleSlideOutItemPress}
        activeItem={activeTab}
      />
      {/* {!isTablet && (
      )} */}

      <NotificationPanel
        isVisible={isNotificationPanelVisible}
        onClose={() => setIsNotificationPanelVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(240, 240, 240, 1)'
  },
  mainContent: {
    flex: 1,
  },
});

export default MainLayout;
