import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { FONT_SIZES, SPACING } from '../../constants/ResponsiveConstants';

const PromoItems: React.FC = () => {
  const [couponData, setCouponData] = useState({
    name: 'S5 after Spin.',
    description: 'Max 2 per customer',
    discountValue: '5',
    discountType: '$',
    validForAllItems: false,
    image: "https://res.cloudinary.com/do99dohrh/image/upload/v1760739504/promo-banner_wocr3y.png",
  });

  const [rules, setRules] = useState([
    { name: 'SLUG', value: 'SLUG', enabled: true },
    { name: 'Valid To', value: '5 people selected', enabled: true },
    { name: 'Valid Days', value: '3 days selected', enabled: true },
    { name: 'Start Time', value: '5:00 PM', enabled: true },
    { name: 'End Time', value: '11:00 PM', enabled: true },
    { name: 'Placement', value: 'Restaurant Main', enabled: true },
    { name: 'Minimum $', value: '$10.00', enabled: true },
    { name: 'Dodge Max', value: '2', enabled: true },
    { name: 'Select One', value: '', enabled: false },
  ]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Left Panel - Form */}
        <View style={styles.formPanel}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>New Coupon Item</Text>
            <TouchableOpacity style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formContent} showsVerticalScrollIndicator={false}>
            {/* Basic Information */}
            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Item Name</Text>
              <TextInput
                style={styles.input}
                value={couponData.name}
                onChangeText={(text) => setCouponData(prev => ({ ...prev, name: text }))}
                placeholder="Item Name"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Item Description</Text>
              <TextInput
                style={styles.input}
                value={couponData.description}
                onChangeText={(text) => setCouponData(prev => ({ ...prev, description: text }))}
                placeholder="Item Description"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Use Template</Text>
              <View style={styles.dropdown}>
                <Text style={styles.dropdownText}>Select One</Text>
                <Ionicons name="chevron-down" size={16} color="#6b7280" />
              </View>
            </View>

            {/* Discount Details */}
            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Discount Value</Text>
              <TextInput
                style={styles.input}
                value={couponData.discountValue}
                onChangeText={(text) => setCouponData(prev => ({ ...prev, discountValue: text }))}
                placeholder="0"
                keyboardType="numeric"
              />
            </View>

            {/* <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Discount Type</Text>
              <View style={styles.discountTypeButtons}>
                <TouchableOpacity 
                  style={[
                    styles.discountTypeButton,
                    couponData.discountType === '%' && styles.discountTypeButtonActive
                  ]}
                  onPress={() => setCouponData(prev => ({ ...prev, discountType: '%' }))}
                >
                  <Text style={[
                    styles.discountTypeButtonText,
                    couponData.discountType === '%' && styles.discountTypeButtonTextActive
                  ]}>%</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[
                    styles.discountTypeButton,
                    couponData.discountType === '$' && styles.discountTypeButtonActive
                  ]}
                  onPress={() => setCouponData(prev => ({ ...prev, discountType: '$' }))}
                >
                  <Text style={[
                    styles.discountTypeButtonText,
                    couponData.discountType === '$' && styles.discountTypeButtonTextActive
                  ]}>$</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[
                    styles.discountTypeButton,
                    couponData.discountType === '241' && styles.discountTypeButtonActive
                  ]}
                  onPress={() => setCouponData(prev => ({ ...prev, discountType: '241' }))}
                >
                  <Text style={[
                    styles.discountTypeButtonText,
                    couponData.discountType === '241' && styles.discountTypeButtonTextActive
                  ]}>241</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[
                    styles.discountTypeButton,
                    couponData.discountType === 'FREE' && styles.discountTypeButtonActive
                  ]}
                  onPress={() => setCouponData(prev => ({ ...prev, discountType: 'FREE' }))}
                >
                  <Text style={[
                    styles.discountTypeButtonText,
                    couponData.discountType === 'FREE' && styles.discountTypeButtonTextActive
                  ]}>FREE</Text>
                </TouchableOpacity>
              </View>
            </View> */}

            {/* Menu Items */}
            <View style={styles.formSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Menu Items</Text>
                <TouchableOpacity 
                  style={styles.toggle}
                  onPress={() => setCouponData(prev => ({ ...prev, validForAllItems: !prev.validForAllItems }))}
                >
                  <View style={[
                    styles.toggleTrack,
                    couponData.validForAllItems && styles.toggleTrackActive
                  ]}>
                    <View style={[
                      styles.toggleThumb,
                      couponData.validForAllItems && styles.toggleThumbActive
                    ]} />
                  </View>
                </TouchableOpacity>
              </View>
              <Text style={styles.toggleLabel}>Valid for all items in cart</Text>
            </View>

            {/* Image Upload */}
            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Image</Text>
              <View style={styles.imageContainer}>
                <Image source={{uri: couponData.image}} style={styles.couponImage} />
                <View style={styles.imageActions}>
                  <TouchableOpacity style={styles.imageActionButton}>
                    <Ionicons name="trash" size={20} color="#ef4444" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.imageActionButton}>
                    <Ionicons name="checkmark-sharp" size={20} color="#10b981" />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.uploadArea}>
                <Ionicons name="cloud-upload" size={32} color="#9ca3af" />
                <Text style={styles.uploadText}>
                  Drag and drop or <Text style={styles.uploadLink}>choose file to upload</Text>
                </Text>
              </View>
            </View>

            {/* Rules */}
            <View style={styles.formSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Rules</Text>
                <TouchableOpacity style={styles.toggle}>
                  <View style={[styles.toggleTrack, styles.toggleTrackActive]}>
                    <View style={[styles.toggleThumb, styles.toggleThumbActive]} />
                  </View>
                </TouchableOpacity>
              </View>
              
              {/* {rules.map((rule, index) => (
                <View key={index} style={styles.ruleRow}>
                  <View style={styles.ruleInfo}>
                    <Text style={styles.ruleName}>{rule.name}</Text>
                    <View style={styles.ruleValue}>
                      <Text style={styles.ruleValueText}>{rule.value || 'Select One'}</Text>
                      <Ionicons name="chevron-down" size={16} color="#6b7280" />
                    </View>
                  </View>
                  <TouchableOpacity style={styles.ruleToggle}>
                    <Ionicons 
                      name={rule.enabled ? "checkmark-circle" : "ellipse-outline"} 
                      size={20} 
                      color={rule.enabled ? "#10b981" : "#9ca3af"} 
                    />
                  </TouchableOpacity>
                </View>
              ))} */}
            </View>
          </ScrollView>
        </View>
        <Text style={{ flex: 1 }}>Hello World</Text>
        {/* Right Panel - Preview */}
        {/* <View style={styles.previewPanel}>
          <View style={styles.previewHeader}>
            <Text style={styles.previewInstructions}>
              Preview the item below before saving to ensure all details are filled in.
            </Text>
            <View style={styles.previewActions}>
              <TouchableOpacity style={styles.saveTemplateButton}>
                <Text style={styles.saveTemplateButtonText}>Save as Template</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveItemButton}>
                <Ionicons name="checkmark" size={20} color="#fff" />
                <Text style={styles.saveItemButtonText}>Save Item</Text>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView style={styles.previewContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.previewTitle}>Preview</Text>
            
           
            <View style={styles.restaurantPreview}>
              <Image src={require('../../../assets/images/homeFood.png')} style={styles.restaurantImage} />
              <View style={styles.restaurantInfo}>
                <Text style={styles.restaurantName}>Curry On Wheels</Text>
                <Text style={styles.restaurantCuisine}>Authentic Indian Fine Dining</Text>
                <View style={styles.restaurantDetails}>
                  <Text style={styles.restaurantDetail}>📍 2.7km</Text>
                  <Text style={styles.restaurantDetail}>⭐ 4.1 (300+ Reviews)</Text>
                  <Text style={styles.restaurantDetail}>✅ Offers are available</Text>
                </View>
              </View>
            </View>

            <View style={styles.couponBanner}>
              <Image source={couponData.image} style={styles.bannerImage} />
            </View>

            <View style={styles.menuPreview}>
              <View style={styles.menuTabs}>
                <TouchableOpacity style={[styles.menuTab, styles.menuTabActive]}>
                  <Text style={[styles.menuTabText, styles.menuTabTextActive]}>Specials</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuTab}>
                  <Text style={styles.menuTabText}>Frequently Ordered</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuTab}>
                  <Text style={styles.menuTabText}>Rice</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuTab}>
                  <Text style={styles.menuTabText}>Chicken</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.menuItems}>
                <View style={styles.menuItem}>
                  <Image source={require('../../../assets/images/homeFood.png')} style={styles.menuItemImage} />
                  <View style={styles.menuItemInfo}>
                    <Text style={styles.menuItemName}>Chicken Biryani</Text>
                    <Text style={styles.menuItemDescription}>
                      Aromatic rice and chicken, layered with spices, onions, and tomatoes.
                    </Text>
                    <Text style={styles.menuItemPrice}>$12.75</Text>
                  </View>
                </View>

                <View style={styles.menuItem}>
                  <Image source={require('../../../assets/images/homeFood.png')} style={styles.menuItemImage} />
                  <View style={styles.menuItemInfo}>
                    <Text style={styles.menuItemName}>Butter Chicken</Text>
                    <Text style={styles.menuItemDescription}>
                      Tandoori chicken breast pieces cooked in tomato and cashew sauce.
                    </Text>
                    <Text style={styles.menuItemPrice}>$15.00</Text>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </View> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  formPanel: {
    flex: 1,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#e5e7eb',
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.LG,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  formTitle: {
    fontSize: FONT_SIZES.XL,
    fontWeight: '600',
    color: '#111827',
  },
  closeButton: {
    padding: SPACING.XS,
  },
  formContent: {
    flex: 1,
    padding: SPACING.LG,
  },
  formSection: {
    marginBottom: SPACING.XL,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.SM,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.MD,
    fontWeight: '600',
    color: '#111827',
    marginBottom: SPACING.SM,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: SPACING.MD,
    fontSize: FONT_SIZES.SM,
    color: '#111827',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: SPACING.MD,
  },
  dropdownText: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
  },
  discountTypeButtons: {
    flexDirection: 'row',
    gap: SPACING.SM,
  },
  discountTypeButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: SPACING.MD,
    alignItems: 'center',
  },
  discountTypeButtonActive: {
    backgroundColor: '#1e3a8a',
    borderColor: '#1e3a8a',
  },
  discountTypeButtonText: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '500',
    color: '#6b7280',
  },
  discountTypeButtonTextActive: {
    color: '#fff',
  },
  toggle: {
    marginLeft: SPACING.SM,
  },
  toggleTrack: {
    width: 44,
    height: 24,
    backgroundColor: '#d1d5db',
    borderRadius: 12,
    padding: 2,
  },
  toggleTrackActive: {
    backgroundColor: '#1e3a8a',
  },
  toggleThumb: {
    width: 20,
    height: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  toggleThumbActive: {
    transform: [{ translateX: 20 }],
  },
  toggleLabel: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
    marginTop: SPACING.XS,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: SPACING.MD,
  },
  couponImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  imageActions: {
    position: 'absolute',
    top: SPACING.SM,
    right: SPACING.SM,
    flexDirection: 'row',
    gap: SPACING.XS,
  },
  imageActionButton: {
    backgroundColor: '#fff',
    borderRadius: 4,
    padding: SPACING.XS,
  },
  uploadArea: {
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: SPACING.XL,
    alignItems: 'center',
  },
  uploadText: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: SPACING.SM,
  },
  uploadLink: {
    color: '#1e3a8a',
    textDecorationLine: 'underline',
  },
  ruleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.SM,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  ruleInfo: {
    flex: 1,
  },
  ruleName: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '500',
    color: '#111827',
    marginBottom: SPACING.XS,
  },
  ruleValue: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    padding: SPACING.SM,
  },
  ruleValueText: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
  },
  ruleToggle: {
    marginLeft: SPACING.MD,
  },
  previewPanel: {
    width: 400,
    backgroundColor: '#fff',
  },
  previewHeader: {
    padding: SPACING.LG,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  previewInstructions: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
    marginBottom: SPACING.MD,
    lineHeight: 20,
  },
  previewActions: {
    flexDirection: 'row',
    gap: SPACING.SM,
  },
  saveTemplateButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: SPACING.MD,
    alignItems: 'center',
  },
  saveTemplateButtonText: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '500',
    color: '#374151',
  },
  saveItemButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1e3a8a',
    borderRadius: 8,
    padding: SPACING.MD,
  },
  saveItemButtonText: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '500',
    color: '#fff',
    marginLeft: SPACING.XS,
  },
  previewContent: {
    flex: 1,
    padding: SPACING.LG,
  },
  previewTitle: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: '#111827',
    marginBottom: SPACING.LG,
  },
  restaurantPreview: {
    marginBottom: SPACING.LG,
  },
  restaurantImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: SPACING.MD,
  },
  restaurantInfo: {
    marginBottom: SPACING.MD,
  },
  restaurantName: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: '#111827',
    marginBottom: SPACING.XS,
  },
  restaurantCuisine: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
    marginBottom: SPACING.SM,
  },
  restaurantDetails: {
    gap: SPACING.XS,
  },
  restaurantDetail: {
    fontSize: FONT_SIZES.SM,
    color: '#374151',
  },
  couponBanner: {
    marginBottom: SPACING.LG,
  },
  bannerImage: {
    width: '100%',
    height: 80,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  menuPreview: {
    marginBottom: SPACING.LG,
  },
  menuTabs: {
    flexDirection: 'row',
    marginBottom: SPACING.MD,
  },
  menuTab: {
    flex: 1,
    paddingVertical: SPACING.SM,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  menuTabActive: {
    borderBottomColor: '#1e3a8a',
  },
  menuTabText: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
    fontWeight: '500',
  },
  menuTabTextActive: {
    color: '#1e3a8a',
  },
  menuItems: {
    gap: SPACING.MD,
  },
  menuItem: {
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: SPACING.MD,
  },
  menuItemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: SPACING.MD,
  },
  menuItemInfo: {
    flex: 1,
  },
  menuItemName: {
    fontSize: FONT_SIZES.MD,
    fontWeight: '600',
    color: '#111827',
    marginBottom: SPACING.XS,
  },
  menuItemDescription: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
    marginBottom: SPACING.XS,
    lineHeight: 16,
  },
  menuItemPrice: {
    fontSize: FONT_SIZES.MD,
    fontWeight: '600',
    color: '#059669',
  },
});

export default PromoItems;
