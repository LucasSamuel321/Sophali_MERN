import useVariants from '@/src/hooks/useVariants';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import VariantElementAddModal from './components/VariantElementAddModal';
import VariantTypeAddModal from './components/VariantTypeAddModal';
import { styles } from './index.style';

import { Variation } from '@/src/types/menu';

interface AdditiveItem extends Variation {
  // Additional properties if needed
}

interface AdditiveSection {
  id: string;
  title: string;
  subtitle: string;
  items: AdditiveItem[];
  isExpanded: boolean;
}

const MenuVariants: React.FC = () => {
  const { 
    variants,     
    toggleSection,
    deleteItem, 
    deleteAllItems,
    addVariantType,
    addVariantElement,
    publishChanges
  } = useVariants();
  
  const [hasChanges, setHasChanges] = useState(false);
  const [showVariantTypeModal, setShowVariantTypeModal] = useState(false);
  const [showElementModal, setShowElementModal] = useState(false);
  const [selectedVariantType, setSelectedVariantType] = useState<any>(null);

  const handleAddVariantType = (title: string, subtitle: string) => {
    addVariantType(title, subtitle);
    setHasChanges(true);
  };

  const handleAddVariantElement = (name: string, extraPrice: number) => {
    if (selectedVariantType) {
      addVariantElement(selectedVariantType.id, name, extraPrice);
      setHasChanges(true);
    }
  };

  const handleOpenElementModal = (variantType: any) => {
    setSelectedVariantType(variantType);
    setShowElementModal(true);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Variants</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowVariantTypeModal(true)}
        >
          <Ionicons name="add-circle-outline" size={20} color="#111827" />
          <Text style={styles.addButtonText}>Add Variant</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Main Content */}
        <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={true}>
          {variants.map((variant: any) => (
            <View key={variant.id} style={styles.section}>
              <TouchableOpacity style={styles.sectionHeader}
                onPress={() => toggleSection(variant.id)}
              >
              <View>
                  <View style={styles.sectionTitleContainer}>
                      <Ionicons 
                        name={variant.isExpanded ? "chevron-down" : "chevron-forward"} 
                        size={20} 
                        color="#374151" 
                      />
                    <Text style={styles.sectionTitle}>
                      {variant.title}  ({variant.items.length})
                    </Text>
                  </View>
                  <Text style={styles.sectionSubtitle}>{variant.subtitle}</Text>
              </View>
                <View style={styles.sectionActions}>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => handleOpenElementModal(variant)}
                  >
                    <Ionicons name="add-circle-outline" size={20} color="#111827" /> 
                    <Text style={styles.addItemButtonText}>Add Item</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => deleteAllItems(variant.id)}
                  >
                    <Ionicons name="trash" size={20} color="#ef4444" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="pencil" size={20} color="#6b7280" />
                  </TouchableOpacity>

                </View>
              </TouchableOpacity>

              {variant.isExpanded && (
                <View style={styles.itemsContainer}>
                  {variant.items?.map((item: any) => (
                    <View key={item.name} style={styles.additiveItem}>
                      <View style={styles.itemReorder}>
                        <Ionicons name="ellipse" size={20} color="#9ca3af" />
                      </View>
                      
                          <View style={styles.itemInfo}>
                          <Text style={styles.itemName}>{item.name}</Text>
                          {item.extraPrice > 0 && (
                            <Text style={styles.itemPrice}>+ {item.extraPrice.toFixed(2)} $</Text>
                          )}
                        </View>
                      
                      <View style={styles.itemActions}>
                
                        <TouchableOpacity 
                          style={styles.actionButton}
                          onPress={() => deleteItem(variant.id, item.name)}
                        >
                          <Ionicons name="trash" size={20} color="#ef4444" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                          <Ionicons name="pencil" size={20} color="#6b7280" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        {/* Right Sidebar */}
        <View style={styles.sidebar}>
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarTitle}>
              {hasChanges ? 'Changes made' : 'No changes made'}
            </Text>
            <TouchableOpacity 
              style={[
                styles.publishButton,
                !hasChanges && styles.publishButtonDisabled
              ]}
              disabled={!hasChanges}
              onPress={() => {
                publishChanges();
                setHasChanges(false);
              }}
            >
              <Ionicons name="checkmark" size={20} color="#fff" />
              <Text style={styles.publishButtonText}>Publish Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Modals */}
      <VariantTypeAddModal
        visible={showVariantTypeModal}
        onClose={() => setShowVariantTypeModal(false)}
        onAdd={handleAddVariantType}
      />

      <VariantElementAddModal
        visible={showElementModal}
        onClose={() => setShowElementModal(false)}
        onAdd={handleAddVariantElement}
        variantTypeTitle={selectedVariantType?.title || ''}
      />
    </View>
  );
};



export default MenuVariants;
