import {
  ComboFormData,
  DrinkFormData,
  MainItemFormData,
  SideFormData
} from '@/src/types/menu';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

interface AddItemModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (itemData: MainItemFormData | SideFormData | DrinkFormData | ComboFormData) => void;
  itemType: 'mainItem' | 'side' | 'drink' | 'combo';
}

const AddItemModal: React.FC<AddItemModalProps> = ({
  visible,
  onClose,
  onSave,
  itemType
}) => {
  const [itemData, setItemData] = useState<MainItemFormData | SideFormData | DrinkFormData | ComboFormData>({
    name: '',
    description: '',
    basePrice: 0,
    imageUrl: '',
    star: 4.5,
    calories: [400, 600],
    prepareTime: 10,
    isActive: false,
    ...(itemType === 'mainItem' && {
      categoryId: '',
      essentialInclusions: [],
      addOns: [],
      variants: [],
      promotions: []
    }),
    ...(itemType === 'side' && {
      variants: [],
      promotions: []
    }),
    ...(itemType === 'drink' && {
      variants: [],
      promotions: []
    }),
    ...(itemType === 'combo' && {
      mainItems: [],
      sides: [],
      drinks: [],
      promotions: []
    })
  });

  const [promotionsEnabled, setPromotionsEnabled] = useState(true);
  const [variationsEnabled, setVariationsEnabled] = useState(true);
  const [addonsEnabled, setAddonsEnabled] = useState(true);
  const [essentialInclusionsEnabled, setEssentialInclusionsEnabled] = useState(true);

  const getModalTitle = () => {
    switch (itemType) {
      case 'mainItem': return 'New Main Item';
      case 'side': return 'New Side';
      case 'drink': return 'New Drink';
      case 'combo': return 'New Combo';
      default: return 'New Item';
    }
  };

  const handleSave = () => {
    if (!itemData.name || !itemData.description || itemData.basePrice <= 0) {
      Alert.alert('Error', 'Please fill in all required fields (name, description, and price)');
      return;
    }

    const finalData = {
      ...itemData,
      star: itemData.star || 4.5,
      calories: itemData.calories || [400, 600],
      prepareTime: itemData.prepareTime || 10,
      isActive: itemData.isActive || false,
      ...(itemType === 'mainItem' && {
        essentialInclusions: essentialInclusionsEnabled ? (itemData as MainItemFormData).essentialInclusions : [],
        addOns: addonsEnabled ? (itemData as MainItemFormData).addOns : [],
        variants: variationsEnabled ? (itemData as MainItemFormData).variants : [],
        promotions: promotionsEnabled ? (itemData as MainItemFormData).promotions : []
      }),
      ...(itemType === 'side' && {
        variants: variationsEnabled ? (itemData as SideFormData).variants : [],
        promotions: promotionsEnabled ? (itemData as SideFormData).promotions : []
      }),
      ...(itemType === 'drink' && {
        variants: variationsEnabled ? (itemData as DrinkFormData).variants : [],
        promotions: promotionsEnabled ? (itemData as DrinkFormData).promotions : []
      }),
      ...(itemType === 'combo' && {
        mainItems: (itemData as ComboFormData).mainItems || [],
        sides: (itemData as ComboFormData).sides || [],
        drinks: (itemData as ComboFormData).drinks || [],
        promotions: promotionsEnabled ? (itemData as ComboFormData).promotions : []
      })
    };

    onSave(finalData);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{getModalTitle()}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#374151" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Basic Item Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Basic Item Details</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Item Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Item Name"
                value={itemData.name}
                onChangeText={(text) => setItemData({ ...itemData, name: text })}
              />
            </View>

            {itemType === 'mainItem' && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Category ID</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Category ID"
                  value={(itemData as MainItemFormData).categoryId}
                  onChangeText={(text) => setItemData({ ...itemData, categoryId: text })}
                />
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Item Description *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Item Description"
                multiline
                numberOfLines={3}
                value={itemData.description}
                onChangeText={(text) => setItemData({ ...itemData, description: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Image URL</Text>
              <TextInput
                style={styles.input}
                placeholder="Image URL"
                value={itemData.imageUrl}
                onChangeText={(text) => setItemData({ ...itemData, imageUrl: text })}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>Base Price *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="0.00"
                  value={itemData.basePrice.toString()}
                  onChangeText={(text) => setItemData({ ...itemData, basePrice: parseFloat(text) || 0 })}
                  keyboardType="numeric"
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                <Text style={styles.label}>Star Rating</Text>
                <TextInput
                  style={styles.input}
                  placeholder="4.5"
                  value={itemData.star?.toString() || '4.5'}
                  onChangeText={(text) => setItemData({ ...itemData, star: parseFloat(text) || 4.5 })}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>Preparation Time (mins)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="10"
                  value={itemData.prepareTime?.toString() || '10'}
                  onChangeText={(text) => setItemData({ ...itemData, prepareTime: parseInt(text) || 10 })}
                  keyboardType="numeric"
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                <Text style={styles.label}>Calories Range</Text>
                <TextInput
                  style={styles.input}
                  placeholder="400-600"
                  value={itemData.calories ? `${itemData.calories[0]}-${itemData.calories[1]}` : '400-600'}
                  onChangeText={(text) => {
                    const [min, max] = text.split('-').map(n => parseInt(n) || 400);
                    setItemData({ ...itemData, calories: [min, max] });
                  }}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.switchRow}>
                <Text style={styles.label}>Active</Text>
                <Switch
                  value={itemData.isActive}
                  onValueChange={(value) => setItemData({ ...itemData, isActive: value })}
                  trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                  thumbColor={itemData.isActive ? "#ffffff" : "#ffffff"}
                />
              </View>
            </View>
          </View>

          {/* Essential Inclusions Section - Only for Main Items */}
          {itemType === 'mainItem' && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Essential Inclusions</Text>
                <Switch
                  value={essentialInclusionsEnabled}
                  onValueChange={setEssentialInclusionsEnabled}
                  trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                  thumbColor={essentialInclusionsEnabled ? "#ffffff" : "#ffffff"}
                />
              </View>
              {essentialInclusionsEnabled && (
                <Text style={styles.sectionDescription}>
                  Items that come included with this main item
                </Text>
              )}
            </View>
          )}

          {/* Promotions Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Promotions</Text>
              <Switch
                value={promotionsEnabled}
                onValueChange={setPromotionsEnabled}
                trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                thumbColor={promotionsEnabled ? "#ffffff" : "#ffffff"}
              />
            </View>
            {promotionsEnabled && (
              <Text style={styles.sectionDescription}>
                Special offers and discounts for this item
              </Text>
            )}
          </View>

          {/* Variations Section - For Main Items, Sides, and Drinks */}
          {(itemType === 'mainItem' || itemType === 'side' || itemType === 'drink') && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Variations</Text>
                <Switch
                  value={variationsEnabled}
                  onValueChange={setVariationsEnabled}
                  trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                  thumbColor={variationsEnabled ? "#ffffff" : "#ffffff"}
                />
              </View>
              {variationsEnabled && (
                <Text style={styles.sectionDescription}>
                  Different options for this item (size, flavor, etc.)
                </Text>
              )}
            </View>
          )}

          {/* Addons Section - Only for Main Items */}
          {itemType === 'mainItem' && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Addons</Text>
                <Switch
                  value={addonsEnabled}
                  onValueChange={setAddonsEnabled}
                  trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                  thumbColor={addonsEnabled ? "#ffffff" : "#ffffff"}
                />
              </View>
              {addonsEnabled && (
                <Text style={styles.sectionDescription}>
                  Additional items that can be added to this main item
                </Text>
              )}
            </View>
          )}

          {/* Combo Components Section - Only for Combos */}
          {itemType === 'combo' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Combo Components</Text>
              <Text style={styles.sectionDescription}>
                Select main items, sides, and drinks to include in this combo
              </Text>
              <View style={styles.comboComponents}>
                <View style={styles.componentGroup}>
                  <Text style={styles.componentLabel}>Main Items</Text>
                  <Text style={styles.componentCount}>
                    {(itemData as ComboFormData).mainItems?.length || 0} selected
                  </Text>
                </View>
                <View style={styles.componentGroup}>
                  <Text style={styles.componentLabel}>Sides</Text>
                  <Text style={styles.componentCount}>
                    {(itemData as ComboFormData).sides?.length || 0} selected
                  </Text>
                </View>
                <View style={styles.componentGroup}>
                  <Text style={styles.componentLabel}>Drinks</Text>
                  <Text style={styles.componentCount}>
                    {(itemData as ComboFormData).drinks?.length || 0} selected
                  </Text>
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Right Sidebar - Preview and Actions */}
        <View style={styles.sidebar}>
          <View style={styles.sidebarContent}>
            <Text style={styles.previewText}>
              Preview the item below before saving to ensure all details are filled in.
            </Text>
            
            <TouchableOpacity style={styles.saveTemplateButton}>
              <Ionicons name="document-text" size={20} color="#374151" />
              <Text style={styles.saveTemplateText}>Save as Template</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.saveItemButton} onPress={handleSave}>
              <Ionicons name="checkmark" size={20} color="#ffffff" />
              <Text style={styles.saveItemText}>Save Item</Text>
            </TouchableOpacity>

            {/* Preview Section */}
            <View style={styles.previewSection}>
              <Text style={styles.previewTitle}>Preview</Text>
              <View style={styles.previewImage}>
                {itemData.imageUrl ? (
                  <Text style={styles.previewImageText}>Image</Text>
                ) : (
                  <Ionicons name="image" size={48} color="#9ca3af" />
                )}
              </View>
              <Text style={styles.previewItemName}>{itemData.name || 'Item Name'}</Text>
              <Text style={styles.previewPrice}>${itemData.basePrice?.toFixed(2) || '0.00'}</Text>
              <Text style={styles.previewDescription}>{itemData.description || 'Item description'}</Text>
              <View style={styles.previewDetails}>
                <Text style={styles.previewDetail}>⭐ {itemData.star || 4.5}</Text>
                <Text style={styles.previewDetail}>⏱️ {itemData.prepareTime || 10} mins</Text>
                <Text style={styles.previewDetail}>🔥 {itemData.calories ? `${itemData.calories[0]}-${itemData.calories[1]}` : '400-600'} cal</Text>
              </View>
              {itemType === 'combo' && (
                <View style={styles.previewComboDetails}>
                  <Text style={styles.previewDetail}>
                    📦 {(itemData as ComboFormData).mainItems?.length || 0} main, {(itemData as ComboFormData).sides?.length || 0} sides, {(itemData as ComboFormData).drinks?.length || 0} drinks
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    flexDirection: 'row',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    zIndex: 1000,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  closeButton: {
    padding: 5,
  },
  content: {
    flex: 1,
    marginTop: 60,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 15,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#ffffff',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  comboComponents: {
    marginTop: 10,
  },
  componentGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  componentLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  componentCount: {
    fontSize: 14,
    color: '#6b7280',
  },
  sidebar: {
    width: 320,
    backgroundColor: '#ffffff',
    borderLeftWidth: 1,
    borderLeftColor: '#e5e7eb',
    padding: 20,
    marginTop: 60,
  },
  sidebarContent: {
    flex: 1,
  },
  previewText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 20,
    lineHeight: 20,
  },
  saveTemplateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    marginBottom: 10,
    backgroundColor: '#ffffff',
  },
  saveTemplateText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  saveItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#3b82f6',
    borderRadius: 6,
    marginBottom: 30,
  },
  saveItemText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  previewSection: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 20,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 15,
  },
  previewImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  previewImageText: {
    fontSize: 14,
    color: '#6b7280',
  },
  previewItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 5,
  },
  previewPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: '#059669',
    marginBottom: 10,
  },
  previewDescription: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 15,
    lineHeight: 16,
  },
  previewDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  previewDetail: {
    fontSize: 12,
    color: '#6b7280',
  },
  previewComboDetails: {
    marginTop: 10,
  },
});

export default AddItemModal;
