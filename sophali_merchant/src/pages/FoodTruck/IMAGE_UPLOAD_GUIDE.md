# Image Upload Implementation Guide

## Current Status
The food truck registration and edit forms now have a placeholder for image upload functionality. Currently, users can:
- Enter image URLs manually
- See a preview of the selected image
- Remove custom images to use the default
- Get a placeholder message about installing expo-image-picker

## To Enable Full Image Upload Functionality

### 1. Install expo-image-picker
```bash
npm install expo-image-picker
```

### 2. Update the handleImageUpload function
Replace the current placeholder function in both `FoodTruckRegisterModal.tsx` and `FoodTruckEditModal.tsx`:

```typescript
import * as ImagePicker from "expo-image-picker";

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
      setFormData(prev => ({
        ...prev,
        logoImageUrl: imageUri,
      }));
    }
  } catch (error) {
    console.error('Error picking image:', error);
    Alert.alert('Error', 'Failed to pick image. Please try again.');
  }
};
```

### 3. Add Camera Option (Optional)
You can also add a camera option by creating a separate function:

```typescript
const handleCameraCapture = async () => {
  try {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('Permission Required', 'Permission to access camera is required!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets[0]) {
      const imageUri = result.assets[0].uri;
      setFormData(prev => ({
        ...prev,
        logoImageUrl: imageUri,
      }));
    }
  } catch (error) {
    console.error('Error capturing image:', error);
    Alert.alert('Error', 'Failed to capture image. Please try again.');
  }
};
```

### 4. Update UI to Include Camera Option
Add a camera button next to the upload button:

```typescript
<View style={styles.imageInputContainer}>
  <TextInput
    style={[styles.input, styles.imageUrlInput]}
    value={formData.logoImageUrl}
    onChangeText={(value) => handleInputChange('logoImageUrl', value)}
    placeholder="Enter logo image URL"
    placeholderTextColor="#999"
  />
  <TouchableOpacity style={styles.uploadButton} onPress={handleImageUpload}>
    <Text style={styles.uploadButtonText}>Gallery</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.cameraButton} onPress={handleCameraCapture}>
    <Text style={styles.cameraButtonText}>Camera</Text>
  </TouchableOpacity>
</View>
```

### 5. Add Image Upload to Server (Optional)
If you want to upload images to your server instead of just storing local URIs:

```typescript
const uploadImageToServer = async (imageUri: string) => {
  try {
    const formData = new FormData();
    formData.append('image', {
      uri: imageUri,
      type: 'image/jpeg',
      name: 'logo.jpg',
    } as any);

    const response = await axios.post(`${config.serverUrl}/upload/image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data.imageUrl;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};
```

## Current Features
- ✅ URL input for image URLs
- ✅ Image preview
- ✅ Remove image functionality
- ✅ Default image fallback
- ✅ Placeholder for upload functionality
- ✅ Responsive UI design

## Next Steps
1. Install expo-image-picker
2. Uncomment the import statement
3. Replace the placeholder handleImageUpload function
4. Test the functionality
5. Optionally add camera capture
6. Optionally implement server upload

## Permissions Required
For iOS, add to `app.json`:
```json
{
  "expo": {
    "plugins": [
      [
        "expo-image-picker",
        {
          "photosPermission": "The app accesses your photos to let you share them with your friends.",
          "cameraPermission": "The app accesses your camera to let you take photos."
        }
      ]
    ]
  }
}
```

For Android, the permissions are automatically added by expo-image-picker.
