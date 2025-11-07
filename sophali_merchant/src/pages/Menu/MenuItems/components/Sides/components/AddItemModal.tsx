import useAddons from '@/src/hooks/useAddons';
import useVariants from '@/src/hooks/useVariants';
import { SideFormData, Variation } from '@/src/types/menu';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
  Alert,
  Image,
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
  onSave: (itemData: SideFormData) => void;
}

const initialValue: SideFormData = {
  name: '',
  description: '',
  basePrice: "0",
  imageUrl: '',
  star: 4.5,
  calories: 400,
  prepareTime: 10,
  variants: [],
  promotions: [],
  isActive: false
};

const AddItemModal: React.FC<AddItemModalProps> = ({
  visible,
  onClose,
  onSave,
}) => {
  const [itemData, setItemData] = useState<SideFormData>(initialValue);

  const [promotionsEnabled, setPromotionsEnabled] = useState(true);
  const [variationsEnabled, setVariationsEnabled] = useState(true);
  const [addonsEnabled, setAddonsEnabled] = useState(true);
  const [selectedVariations, setSelectedVariations] = useState<Variation[]>([]);
  const [showVariantDropdown, setShowVariantDropdown] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState<any[]>([]);
  const [showAddonDropdown, setShowAddonDropdown] = useState(false);
  const [isSaveLoading, setIsSaveLoading] = useState(false);
  const { variants } = useVariants();
  const { addons } = useAddons();

  const handleAddVariation = (variation: Variation) => {
    setSelectedVariations(prev => [...prev, variation]);
    setShowVariantDropdown(false);
  };

  const handleRemoveVariationElement = (variationId: string, elementName: string) => {
    const target = selectedVariations.find(v => v.id === variationId);
    if (target && target.elements.length === 1) {
      setSelectedVariations(prev => prev.filter(v => v.id !== variationId));
      return;
    }
    setSelectedVariations(prev => prev.map(v => 
      v.id === variationId 
        ? { ...v, elements: v.elements.filter(e => e.name !== elementName) }
        : v
    ));
  };

  const handleImageUpload = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Permission to access camera roll is required!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        const imageUri = result.assets[0].uri;
        setItemData(prev => ({
          ...prev,
          imageUrl: imageUri,
        }));
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const handleAddAddon = (addon: any) => {
    setSelectedAddons(prev => [...prev, addon]);
    setShowAddonDropdown(false);
  };

  const handleRemoveAddon = (addonId: string) => {
    setSelectedAddons(prev => prev.filter(a => a.id !== addonId));
  };

  const handleSave = async () => {
    setIsSaveLoading(true);
    if (!itemData.name || !itemData.description || parseFloat(itemData.basePrice)  <= 0 || !itemData.imageUrl) {
      Alert.alert('Error', 'Please fill in all required fields (name, description, price, image)');
      setIsSaveLoading(false);
      return;
    }

    const finalData: SideFormData = {
      ...itemData,
      star: itemData.star || 4.5,
      calories: itemData.calories || 400,
      prepareTime: itemData.prepareTime || 10,
      variants: variationsEnabled ? selectedVariations : [],
      promotions: promotionsEnabled ? itemData.promotions : [],
      addOns: addonsEnabled ? selectedAddons : [],
      isActive: itemData.isActive || false
    };

    await onSave(finalData);
    // reset state
    setItemData(initialValue);
    setSelectedVariations([]);
    setIsSaveLoading(false);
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
          <Text style={styles.headerTitle}>New Side</Text>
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
              <Text style={styles.label}>Image</Text>
              <TouchableOpacity style={styles.uploadArea} onPress={handleImageUpload}>
                {itemData.imageUrl ? (
                  <>
                    <Image source={{ uri: itemData.imageUrl }} style={styles.imagePreview} />
                    <TouchableOpacity onPress={() => setItemData({ ...itemData, imageUrl: '' })}>
                      <Ionicons name="trash" size={24} color="#374151" />
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <Ionicons name="image" size={40} color="#6b7280" />
                    <Text style={styles.uploadText}>Drag and drop or choose file to upload</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>Base Price *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="0.00"
                  value={itemData.basePrice.toString()}
                  onChangeText={(text) => setItemData({ ...itemData, basePrice: text })}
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
                  value={itemData.prepareTime?.toString()}
                  onChangeText={(text) => setItemData({ ...itemData, prepareTime: parseInt(text) || 0 })}
                  keyboardType="numeric"
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                <Text style={styles.label}>Calories</Text>
                <TextInput
                  style={styles.input}
                  placeholder="400"
                  value={itemData.calories ? `${itemData.calories}` : '400'}
                  onChangeText={(text) => {
                    const min = parseInt(text) || 400;
                    setItemData({ ...itemData, calories: min });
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

          {/* Promotions Section */}
          {/* <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Promotions</Text>
              <Switch
                value={promotionsEnabled}
                onValueChange={setPromotionsEnabled}
                trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                thumbColor={promotionsEnabled ? "#ffffff" : "#ffffff"}
              />
            </View>
          </View> */}

          {/* Image Section removed - handled above */}

          {/* Variations Section */}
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
              <>
                <Text style={styles.sectionDescription}>
                  Different options for this item (size, flavor, etc.)
                </Text>

                <View style={styles.variationsTable}>
                  <View style={styles.tableHeader}>
                    <Text style={styles.tableHeaderText}>NAME</Text>
                    <Text style={styles.tableHeaderText}>DISPLAY</Text>
                    <Text style={styles.tableHeaderText}>EXTRA_ PRICE</Text>
                    <View style={styles.tableHeaderText}></View>
                  </View>

                  {selectedVariations.map((variation) => 
                    variation.elements.map((element, elementIndex) => (
                      <View key={`${variation.id}-${elementIndex}`} style={styles.tableRow}>
                        <View style={styles.nameCell}>
                          <Text style={styles.nameText}>{variation.name}</Text>
                        </View>
                        <Text style={styles.cellText}>{element.name}</Text>
                        <TextInput
                          style={styles.priceInput}
                          value={`$${element.extra_price?.toFixed(2) || '0.00'}`}
                          onChangeText={(text) => {
                            const price = parseFloat(text.replace('$', '')) || 0;
                            const updatedVariations = selectedVariations.map(v => 
                              v.id === variation.id 
                                ? {
                                    ...v,
                                    elements: v.elements.map((el, index) => 
                                      index === elementIndex ? { ...el, extra_price: price } : el
                                    )
                                  }
                                : v
                            );
                            setSelectedVariations(updatedVariations);
                          }}
                          keyboardType="numeric"
                        />
                        <View style={styles.actionButtons}>
                          <TouchableOpacity 
                            style={styles.deleteButton}
                            onPress={() => handleRemoveVariationElement(variation?.id, element?.name)}
                          >
                            <Ionicons name="trash" size={16} color="#ef4444" />
                          </TouchableOpacity>
                          <TouchableOpacity style={styles.selectButton}>
                            <Ionicons name="checkmark-circle" size={20} color="#3b82f6" />
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))
                  )}

                  <TouchableOpacity 
                    style={styles.addVariationButton}
                    onPress={() => setShowVariantDropdown(!showVariantDropdown)}
                  >
                    <Text style={styles.addVariationText}>Select One</Text>
                    <Ionicons 
                      name={showVariantDropdown ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#6b7280" 
                    />
                  </TouchableOpacity>

                  {showVariantDropdown && (
                    <View style={styles.variantDropdown}>
                      {variants.map((variant: any) => (
                        <TouchableOpacity
                          key={variant.id}
                          style={styles.variantOption}
                          onPress={() => handleAddVariation({
                            id: variant.id,
                            name: variant.title,
                            description: variant.subtitle,
                            elements: variant.items.map((item: any) => ({
                              name: item.name,
                              extra_price: item.extraPrice
                            }))
                          })}
                        >
                          <Text style={styles.variantOptionText}>{variant.title}</Text>
                          <Text style={styles.variantOptionSubtext}>{variant.subtitle}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </>
            )}
          </View>

          {/* Addons Section */}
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
              <>
                <Text style={styles.sectionDescription}>
                  Additional items that can be added to this side
                </Text>

                <View style={styles.variationsTable}>
                  <View style={styles.tableHeader}>
                    <Text style={styles.tableHeaderText}>NAME</Text>
                    <Text style={styles.tableHeaderText}>DISPLAY</Text>
                    <Text style={styles.tableHeaderText}>EXTRA_ PRICE</Text>
                    <View style={styles.tableHeaderText}></View>
                  </View>

                  {selectedAddons.map((addon) => (
                    <View key={addon.id} style={styles.tableRow}>
                      <View style={styles.nameCell}>
                        <Text style={styles.nameText}>{addon.name}</Text>
                      </View>
                      <Text style={styles.cellText}>{addon.name}</Text>
                      <TextInput
                        style={styles.priceInput}
                        value={`$${addon.extraPrice?.toFixed(2) || '0.00'}`}
                        onChangeText={(text) => {
                          const price = parseFloat(text.replace('$', '')) || 0;
                          const updated = selectedAddons.map(a => a.id === addon.id ? { ...a, extraPrice: price } : a);
                          setSelectedAddons(updated);
                        }}
                        keyboardType="numeric"
                      />
                      <View style={styles.actionButtons}>
                        <TouchableOpacity 
                          style={styles.deleteButton}
                          onPress={() => handleRemoveAddon(addon.id)}
                        >
                          <Ionicons name="trash" size={16} color="#ef4444" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.selectButton}>
                          <Ionicons name="checkmark-circle" size={20} color="#3b82f6" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}

                  <TouchableOpacity 
                    style={styles.addVariationButton}
                    onPress={() => setShowAddonDropdown(!showAddonDropdown)}
                  >
                    <Text style={styles.addVariationText}>Select One</Text>
                    <Ionicons 
                      name={showAddonDropdown ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#6b7280" 
                    />
                  </TouchableOpacity>

                  {showAddonDropdown && (
                    <View style={styles.variantDropdown}>
                      {addons.map((addon: any) => (
                        <TouchableOpacity
                          key={addon.id}
                          style={styles.variantOption}
                          onPress={() => handleAddAddon(addon)}
                        >
                          <Text style={styles.variantOptionText}>{addon.name}</Text>
                          <Text style={styles.variantOptionSubtext}>${addon.extraPrice?.toFixed(2) || '0.00'}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </>
            )}
          </View>
          <View style={{marginBottom: 100}} />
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
            
            <TouchableOpacity style={styles.saveItemButton} onPress={handleSave} disabled={isSaveLoading}>
              <Ionicons name="checkmark" size={20} color="#ffffff" />
              <Text style={styles.saveItemText}>{isSaveLoading ? 'Saving...' : 'Save Item'}</Text>
            </TouchableOpacity>

            {/* Preview Section */}
            <View style={styles.previewSection}>
              <Text style={styles.previewTitle}>Preview</Text>
              <View style={styles.previewImage}>
                {itemData.imageUrl ? (
                  <Text style={styles.sectionDescription}>Image</Text>
                ) : (
                  <Ionicons name="image" size={48} color="#9ca3af" />
                )}
              </View>
              <Text style={styles.previewItemName}>{itemData.name || 'Item Name'}</Text>
              <Text style={styles.previewPrice}>${parseFloat(itemData.basePrice)?.toFixed(2) || '0.00'}</Text>
              <Text style={styles.previewDescription}>{itemData.description || 'Item description'}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.sectionDescription}>⭐ {itemData.star || 4.5}</Text>
                <Text style={styles.sectionDescription}>⏱️ {itemData.prepareTime || 10} mins</Text>
                <Text style={styles.sectionDescription}>🔥 {itemData.calories ? `${itemData.calories}` : '400'} cal</Text>
              </View>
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
  dropdown: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  dropdownText: {
    fontSize: 14,
    color: '#6b7280',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  uploadArea: {
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
  uploadText: {
    marginTop: 10,
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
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
  // Variations Table Styles
  variationsTable: {
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    backgroundColor: '#ffffff',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  tableHeaderText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textTransform: 'uppercase',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  nameCell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameText: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  cellText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
  },
  priceInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
    borderBottomWidth: 1,
    borderBottomColor: '#d1d5db',
    paddingVertical: 4,
  },
  actionButtons: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  deleteButton: {
    padding: 4,
  },
  selectButton: {
    padding: 4,
  },
  addVariationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  addVariationText: {
    fontSize: 14,
    color: '#6b7280',
  },
  variantDropdown: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderTopWidth: 0,
    borderRadius: 0,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    maxHeight: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  variantOption: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  variantOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  variantOptionSubtext: {
    fontSize: 12,
    color: '#6b7280',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
  },
  imagePreview: {
    width: 150,
    height: 150,
    borderRadius: 8,
    marginTop: 10,
    backgroundColor: '#f3f4f6',
  },
});

export default AddItemModal;
