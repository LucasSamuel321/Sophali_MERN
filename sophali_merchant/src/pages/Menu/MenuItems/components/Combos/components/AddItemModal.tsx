import useDrinks from '@/src/hooks/useDrinks';
import useMainItems from '@/src/hooks/useMainItems';
import useSides from '@/src/hooks/useSides';
import { ComboFormData } from '@/src/types/menu';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { styles } from './AddModal.style';


interface AddItemModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (itemData: ComboFormData) => void;
}

const initialValue: ComboFormData = {
  name: '',
  description: '',
  basePrice: 0,
  imageUrl: '',
  star: 4.5,
  calories: 500,
  prepareTime: 10,
  mainItem: null,
  mainItemQuantity: 1,
  side: null,
  sideQuantity: 1,
  drink: null,
  drinkQuantity: 1,
  promotions: [],
  isActive: false
};

const AddItemModal: React.FC<AddItemModalProps> = ({
  visible,
  onClose,
  onSave,
}) => {
  const [itemData, setItemData] = useState<ComboFormData>(initialValue);
  const [promotionsEnabled, setPromotionsEnabled] = useState(true);
  const [selectedMainItem, setSelectedMainItem] = useState<any | null>(null);
  const [selectedSide, setSelectedSide] = useState<any | null>(null);
  const [selectedDrink, setSelectedDrink] = useState<any | null>(null);
  const [mainItemQuantity, setMainItemQuantity] = useState(1);
  const [sideQuantity, setSideQuantity] = useState(1);
  const [drinkQuantity, setDrinkQuantity] = useState(1);
  const [showMainItemsDropdown, setShowMainItemsDropdown] = useState(false);
  const [showSidesDropdown, setShowSidesDropdown] = useState(false);
  const [showDrinksDropdown, setShowDrinksDropdown] = useState(false);
  const [isSaveLoading, setIsSaveLoading] = useState(false);
  
  const { mainItems } = useMainItems();
  const { sides } = useSides();
  const { drinks } = useDrinks();

  const handleSelectMainItem = (mainItem: any) => {
    setSelectedMainItem(mainItem);
    setShowMainItemsDropdown(false);
  };

  const handleRemoveMainItem = () => {
    setSelectedMainItem(null);
  };

  const handleSelectSide = (side: any) => {
    setSelectedSide(side);
    setShowSidesDropdown(false);
  };

  const handleRemoveSide = () => {
    setSelectedSide(null);
  };

  const handleSelectDrink = (drink: any) => {
    setSelectedDrink(drink);
    setShowDrinksDropdown(false);
  };

  const handleRemoveDrink = () => {
    setSelectedDrink(null);
  };

  const handleImageUpload = async () => {
    try {
      // Request permissions
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Permission to access camera roll is required!');
        return;
      }

      // Launch image picker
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

  const initialize = () => {
    setItemData(initialValue);
    setIsSaveLoading(false);
    setSelectedMainItem(null);
    setSelectedSide(null);
    setSelectedDrink(null);
    setMainItemQuantity(1);
    setSideQuantity(1);
    setDrinkQuantity(1);
  };

  const handleSave = async () => {
    setIsSaveLoading(true);
    if (!itemData.name || !itemData.description || itemData.basePrice <= 0) {
      Alert.alert('Error', 'Please fill in all required fields (name, description, and price)');
      setIsSaveLoading(false);
      return;
    }

    const finalData: ComboFormData = {
      ...itemData,
      star: itemData.star || 4.5,
      calories: itemData.calories || 500,
      prepareTime: itemData.prepareTime || 10,
      mainItem: selectedMainItem?.id || null,
      mainItemQuantity: selectedMainItem ? mainItemQuantity : 0,
      side: selectedSide?.id || null,
      sideQuantity: selectedSide ? sideQuantity : 0,
      drink: selectedDrink?.id || null,
      drinkQuantity: selectedDrink ? drinkQuantity : 0,
      promotions: promotionsEnabled ? itemData.promotions : [],
      isActive: itemData.isActive || false
    };

    await onSave(finalData);
    initialize();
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
          <Text style={styles.headerTitle}>New Combo</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#374151" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Basic Item Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Basic Item Details</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Item Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Item Name"
                value={itemData.name}
                onChangeText={(text) => setItemData({ ...itemData, name: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Item Description</Text>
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
              <TouchableOpacity style={styles.uploadButton} onPress={handleImageUpload}>
                {
                  itemData.imageUrl ? (
                    <>
                    <Image source={{ uri: itemData.imageUrl }} style={styles.imagePreview} />
                    <TouchableOpacity onPress={() => setItemData({...itemData, imageUrl: ''})}>
                      <Ionicons name="trash" size={24} color="#374151" />
                    </TouchableOpacity>
                    </>
                  ) : (
                    <>
                    <Ionicons name="image" size={40} color="#6b7280" />
                    <Text style={styles.uploadButtonText}>Drag and drop or choose file to upload</Text>
                    </>
                  )
                }
              </TouchableOpacity>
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
                <Text style={styles.label}>Calories</Text>
                <TextInput
                  style={styles.input}
                  placeholder="500"
                  value={itemData.calories?.toString() || '500'}
                  onChangeText={(text) => {
                    const calories = parseInt(text) || 0;
                    setItemData({ ...itemData, calories: calories });
                  }}
                  keyboardType="numeric"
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

          {/* Combo Components Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Combo Components</Text>
            <Text style={styles.sectionDescription}>
              Select main items, sides, and drinks to include in this combo
            </Text>
            
            {/* Main Items Selection */}
            <View style={styles.componentSection}>
              <Text style={styles.componentSectionTitle}>Main Item</Text>
              <View style={styles.variationsTable}>
                {selectedMainItem ? (
                  <View style={styles.tableRow}>
                    <Text style={styles.cellText}>{selectedMainItem.name}</Text>
                    <View style={styles.quantityControls}>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => setMainItemQuantity(Math.max(1, mainItemQuantity - 1))}
                      >
                        <Ionicons name="remove" size={16} color="#6b7280" />
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{mainItemQuantity}</Text>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => setMainItemQuantity(mainItemQuantity + 1)}
                      >
                        <Ionicons name="add" size={16} color="#6b7280" />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.cellText}>${(selectedMainItem.basePrice * mainItemQuantity)?.toFixed(2) || '0.00'}</Text>
                    <View style={styles.actionButtons}>
                      <TouchableOpacity 
                        style={styles.deleteButton}
                        onPress={handleRemoveMainItem}
                      >
                        <Ionicons name="trash" size={16} color="#ef4444" />
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity 
                    style={styles.addVariationButton}
                    onPress={() => setShowMainItemsDropdown(!showMainItemsDropdown)}
                  >
                    <Text style={styles.addVariationText}>Select Main Item</Text>
                    <Ionicons 
                      name={showMainItemsDropdown ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#6b7280" 
                    />
                  </TouchableOpacity>
                )}

                {showMainItemsDropdown && (
                  <View style={styles.variantDropdown}>
                    {mainItems.items.map((mainItem: any) => (
                      <TouchableOpacity
                        key={mainItem.id}
                        style={styles.variantOption}
                        onPress={() => handleSelectMainItem(mainItem)}
                      >
                        <Text style={styles.variantOptionText}>{mainItem.name}</Text>
                        <Text style={styles.variantOptionSubtext}>${mainItem.basePrice?.toFixed(2) || '0.00'}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Sides Selection */}
            <View style={styles.componentSection}>
              <Text style={styles.componentSectionTitle}>Side</Text>
              <View style={styles.variationsTable}>
                {selectedSide ? (
                  <View style={styles.tableRow}>
                    <Text style={styles.cellText}>{selectedSide.name}</Text>
                    <View style={styles.quantityControls}>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => setSideQuantity(Math.max(1, sideQuantity - 1))}
                      >
                        <Ionicons name="remove" size={16} color="#6b7280" />
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{sideQuantity}</Text>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => setSideQuantity(sideQuantity + 1)}
                      >
                        <Ionicons name="add" size={16} color="#6b7280" />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.cellText}>${(selectedSide.basePrice * sideQuantity)?.toFixed(2) || '0.00'}</Text>
                    <View style={styles.actionButtons}>
                      <TouchableOpacity 
                        style={styles.deleteButton}
                        onPress={handleRemoveSide}
                      >
                        <Ionicons name="trash" size={16} color="#ef4444" />
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity 
                    style={styles.addVariationButton}
                    onPress={() => setShowSidesDropdown(!showSidesDropdown)}
                  >
                    <Text style={styles.addVariationText}>Select Side</Text>
                    <Ionicons 
                      name={showSidesDropdown ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#6b7280" 
                    />
                  </TouchableOpacity>
                )}

                {showSidesDropdown && (
                  <View style={styles.variantDropdown}>
                    {sides.items.map((side: any) => (
                      <TouchableOpacity
                        key={side.id}
                        style={styles.variantOption}
                        onPress={() => handleSelectSide(side)}
                      >
                        <Text style={styles.variantOptionText}>{side.name}</Text>
                        <Text style={styles.variantOptionSubtext}>${side.basePrice?.toFixed(2) || '0.00'}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Drinks Selection */}
            <View style={styles.componentSection}>
              <Text style={styles.componentSectionTitle}>Drink</Text>
              <View style={styles.variationsTable}>
                {selectedDrink ? (
                  <View style={styles.tableRow}>
                    <Text style={styles.cellText}>{selectedDrink.name}</Text>
                    <View style={styles.quantityControls}>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => setDrinkQuantity(Math.max(1, drinkQuantity - 1))}
                      >
                        <Ionicons name="remove" size={16} color="#6b7280" />
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{drinkQuantity}</Text>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => setDrinkQuantity(drinkQuantity + 1)}
                      >
                        <Ionicons name="add" size={16} color="#6b7280" />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.cellText}>${(selectedDrink.basePrice * drinkQuantity)?.toFixed(2) || '0.00'}</Text>
                    <View style={styles.actionButtons}>
                      <TouchableOpacity 
                        style={styles.deleteButton}
                        onPress={handleRemoveDrink}
                      >
                        <Ionicons name="trash" size={16} color="#ef4444" />
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity 
                    style={styles.addVariationButton}
                    onPress={() => setShowDrinksDropdown(!showDrinksDropdown)}
                  >
                    <Text style={styles.addVariationText}>Select Drink</Text>
                    <Ionicons 
                      name={showDrinksDropdown ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#6b7280" 
                    />
                  </TouchableOpacity>
                )}

                {showDrinksDropdown && (
                  <View style={styles.variantDropdown}>
                    {drinks.items.map((drink: any) => (
                      <TouchableOpacity
                        key={drink.id}
                        style={styles.variantOption}
                        onPress={() => handleSelectDrink(drink)}
                      >
                        <Text style={styles.variantOptionText}>{drink.name}</Text>
                        <Text style={styles.variantOptionSubtext}>${drink.basePrice?.toFixed(2) || '0.00'}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Right Sidebar - Preview and Actions */}
        <View style={styles.sidebar}>
          <ScrollView style={styles.sidebarContent}>
            <Text style={styles.previewText}>
              Preview the item below before saving to ensure all details are filled in.
            </Text>
            
            <TouchableOpacity style={styles.saveTemplateButton}>
              <Ionicons name="document-text" size={20} color="#374151" />
              <Text style={styles.saveTemplateText}>Save as Template</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.saveItemButton} onPress={handleSave} disabled={isSaveLoading}>
              <Ionicons name="checkmark" size={20} color="#ffffff" />
              <Text style={styles.saveItemText}>{isSaveLoading ? "Saving..." : "Save Item"}</Text>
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
                <Text style={styles.previewDetail}>🔥 {itemData.calories || 600} cal</Text>
              </View>
              
              {/* Components Preview */}
              {(selectedMainItem || selectedSide || selectedDrink) && (
                <View style={styles.componentsPreview}>
                  <Text style={styles.componentsPreviewTitle}>Includes:</Text>
                  {selectedMainItem && (
                    <View>
                      <Text style={styles.componentsPreviewText}>
                        🍽️ Main Item
                      </Text>
                      <Text style={styles.componentsPreviewDetail}>
                        • {selectedMainItem.name} x{mainItemQuantity}
                      </Text>
                    </View>
                  )}
                  {selectedSide && (
                    <View>
                      <Text style={styles.componentsPreviewText}>
                        🍟 Side
                      </Text>
                      <Text style={styles.componentsPreviewDetail}>
                        • {selectedSide.name} x{sideQuantity}
                      </Text>
                    </View>
                  )}
                  {selectedDrink && (
                    <View>
                      <Text style={styles.componentsPreviewText}>
                        🥤 Drink
                      </Text>
                      <Text style={styles.componentsPreviewDetail}>
                        • {selectedDrink.name} x{drinkQuantity}
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};



export default AddItemModal;
