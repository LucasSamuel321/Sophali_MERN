import useCombos from '@/src/hooks/useCombos';
import useDrinks from '@/src/hooks/useDrinks';
import useMainItems from '@/src/hooks/useMainItems';
import useSides from '@/src/hooks/useSides';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Combos from './components/Combos';
import Drinks from './components/Drinks';
import MainItems from './components/MainItems';
import Sides from './components/Sides';
import { styles } from './index.style';

import { Combo, Drink, MainItem, MenuCategory, Side } from '@/src/types/menu';

const MenuItems: React.FC = () => {
  const [categories, setCategories] = useState<MenuCategory[]>([]);

  const [unpublishedChanges, setUnpublishedChanges] = useState(4);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const { mainItems } = useMainItems();
  const { sides } = useSides();
  const { drinks } = useDrinks();
  const { combos } = useCombos();

  const toggleCategory = (categoryId: string) => {
    
  };


  const handleBackToCategories = () => {
    setSelectedCategory(null);
  };

  const handleAddItem = (item: MainItem | Side | Drink | Combo) => {
    setCategories(prev => 
      prev.map(cat => 
        cat.id === selectedCategory 
          ? { ...cat, items: [...cat.items, item] }
          : cat
      )
    );
  };

  const handleEditItem = (item: MainItem | Side | Drink | Combo) => {
    // For now, we'll just show an alert. In a real app, you'd open an edit modal
    Alert.alert('Edit Item', `Edit functionality for ${item.name} would be implemented here.`);
  };

  const handleDeleteItem = (itemId: string) => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            setCategories(prev => 
              prev.map(cat => 
                cat.id === selectedCategory 
                  ? { ...cat, items: cat.items.filter(item => item.id !== itemId) }
                  : cat
              )
            );
          }
        }
      ]
    );
  };

  const renderIcon = (type: string, value: string) => {
    let iconName = 'help-outline';
    switch (type) {
      case 'percentage':
        iconName = 'pricetag-outline';
        break;
      case 'person':
        iconName = 'person-outline';
        break;
      case 'link':
        iconName = 'link-outline';
        break;
    }
    return (
      <View key={`${type}-${value}`} style={styles.iconContainer}>
        <Ionicons name={iconName as any} size={16} color="#6b7280" />
        <Text style={styles.iconText}>{value}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Menu Items</Text>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={20} color="#111827" />
          <Text style={styles.addButtonText}>Add Category</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Main Content */}
        <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={true}>
            <MainItems />
            <Drinks />
            <Sides />
            <Combos />
          <View style={{ marginBottom: 50 }} />
        </ScrollView>

        {/* Right Sidebar */}
        <ScrollView style={styles.sidebar} showsVerticalScrollIndicator={true}>
          {/* Unpublished Changes */}
          <View style={styles.sidebarSection}>
            <View style={styles.sidebarHeader}>
              <Text style={styles.sidebarTitle}>{unpublishedChanges} Unpublished Changes</Text>
              <TouchableOpacity>
                <Ionicons name="chevron-down" size={16} color="#6b7280" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.publishButton}>
              <Ionicons name="checkmark" size={20} color="#fff" />
              <Text style={styles.publishButtonText}>Publish Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.showAllText}>Show All</Text>
            </TouchableOpacity>
          </View>

          {/* Upload Menu */}
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarTitle}>Upload Menu</Text>
            <Text style={styles.uploadDescription}>
              Upload an image, csv, xls or pdf of your menu and we will import it into the system.
            </Text>
            
            <View style={styles.uploadArea}>
              <Ionicons name="cloud-upload" size={32} color="#9ca3af" />
              <Text style={styles.uploadText}>
                Drag and drop or <Text style={styles.uploadLink}>choose file to upload</Text>
              </Text>
            </View>
            
            <TouchableOpacity style={styles.uploadButton}>
              <Ionicons name="arrow-up" size={20} color="#fff" />
              <Text style={styles.uploadButtonText}>Upload</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};



export default MenuItems;
