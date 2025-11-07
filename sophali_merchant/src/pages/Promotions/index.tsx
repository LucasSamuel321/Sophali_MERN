import React from 'react';
import { StyleSheet, View } from 'react-native';
import MainLayout from '../../components/Navigation/MainLayout';
import { useNavigation } from '../../context/NavigationContext';
import PromoAds from './PromoAds';
import PromoItems from './PromoItems';
import PromoSpecials from './PromoSpecials';

const Promotions: React.FC = () => {
  const { activeSidebarItem } = useNavigation();

  const renderContent = () => {
    switch (activeSidebarItem) {
      case 'Promo Items':
        return <PromoItems />;
      case 'Specials':
        return <PromoSpecials />;
      case 'Ads':
        return <PromoAds />;
      default:
        return <PromoItems />;
    }
  };

  return (
    <MainLayout>
      <View style={styles.container}>
        {renderContent()}
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});

export default Promotions;
