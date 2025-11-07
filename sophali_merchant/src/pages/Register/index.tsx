import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';
import { toast } from '@/src/hooks/use-toast';
import useAuth from '@/src/hooks/useAuth';
import useFoodTruck from '@/src/hooks/useFoodTruck';
import authService from '@/src/service/auth.service';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, Switch, TextInput, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { styles } from './index.style';


export default function RegisterScreen() {
  const router = useRouter();
  
  const [isLoading, setIsLoading] = useState(false);
  // User Profile fields matching UserProfileData interface
  const [first_name, setFirst_name] = useState('');
  const [last_name, setLast_name] = useState('');
  const [screenName, setScreenName] = useState('');
  const [gender, setGender] = useState(0);
  const [email, setEmail] = useState('');
  const [phone_number, setPhone_number] = useState('');
  const [company_name, setCompany_name] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Address fields
  const [streetNumber, setStreetNumber] = useState('');
  const [streetDirection, setStreetDirection] = useState('');
  const [streetName, setStreetName] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState(0);
  
  // Banking fields
  const [bankAccountHolder, setBankAccountHolder] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankRoutingNumber, setBankRoutingNumber] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [bankAccountType, setBankAccountType] = useState('Checking');

  // Food truck fields
  const [truckName, setTruckName] = useState('');
  const [truckStreetNumber, setTruckStreetNumber] = useState('');
  const [truckStreetDirection, setTruckStreetDirection] = useState('');
  const [truckStreetName, setTruckStreetName] = useState('');
  const [truckCity, setTruckCity] = useState('');
  const [truckState, setTruckState] = useState('');
  const [truckZipCode, setTruckZipCode] = useState('');
  const [truckDescription, setTruckDescription] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [freeDelivery, setFreeDelivery] = useState(false);
  const [logoImageUrl, setLogoImageUrl] = useState<string>('');
  const [truckImageUrl, setTruckImageUrl] = useState<string>('');
  const [truckPhone, setTruckPhone] = useState<string>('');
  const [operationalHours, setOperationalHours] = useState<Array<{ day: string; open: boolean; start: string; end: string }>>([
    { day: 'Monday', open: false, start: '', end: '' },
    { day: 'Tuesday', open: false, start: '', end: '' },
    { day: 'Wednesday', open: false, start: '', end: '' },
    { day: 'Thursday', open: false, start: '', end: '' },
    { day: 'Friday', open: false, start: '', end: '' },
    { day: 'Saturday', open: false, start: '', end: '' },
    { day: 'Sunday', open: false, start: '', end: '' },
  ]);

  const updateHourField = (index: number, field: 'open' | 'start' | 'end', value: any) => {
    setOperationalHours(prev => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value } as any;
      return next;
    });
  }

  const { signup, } = useAuth();
  const { registerFoodTruck } = useFoodTruck();
  const navigation = useNavigation();

  const register = async () => {
    if(!first_name || !last_name || !email || !password || !streetNumber || !streetName || !city || !state || !zipCode || 
       !bankAccountHolder || !bankRoutingNumber || !bankAccountNumber) {
      toast({
        title: "Enter error!",
        description: "Please fill in all required fields!",
        type: "error",
      })
      return;
    }
    if(password !== confirmPassword) {
      toast({
        title: "Enter error!",
        description: "Password has to be same as confirm password.",
        type: "error",
      })
      return;
    }
    setIsLoading(true);
    // Construct user profile data matching UserProfileData interface
    const userProfileData = {
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      screenName: screenName.trim() || `${first_name} ${last_name}`,
      gender,
      email: email.trim(),
      phone_number: phone_number.trim(),
      company_name: company_name.trim(),
      password,
      streetNumber: streetNumber.trim(),
      streetDirection: streetDirection.trim(),
      streetName: streetName.trim(),
      city: city.trim(),
      state: state.trim(),
      zipCode: zipCode.trim(),
      country,
      bankName: bankName.trim() || 'Auto-detected',
      bankRoutingNumber: bankRoutingNumber.trim(),
      bankAccountNumber: bankAccountNumber.trim(),
      bankAccountHolder: bankAccountHolder.trim(),
      bankAccountType
    };
    // Basic validation for truck info
    if(!truckName || !truckPhone || !truckStreetNumber || !truckStreetName || !truckCity || !truckState || !truckZipCode || !truckDescription || !minPrice || !maxPrice) {
      toast({
        title: "Enter error!",
        description: "Please fill in all food truck fields!",
        type: "error",
      })
      setIsLoading(false);
      return;
    }

    const signupResult = await signup(userProfileData);
    Alert.alert("Register Food Truck Response: " + JSON.stringify(signupResult));

    if (signupResult?.success && signupResult.user?.id) {
      try {
        const composedTruckAddress = `${truckStreetNumber.trim()} ${truckStreetDirection.trim()} ${truckStreetName.trim()}, ${truckCity.trim()}, ${truckState.trim()} ${truckZipCode.trim()}, United States`.replace(/\s+/g, ' ').replace(/,\s+,/g, ', ');
        // Build FormData to support image upload
        const formData = new FormData();
        formData.append('name', truckName.trim());
        formData.append('address', composedTruckAddress.trim());
        formData.append('description', truckDescription.trim());
        formData.append('minPrice', minPrice.trim());
        formData.append('maxPrice', maxPrice.trim());
        formData.append('freeDelivery', String(freeDelivery));
        formData.append('owner', signupResult.user.id);
        formData.append('active', 'false');
        formData.append('phoneNumber', truckPhone.trim());

        if (logoImageUrl) {
          const fileName = logoImageUrl.split('/').pop() || 'logo.jpg';
          formData.append('image', { uri: logoImageUrl, type: 'image/jpeg', name: fileName } as any);
        }
        if (truckImageUrl) {
          const fileName2 = truckImageUrl.split('/').pop() || 'truck.jpg';
          formData.append('truckImage', { uri: truckImageUrl, type: 'image/jpeg', name: fileName2 } as any);
        }
        
        // Validate and append operational hours array per backend schema
        const hoursArray = operationalHours.map((d) => {
          if (!d.open) {
            return { day: d.day, closed: true } as any;
          }
          const openTime = Number(d.start);
          const closeTime = Number(d.end);
          if (Number.isNaN(openTime) || Number.isNaN(closeTime)) {
            throw new Error(`Invalid time for ${d.day}. Use numbers like 9 or 17.5`);
          }
          if (openTime < 0 || openTime > 24 || closeTime < 0 || closeTime > 24 || openTime >= closeTime) {
            throw new Error(`Invalid range for ${d.day}. Ensure 0-24 and start < end.`);
          }
          return { day: d.day, openTime, closeTime, closed: false };
        });
        formData.append('operationalHours', JSON.stringify(hoursArray));
        
        const response = await registerFoodTruck(formData);
        if(response.status === "success") {
          toast({
            title: 'Success!',
            description: 'Account and food truck created. Please sign in.',
            type: 'success',
          });
          navigation.navigate('Login' as never);
        } else {
          await deleteAccount(signupResult.user.id)
        }
      } catch (e) {
        await deleteAccount(signupResult.user.id)
        // Error toasts are handled inside registerFoodTruck
      }
    }

    setIsLoading(false);
  }

  const deleteAccount = async (id: string) => {
    await authService.deleteAccount({ id })
  }

  const pickImage = async (onPicked: (uri: string) => void) => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      toast({ title: 'Permission required', description: 'Allow photo library access to upload images.', type: 'error' });
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets && result.assets[0]?.uri) {
      onPicked(result.assets[0].uri);
    }
  }

  return (
    <ScrollView>
    <ThemedView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.titleContainer}>
            <ThemedText type="title" style={styles.title}>Create Account</ThemedText>
            <ThemedText style={styles.subtitle}>Sign up to get started</ThemedText>
        </View>
        <View style={styles.container}>
          {/* Card */}
          <View style={styles.card}>
            <ThemedText style={styles.sectionTitle}>Merchant Information</ThemedText>
            {/* First Name */}
            <ThemedText style={styles.label}>First Name *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="First Name"
              placeholderTextColor="#A0A0A0"
              value={first_name}
              onChangeText={setFirst_name}
              autoCapitalize="words"
            />

            {/* Last Name */}
            <ThemedText style={styles.label}>Last Name *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Last Name"
              placeholderTextColor="#A0A0A0"
              value={last_name}
              onChangeText={setLast_name}
              autoCapitalize="words"
            />

            {/* Screen Name */}
            <ThemedText style={styles.label}>Screen Name (Optional)</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Display Name"
              placeholderTextColor="#A0A0A0"
              value={screenName}
              onChangeText={setScreenName}
              autoCapitalize="words"
            />

            {/* Gender */}
            <ThemedText style={styles.label}>Gender</ThemedText>
            <View style={styles.radioGroup}>
              <TouchableOpacity 
                style={[styles.radioButton, gender === 0 && styles.radioButtonSelected]} 
                onPress={() => setGender(0)}
              >
                <ThemedText style={[styles.radioText, gender === 0 && styles.radioTextSelected]}>
                  Male
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.radioButton, gender === 1 && styles.radioButtonSelected]} 
                onPress={() => setGender(1)}
              >
                <ThemedText style={[styles.radioText, gender === 1 && styles.radioTextSelected]}>
                  Female
                </ThemedText>
              </TouchableOpacity>
       
            </View>

            {/* Email */}
            <ThemedText style={styles.label}>Email *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="email@domain.com"
              placeholderTextColor="#A0A0A0"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {/* Phone Number */}
            <ThemedText style={styles.label}>Phone Number</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="(555) 123-4567"
              placeholderTextColor="#A0A0A0"
              value={phone_number}
              onChangeText={setPhone_number}
              keyboardType="phone-pad"
            />

            {/* Company Name */}
            <ThemedText style={styles.label}>Company Name</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Company Name"
              placeholderTextColor="#A0A0A0"
              value={company_name}
              onChangeText={setCompany_name}
            />

            {/* Address Section */}
            <ThemedText style={styles.subSectionTitle}>Address Information</ThemedText>
            
            {/* Street Number */}
            <ThemedText style={styles.label}>Street Number *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., 3550"
              placeholderTextColor="#A0A0A0"
              value={streetNumber}
              onChangeText={setStreetNumber}
              keyboardType="numeric"
            />

            {/* Street Direction */}
            <ThemedText style={styles.label}>Street Direction</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., N (North)"
              placeholderTextColor="#A0A0A0"
              value={streetDirection}
              onChangeText={setStreetDirection}
              autoCapitalize="characters"
            />

            {/* Street Name */}
            <ThemedText style={styles.label}>Street Name *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., 35th Ave"
              placeholderTextColor="#A0A0A0"
              value={streetName}
              onChangeText={setStreetName}
              autoCapitalize="words"
            />

            {/* City */}
            <ThemedText style={styles.label}>City *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., Phoenix"
              placeholderTextColor="#A0A0A0"
              value={city}
              onChangeText={setCity}
              autoCapitalize="words"
            />

            {/* State */}
            <ThemedText style={styles.label}>State *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., Arizona (AZ)"
              placeholderTextColor="#A0A0A0"
              value={state}
              onChangeText={setState}
              autoCapitalize="words"
            />

            {/* ZIP Code */}
            <ThemedText style={styles.label}>ZIP Code *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., 85019"
              placeholderTextColor="#A0A0A0"
              value={zipCode}
              onChangeText={setZipCode}
              keyboardType="numeric"
            />

            {/* Country
            <ThemedText style={styles.label}>Country</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., United States"
              placeholderTextColor="#A0A0A0"
              value={country}
              onChangeText={setCountry}
              autoCapitalize="words"
            /> */}

            {/* Banking Section */}
            <ThemedText style={styles.subSectionTitle}>Banking Information</ThemedText>
            
            {/* Account Holder Name */}
            <ThemedText style={styles.label}>Account Holder Name *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Account Holder Name"
              placeholderTextColor="#A0A0A0"
              value={bankAccountHolder}
              onChangeText={setBankAccountHolder}
              autoCapitalize="words"
            />

            {/* Bank Name */}
            <ThemedText style={styles.label}>Bank Name (Optional)</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Bank Name (auto-detected from routing number)"
              placeholderTextColor="#A0A0A0"
              value={bankName}
              onChangeText={setBankName}
              autoCapitalize="words"
            />

            {/* Routing Number */}
            <ThemedText style={styles.label}>Routing Number *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="9 digits routing number"
              placeholderTextColor="#A0A0A0"
              value={bankRoutingNumber}
              onChangeText={setBankRoutingNumber}
              keyboardType="numeric"
              maxLength={9}
            />

            {/* Account Number */}
            <ThemedText style={styles.label}>Account Number *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Account Number"
              placeholderTextColor="#A0A0A0"
              value={bankAccountNumber}
              onChangeText={setBankAccountNumber}
              keyboardType="numeric"
              secureTextEntry
            />

            {/* Account Type */}
            <ThemedText style={styles.label}>Account Type</ThemedText>
            <View style={styles.radioGroup}>
              <TouchableOpacity 
                style={[styles.radioButton, bankAccountType === 'Checking' && styles.radioButtonSelected]} 
                onPress={() => setBankAccountType('Checking')}
              >
                <ThemedText style={[styles.radioText, bankAccountType === 'Checking' && styles.radioTextSelected]}>
                  Checking
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.radioButton, bankAccountType === 'Savings' && styles.radioButtonSelected]} 
                onPress={() => setBankAccountType('Savings')}
              >
                <ThemedText style={[styles.radioText, bankAccountType === 'Savings' && styles.radioTextSelected]}>
                  Savings
                </ThemedText>
              </TouchableOpacity>
            </View>
            <View style={{ height: 16, marginBottom: 20 }} />
            {/* Password */}
            <ThemedText style={styles.label}>Password *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="••••••••••••"
              placeholderTextColor="#A0A0A0"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            {/* Confirm Password */}
            <ThemedText style={styles.label}>Confirm Password *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="••••••••••••"
              placeholderTextColor="#A0A0A0"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />

            
          </View>
          <View style={styles.card}>
            <ThemedText style={styles.sectionTitle}>Food Truck Information</ThemedText>

            <ThemedText style={styles.label}>Food Truck Name *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., Sophali Tacos"
              placeholderTextColor="#A0A0A0"
              value={truckName}
              onChangeText={setTruckName}
              autoCapitalize="words"
            />

            <ThemedText style={styles.label}>Phone Number *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="(555) 123-4567"
              placeholderTextColor="#A0A0A0"
              value={truckPhone}
              onChangeText={setTruckPhone}
              keyboardType="phone-pad"
            />

            {/* Description */}

            <ThemedText style={styles.label}>Description *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Describe your truck and cuisine"
              placeholderTextColor="#A0A0A0"
              value={truckDescription}
              onChangeText={setTruckDescription}
              multiline
            />

            <ThemedText style={styles.label}>Price Range *</ThemedText>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Min"
                placeholderTextColor="#A0A0A0"
                value={minPrice}
                onChangeText={setMinPrice}
                keyboardType="numeric"
              />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Max"
                placeholderTextColor="#A0A0A0"
                value={maxPrice}
                onChangeText={setMaxPrice}
                keyboardType="numeric"
              />
            </View>

            {/* Address Information */}
            <ThemedText style={styles.subSectionTitle}> Address</ThemedText>
            <ThemedText style={styles.label}>Street Number *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., 1234"
              placeholderTextColor="#A0A0A0"
              value={truckStreetNumber}
              onChangeText={setTruckStreetNumber}
              keyboardType="numeric"
            />

            <ThemedText style={styles.label}>Street Direction</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., N (North)"
              placeholderTextColor="#A0A0A0"
              value={truckStreetDirection}
              onChangeText={setTruckStreetDirection}
              autoCapitalize="characters"
            />

            <ThemedText style={styles.label}>Street Name *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., 35th Ave"
              placeholderTextColor="#A0A0A0"
              value={truckStreetName}
              onChangeText={setTruckStreetName}
              autoCapitalize="words"
            />

            <ThemedText style={styles.label}>City *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., Phoenix"
              placeholderTextColor="#A0A0A0"
              value={truckCity}
              onChangeText={setTruckCity}
              autoCapitalize="words"
            />

            <ThemedText style={styles.label}>State *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., Arizona (AZ)"
              placeholderTextColor="#A0A0A0"
              value={truckState}
              onChangeText={setTruckState}
              autoCapitalize="words"
            />

            <ThemedText style={styles.label}>ZIP Code *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., 85019"
              placeholderTextColor="#A0A0A0"
              value={truckZipCode}
              onChangeText={setTruckZipCode}
              keyboardType="numeric"
            />

            

            {/* <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
              <ThemedText style={styles.label}>Free Delivery</ThemedText>
              <Switch value={freeDelivery} onValueChange={setFreeDelivery} />
            </View> */}

          {/* Images */}
          <ThemedText style={styles.subSectionTitle}>Images</ThemedText>
          <View style={{ flexDirection: 'column', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <ThemedText style={styles.label}>Logo Image</ThemedText>
              <TouchableOpacity style={styles.uploadButton} onPress={() => pickImage(setLogoImageUrl)}>
                <ThemedText style={styles.uploadButtonText}>Upload Logo</ThemedText>
              </TouchableOpacity>
              {logoImageUrl ? (
                <Image source={{ uri: logoImageUrl }} style={{ width: 100, height: 100, marginTop: 8, borderRadius: 8 }} />
              ) : null}
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText style={styles.label}>Truck Image</ThemedText>
              <TouchableOpacity style={styles.uploadButton} onPress={() => pickImage(setTruckImageUrl)}>
                <ThemedText style={styles.uploadButtonText}>Upload Truck</ThemedText>
              </TouchableOpacity>
              {truckImageUrl ? (
                <Image source={{ uri: truckImageUrl }} style={{ width: 100, height: 100, marginTop: 8, borderRadius: 8 }} />
              ) : null}
            </View>
          </View>

          {/* Operational Hours */}
          <ThemedText style={styles.subSectionTitle}>Operational Hours</ThemedText>
          <View>
            {operationalHours.map((item, idx) => (
              <View key={item.day} style={{ marginBottom: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <ThemedText style={styles.label}>{item.day}</ThemedText>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <ThemedText style={{ marginRight: 8, color: '#222' }}>{item.open ? 'Open' : 'Closed'}</ThemedText>
                    <Switch
                      value={item.open}
                      onValueChange={(v) => updateHourField(idx, 'open', v)}
                    />
                  </View>
                </View>
                {item.open ? (
                  <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
                    <TextInput
                      style={[styles.input, { flex: 1 }]}
                      placeholder="Start (e.g., 9 or 17.5)"
                      placeholderTextColor="#A0A0A0"
                      value={item.start}
                      onChangeText={(t) => updateHourField(idx, 'start', t)}
                      keyboardType="numeric"
                    />
                    <TextInput
                      style={[styles.input, { flex: 1 }]}
                      placeholder="End (e.g., 17 or 23.5)"
                      placeholderTextColor="#A0A0A0"
                      value={item.end}
                      onChangeText={(t) => updateHourField(idx, 'end', t)}
                      keyboardType="numeric"
                    />
                  </View>
                ) : null}
              </View>
            ))}
          </View>

          </View>

          {/* Login Link */}
        </View>
          <View style={styles.signUpRow}>
            {/* Register Button */}
            <TouchableOpacity style={styles.signUpButton} onPress={register} disabled={isLoading}>
              <ThemedText style={styles.signUpButtonText}>SIGN UP</ThemedText>
            </TouchableOpacity>
            <View style={styles.signInLinkRow}>
              <ThemedText style={styles.signUpText}>Already have an account? </ThemedText>
              {/* <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}> */}
              <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}>
                <ThemedText style={styles.signInLink}>Sign In</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
      </KeyboardAvoidingView>
    </ThemedView>
    </ScrollView>
  );
}

 