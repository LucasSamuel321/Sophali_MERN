import { MainLayout } from '@/src/components/Navigation';
import useFoodTruck from '@/src/hooks/useFoodTruck';
import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import FoodTruckDisplay from './components/FoodTruckDisplay';
import { styles } from './index.style';

const FoodTruck: React.FC = () => {
    const { foodTruck } = useFoodTruck();
    const [registerModalVisible, setRegisterModalVisible] = useState(false);

    const handleRegisterSuccess = () => {
        setRegisterModalVisible(false);
    };


    return (
        <MainLayout>
            <ScrollView style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Food Truck Management</Text>
                    {!foodTruck && (
                        <TouchableOpacity
                            style={styles.registerButton}
                            onPress={() => setRegisterModalVisible(true)}
                        >
                            <Text style={styles.registerButtonText}>Register Food Truck</Text>
                        </TouchableOpacity>
                    )}
                </View>

                <FoodTruckDisplay />
   
            </ScrollView>

        
        </MainLayout>
    );
};

export default FoodTruck;