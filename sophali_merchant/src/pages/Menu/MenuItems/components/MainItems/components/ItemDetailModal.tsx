import { MainItem } from '@/src/types/menu';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

interface ItemDetailModalProps {
  visible: boolean;
  onClose: () => void;
  onEdit: (item: MainItem) => void;
  onDelete: (item: MainItem) => void;
  item: MainItem | null;
}

const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  visible,
  onClose,
  onEdit,
  onDelete,
  item
}) => {
  if (!item) return null;

  const renderItemDetails = (item: MainItem) => {
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Item Details</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Name:</Text>
          <Text style={styles.infoValue}>{item.name}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Category ID:</Text>
          <Text style={styles.infoValue}>{item.categoryId}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Price:</Text>
          <Text style={styles.infoValue}>${item.basePrice.toFixed(2)}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Star Rating:</Text>
          <Text style={styles.infoValue}>⭐ {item.star}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Preparation Time:</Text>
          <Text style={styles.infoValue}>{item.prepareTime} minutes</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Calories:</Text>
          <Text style={styles.infoValue}>{item.calories[0]}-{item.calories[1]} cal</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Status:</Text>
          <Text style={[styles.infoValue, { color: item.isActive ? '#10b981' : '#ef4444' }]}>
            {item.isActive ? 'Active' : 'Inactive'}
          </Text>
        </View>
      </View>
    );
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
          <Text style={styles.headerTitle}>Item Details</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#374151" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Item Image */}
          <View style={styles.imageSection}>
            {item.imageUrl ? (
              <Image style={styles.itemImage} source={{ uri: item.imageUrl }} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="image" size={48} color="#9ca3af" />
                <Text style={styles.imagePlaceholderText}>No Image</Text>
              </View>
            )}
          </View>

          {/* Item Details */}
          {renderItemDetails(item)}

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>

          {/* Essential Inclusions */}
          {/* {item.essentialInclusions.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Essential Inclusions</Text>
              {item.essentialInclusions.map((inclusion, index) => (
                <View key={index} style={styles.addonItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                  <Text style={styles.addonText}>{inclusion.name}</Text>
                </View>
              ))}
            </View>
          )} */}

          {/* Variants */}
          {item.variants.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Variants</Text>
              {item.variants.map((variant, index) => (
                <View key={index} style={styles.variantContainer}>
                  <View style={styles.variantHeader}>
                    <Text style={styles.variantName}>{variant.name}</Text>
                    <Text style={styles.variantDescription}>{variant.description}</Text>
                  </View>
                  {variant.elements.length > 0 && (
                    <View style={styles.elementsContainer}>
                      {variant.elements.map((element, elementIndex) => (
                        <View key={elementIndex} style={styles.elementItem}>
                          <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                          <Text style={styles.elementText}>
                            {element.name} {element.extra_price > 0 && `(+$${element.extra_price.toFixed(2)})`}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Addons */}
          {item.addOns.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Addons</Text>
              {item.addOns.map((addon, index) => (
                <View key={index} style={styles.addonItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                  <Text style={styles.addonText}>{addon.name} (+${addon.extraPrice.toFixed(2)})</Text>
                </View>
              ))}
            </View>
          )}

          {/* Promotions */}
          {item.promotions.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Promotions</Text>
              {item.promotions.map((promotion, index) => (
                <View key={index} style={styles.addonItem}>
                  <Ionicons name="pricetag" size={16} color="#f59e0b" />
                  <Text style={styles.addonText}>{promotion.name}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => onEdit(item)}
          >
            <Ionicons name="pencil" size={20} color="#ffffff" />
            <Text style={styles.editButtonText}>Edit Item</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.deleteButton}
            onPress={() => onDelete(item)}
          >
            <Ionicons name="trash" size={20} color="#ffffff" />
            <Text style={styles.deleteButtonText}>Delete Item</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    height: 60,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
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
    padding: 20,
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  itemImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
  },
  imagePlaceholder: {
    width: 200,
    height: 150,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
  },
  imagePlaceholderText: {
    marginTop: 8,
    fontSize: 14,
    color: '#6b7280',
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  infoValue: {
    fontSize: 14,
    color: '#6b7280',
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  iconsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  iconText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#6b7280',
  },
  addonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  addonText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#374151',
  },
  actions: {
    flexDirection: 'row',
    padding: 20,
    gap: 10,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#3b82f6',
    borderRadius: 6,
  },
  editButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#ef4444',
    borderRadius: 6,
  },
  deleteButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  variantContainer: {
    marginBottom: 15,
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#10b981',
  },
  variantHeader: {
    marginBottom: 8,
  },
  variantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  variantDescription: {
    fontSize: 12,
    color: '#6b7280',
  },
  elementsContainer: {
    paddingLeft: 8,
  },
  elementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  elementText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#374151',
  },
});

export default ItemDetailModal;

