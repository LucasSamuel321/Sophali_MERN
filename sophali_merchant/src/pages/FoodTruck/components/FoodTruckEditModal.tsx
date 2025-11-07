import useFoodTruck from '@/src/hooks/useFoodTruck';
import React, { useEffect, useState } from 'react';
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
    View,
} from 'react-native';

interface FoodTruckEditModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  foodTruck: any;
}

const FoodTruckEditModal: React.FC<FoodTruckEditModalProps> = ({
  visible,
  onClose,
  onSuccess,
  foodTruck,
}) => {
  const { updateFoodTruck } = useFoodTruck();
  
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    description: '',
    logoImageUrl: '',
    maxPrice: '',
    minPrice: '',
    freeDelivery: false,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (foodTruck && visible) {
      setFormData({
        name: foodTruck.name || '',
        address: foodTruck.address || '',
        description: foodTruck.description || '',
        logoImageUrl: foodTruck.logoImageUrl || 'https://example.com/default_truck_image.png',
        maxPrice: foodTruck.maxPrice?.toString() || '',
        minPrice: foodTruck.minPrice?.toString() || '',
        freeDelivery: foodTruck.freeDelivery || false,
      });
    }
  }, [foodTruck, visible]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Food truck name is required');
      return false;
    }
    if (!formData.address.trim()) {
      Alert.alert('Error', 'Address is required');
      return false;
    }
    if (!formData.description.trim()) {
      Alert.alert('Error', 'Description is required');
      return false;
    }
    if (!formData.maxPrice || !formData.minPrice) {
      Alert.alert('Error', 'Price range is required');
      return false;
    }
    if (parseFloat(formData.maxPrice) <= parseFloat(formData.minPrice)) {
      Alert.alert('Error', 'Maximum price must be greater than minimum price');
      return false;
    }
    return true;
  };

  const handleImageUpload = () => {
    Alert.alert(
      'Image Upload',
      'Please install expo-image-picker to enable image upload from gallery/camera. For now, you can enter an image URL.',
      [
        { text: 'OK', style: 'default' }
      ]
    );
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const truckData = {
        id: foodTruck.id,
        ...formData,
        maxPrice: parseFloat(formData.maxPrice),
        minPrice: parseFloat(formData.minPrice),
      };

      await updateFoodTruck(truckData);
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error('Update failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.title}>Edit Food Truck</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Food Truck Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(value) => handleInputChange('name', value)}
                placeholder="Enter food truck name"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Address *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.address}
                onChangeText={(value) => handleInputChange('address', value)}
                placeholder="Enter full address"
                placeholderTextColor="#999"
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.description}
                onChangeText={(value) => handleInputChange('description', value)}
                placeholder="Describe your food truck and cuisine"
                placeholderTextColor="#999"
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Logo Image</Text>
              <View style={styles.imageInputContainer}>
                <TextInput
                  style={[styles.input, styles.imageUrlInput]}
                  value={formData.logoImageUrl}
                  onChangeText={(value) => handleInputChange('logoImageUrl', value)}
                  placeholder="Enter logo image URL"
                  placeholderTextColor="#999"
                />
                <TouchableOpacity style={styles.uploadButton} onPress={handleImageUpload}>
                  <Text style={styles.uploadButtonText}>Upload</Text>
                </TouchableOpacity>
              </View>
              {formData.logoImageUrl && formData.logoImageUrl !== 'https://example.com/default_truck_image.png' ? (
                <View style={styles.previewContainer}>
                  <Image source={{ uri: formData.logoImageUrl }} style={styles.logoPreview} />
                  <TouchableOpacity 
                    style={styles.removeButton}
                    onPress={() => handleInputChange('logoImageUrl', 'https://example.com/default_truck_image.png')}
                  >
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.placeholderContainer}>
                  <Text style={styles.placeholderText}>No custom image selected</Text>
                  <Text style={styles.placeholderSubtext}>Default logo will be used</Text>
                </View>
              )}
            </View>

            <View style={styles.priceContainer}>
              <View style={styles.priceInput}>
                <Text style={styles.label}>Minimum Price *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.minPrice}
                  onChangeText={(value) => handleInputChange('minPrice', value)}
                  placeholder="0.00"
                  placeholderTextColor="#999"
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.priceInput}>
                <Text style={styles.label}>Maximum Price *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.maxPrice}
                  onChangeText={(value) => handleInputChange('maxPrice', value)}
                  placeholder="0.00"
                  placeholderTextColor="#999"
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.switchContainer}>
              <Text style={styles.label}>Free Delivery</Text>
              <Switch
                value={formData.freeDelivery}
                onValueChange={(value) => handleInputChange('freeDelivery', value)}
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={formData.freeDelivery ? '#f5dd4b' : '#f4f3f4'}
              />
            </View>
          </ScrollView>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              disabled={loading}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.submitButton, loading && styles.disabledButton]}
              onPress={handleSubmit}
              disabled={loading}
            >
              <Text style={styles.submitButtonText}>
                {loading ? 'Updating...' : 'Update Food Truck'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 500,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: '#666',
  },
  formContainer: {
    // flex: 1,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  priceInput: {
    flex: 1,
    marginHorizontal: 5,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  submitButton: {
    backgroundColor: '#007AFF',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  uploadButton: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  uploadButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  imageInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageUrlInput: {
    flex: 1,
  },
  previewContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  logoPreview: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 10,
  },
  removeButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  placeholderContainer: {
    alignItems: 'center',
    marginTop: 10,
    padding: 20,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
  },
  placeholderText: {
    color: '#999',
    fontSize: 14,
    marginBottom: 5,
  },
  placeholderSubtext: {
    color: '#ccc',
    fontSize: 12,
  },
});

export default FoodTruckEditModal;
