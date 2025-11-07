import { GlobalContext } from '@/src/context';
import useAddons from '@/src/hooks/useAddons';
import { Ionicons } from '@expo/vector-icons';
import React, { useContext, useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import AddonAddModal from './components/AddonAddModal';
import AddonEditModal from './components/AddonEditModal';
import { styles } from './index.style';

import { AddOn } from '@/src/types/menu';

interface Addon extends AddOn {
  foodTruckId: string;
}

const MenuAddons: React.FC = () => {
  const { 
    addons,     
    getAddons,
    addAddon,
    updateAddon,
    deleteAddon,
    toggleAddonStatus
  } = useAddons();
  
  const { state }: any = useContext(GlobalContext);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedAddon, setSelectedAddon] = useState<Addon | null>(null);

  useEffect(() => {
    // Load addons when component mounts
    const loadAddons = async () => {
      if (state.foodTruck?.id) {
        await getAddons(state.foodTruck.id);
      }
    };
    loadAddons();
  }, [state.foodTruck?.id]);

  const handleAddAddon = (name: string, extraPrice: number) => {
    addAddon(name, extraPrice);
  };

  const handleUpdateAddon = (id: string, name: string, extraPrice: number) => {
    updateAddon(id, name, extraPrice);
  };

  const handleDeleteAddon = (addon: Addon) => {
    Alert.alert(
      'Delete Addon',
      `Are you sure you want to delete "${addon.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteAddon(addon.id)
        }
      ]
    );
  };

  const handleToggleStatus = (addon: Addon) => {
    toggleAddonStatus(addon.id);
  };

  const handleOpenEditModal = (addon: Addon) => {
    setSelectedAddon(addon);
    setShowEditModal(true);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Addons</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Ionicons name="add-circle-outline" size={20} color="#111827" />
          <Text style={styles.addButtonText}>Add Addon</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Main Content */}
        <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={true}>
          {addons.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="pizza-outline" size={48} color="#9ca3af" />
              <Text style={styles.emptyStateText}>No addons yet</Text>
              <Text style={styles.emptyStateSubtext}>
                Add your first addon to get started
              </Text>
            </View>
          ) : (
            addons.map((addon: Addon) => (
              <View key={addon.id} style={styles.addonItem}>
                <View style={styles.addonInfo}>
                  <View style={styles.addonHeader}>
                    <Text style={[
                      styles.addonName,
                      !addon.isActive && styles.inactiveAddonName
                    ]}>
                      {addon.name}
                    </Text>
                    <View style={[
                      styles.statusBadge,
                      addon.isActive ? styles.activeBadge : styles.inactiveBadge
                    ]}>
                      <Text style={[
                        styles.statusText,
                        addon.isActive ? styles.activeStatusText : styles.inactiveStatusText
                      ]}>
                        {addon.isActive ? 'Active' : 'Inactive'}
                      </Text>
                    </View>
                  </View>
                  {addon.extraPrice > 0 && (
                    <Text style={styles.addonPrice}>+ {addon.extraPrice.toFixed(2)} $</Text>
                  )}
                </View>
                
                <View style={styles.addonActions}>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => handleToggleStatus(addon)}
                  >
                    <Ionicons 
                      name={addon.isActive ? "eye-off" : "eye"} 
                      size={20} 
                      color={addon.isActive ? "#6b7280" : "#10b981"} 
                    />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => handleOpenEditModal(addon)}
                  >
                    <Ionicons name="pencil" size={20} color="#3b82f6" />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => handleDeleteAddon(addon)}
                  >
                    <Ionicons name="trash" size={20} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </View>

      {/* Modals */}
      <AddonAddModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddAddon}
      />

      <AddonEditModal
        visible={showEditModal}
        onClose={() => setShowEditModal(false)}
        onUpdate={handleUpdateAddon}
        addon={selectedAddon}
      />
    </View>
  );
};

export default MenuAddons;
