import { GlobalContext } from '@/src/context';
import { EssentialInclusion } from '@/src/types/menu';
import { Ionicons } from '@expo/vector-icons';
import React, { useContext, useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './index.style';

interface ExtrasState {
  items: EssentialInclusion[];
  isExpanded: boolean;
}

const MenuExtras: React.FC = () => {
  const { state }: any = useContext(GlobalContext);
  const [extras, setExtras] = useState<ExtrasState>({
    items: [],
    isExpanded: true
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<EssentialInclusion | null>(null);

  useEffect(() => {
    // Load essential inclusions when component mounts
    if (state.foodTruck?.id) {
      loadExtras();
    }
  }, [state.foodTruck?.id]);

  const loadExtras = async () => {
    try {
      // This would typically fetch from an API endpoint
      // For now, we'll use mock data
      const mockExtras: EssentialInclusion[] = [
        {
          id: '1',
          name: 'Rice',
          description: 'Steamed white rice'
        },
        {
          id: '2',
          name: 'Naan Bread',
          description: 'Fresh baked naan bread'
        },
        {
          id: '3',
          name: 'Raita',
          description: 'Yogurt-based condiment'
        }
      ];
      setExtras(prev => ({ ...prev, items: mockExtras }));
    } catch (error) {
      console.error('Error loading extras:', error);
    }
  };

  const handleAddExtra = async (itemData: any) => {
    try {
      const newExtra: EssentialInclusion = {
        id: Date.now().toString(),
        name: itemData.name,
        description: itemData.description || ''
      };
      setExtras(prev => ({
        ...prev,
        items: [...prev.items, newExtra]
      }));
      setShowAddModal(false);
    } catch (error) {
      console.error('Error adding extra:', error);
    }
  };

  const handleEditExtra = async (item: EssentialInclusion) => {
    try {
      // This would typically open an edit modal
      console.log('Edit item:', item);
      Alert.alert('Edit Extra', `Edit functionality for ${item.name} would be implemented here.`);
    } catch (error) {
      console.error('Error editing extra:', error);
    }
  };

  const handleDeleteExtra = async (item: EssentialInclusion) => {
    Alert.alert(
      'Delete Extra',
      `Are you sure you want to delete "${item.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              setExtras(prev => ({
                ...prev,
                items: prev.items.filter(extra => extra.id !== item.id)
              }));
            } catch (error) {
              console.error('Error deleting extra:', error);
            }
          }
        }
      ]
    );
  };

  const toggleExpanded = () => {
    setExtras(prev => ({ ...prev, isExpanded: !prev.isExpanded }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Essential Inclusions</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Ionicons name="add-circle-outline" size={20} color="#111827" />
          <Text style={styles.addButtonText}>Add Inclusion</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={true}>
          <View style={styles.category}>
            <View style={styles.categoryHeader}>
              <TouchableOpacity 
                style={styles.categoryTitleRow}
                onPress={toggleExpanded}
              >
                <Ionicons 
                  name={extras.isExpanded ? "chevron-down" : "chevron-forward"}
                  size={20} 
                  color="#374151" 
                />
                <Text style={styles.categoryTitle}>
                  Essential Inclusions ({extras.items.length})
                </Text>
              </TouchableOpacity>
              
              {extras.items.length > 0 && (
                <View style={styles.categoryActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="trash" size={20} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              )}
            </View>
            
            {extras.isExpanded && (
              <View style={styles.categoryContent}>
                {extras.items.length === 0 ? (
                  <View style={styles.emptyState}>
                    <Ionicons name="restaurant-outline" size={48} color="#9ca3af" />
                    <Text style={styles.emptyStateText}>No essential inclusions yet</Text>
                    <Text style={styles.emptyStateSubtext}>
                      Add items that come included with main dishes
                    </Text>
                  </View>
                ) : (
                  extras.items.map((item: EssentialInclusion) => (
                    <TouchableOpacity 
                      key={item.id}
                      onPress={() => {
                        setSelectedItem(item);
                        // This would open an edit modal
                      }}
                    >
                      <View style={styles.itemContainer}>
                        <View style={styles.itemInfo}>
                          <Text style={styles.itemName}>{item.name}</Text>
                          {item.description && (
                            <Text style={styles.itemDescription}>{item.description}</Text>
                          )}
                        </View>
                        <View style={styles.itemActions}>
                          <TouchableOpacity 
                            style={styles.actionButton}
                            onPress={() => handleEditExtra(item)}
                          >
                            <Ionicons name="pencil" size={20} color="#3b82f6" />
                          </TouchableOpacity>
                          <TouchableOpacity 
                            style={styles.actionButton}
                            onPress={() => handleDeleteExtra(item)}
                          >
                            <Ionicons name="trash" size={20} color="#ef4444" />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ))
                )}
              </View>
            )}
          </View>
        </ScrollView>

        {/* Right Sidebar */}
        <View style={styles.sidebar}>
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarTitle}>About Essential Inclusions</Text>
            <Text style={styles.sidebarDescription}>
              Essential inclusions are items that automatically come with main dishes. 
              These are typically sides like rice, bread, or condiments that customers 
              expect to receive with their meal.
            </Text>
          </View>
          
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarTitle}>Usage</Text>
            <Text style={styles.sidebarDescription}>
              When creating or editing main items, you can select which essential 
              inclusions should be included with that specific dish.
            </Text>
          </View>
        </View>
      </View>

      {/* Add Modal would be implemented here */}
      {/* For now, we'll use a simple alert */}
      {showAddModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add Essential Inclusion</Text>
            <Text style={styles.modalText}>
              Modal implementation would go here with form fields for name and description.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.modalButton}
                onPress={() => setShowAddModal(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={() => {
                  handleAddExtra({ name: 'New Inclusion', description: 'Description' });
                }}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default MenuExtras;
