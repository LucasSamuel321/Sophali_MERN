import React from 'react';
import { StyleSheet, View } from 'react-native';
import MainLayout from '../../components/Navigation/MainLayout';
import { useNavigation } from '../../context/NavigationContext';
import MenuItems from './MenuItems';
import MenuVariants from './MenuVariants';
import MenuExtras from './MenuExtras';
import MenuAddons from './MenuAddons';


const Menu: React.FC = () => {
  const { activeSidebarItem } = useNavigation();


  const renderContent = () => {
    switch (activeSidebarItem) {
      case 'Items':
        return <MenuItems />;
      case 'Addons':
        return <MenuAddons />;
      case 'Extras':
          return <MenuExtras />;
      case 'Variants':
            return <MenuVariants />;
      default:
        return <MenuItems />;
    }
  };

  return (
    <MainLayout>
      <View style={styles.container}>
        {renderContent()}
        {/* <Text style={{ flex: 1 }}>Hello World</Text> */}
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
});

export default Menu;
