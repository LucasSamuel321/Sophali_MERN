import { GlobalContext } from '@/src/context';
import useDrinks from '@/src/hooks/useDrinks';
import { Drink } from '@/src/types/menu';
import { Ionicons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React, { useContext, useEffect, useState } from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import AddItemModal from './components/AddItemModal';
import ItemDetailModal from "./components/ItemDetailModal";
import { styles } from './index.style';

const Drinks: React.FC = () => {
    const { drinks, updateDrinks, addDrink, updateDrink, deleteDrink, getDrinks } = useDrinks();
    const { state }: any = useContext(GlobalContext);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showItemDetailModal, setShowItemDetailModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Drink | null>(null);

    useEffect(() => {
        // Load drinks when component mounts
        if (state.foodTruck?.id) {
            getDrinks(state.foodTruck.id);
        }
    }, [state.foodTruck?.id]);

    const toggle = () => {
        updateDrinks({
            isExpanded: !drinks.isExpanded
        });
    }

    const handleAddItem = async (itemData: any) => {
        try {
            const formData = new FormData();
            formData.append('name', itemData.name);
            formData.append('description', itemData.description);
            formData.append('basePrice', itemData.basePrice);
            const fileName = itemData.imageUrl.split('/').pop() || 'logo.jpg';
            const fileType = 'image/jpeg';
            
            formData.append('image', {
                uri: itemData.imageUrl,
                type: fileType,
                name: fileName,
            } as any);
            formData.append('star', itemData.star.toString());
            formData.append('calories', itemData.calories?.join(',') || '');
            formData.append('prepareTime', itemData.prepareTime);
            formData.append('variants', JSON.stringify(itemData.variants || []));
            formData.append('promotions', JSON.stringify(itemData.promotions || []));
            formData.append('isActive', itemData.isActive?.toString() || 'true');
            formData.append('foodTruckId', state.foodTruck?.id);
            formData.append('categoryId', itemData.categoryId || 'default-category');
            
            await addDrink(formData);
            setShowAddModal(false);
        } catch (error) {
            console.error('Error adding drink:', error);
        }
    }

    const handleEditItem = (item: Drink) => {
        try {
            // This would typically open an edit modal
            console.log('Edit item:', item);
            Alert.alert('Edit Item', `Edit functionality for ${item.name} would be implemented here.`);
        } catch (error) {
            console.error('Error editing drink:', error);
        }
    }

    const handleDeleteItem = async (item: Drink) => {
        Alert.alert(
            'Delete Item',
            `Are you sure you want to delete "${item.name}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                { 
                    text: 'Delete', 
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteDrink(item.id);
                            setShowItemDetailModal(false);
                        } catch (error) {
                            console.error('Error deleting drink:', error);
                        }
                    }
                }
            ]
        );
    }

    return(
        <View key={"drinks"} style={styles.category}>
            <TouchableOpacity style={styles.categoryHeader} onPress={() => toggle()}>
                <View 
                    style={styles.categoryTitleRow}
                >
                    <Ionicons 
                        name={ drinks.isExpanded ? "chevron-down" : "chevron-forward" }
                        size={20} 
                        color="#374151" 
                    />
                    <Text style={styles.categoryTitle}>
                        Drinks ({drinks.items.length})
                    </Text>
                </View>
                
                <TouchableOpacity 
                    style={styles.addItemButton}
                    onPress={() => {
                        setShowAddModal(true);
                    }}
                >
                    <Ionicons name="add-circle-outline" size={20} color="#111827" />
                    <Text style={styles.addItemButtonText}>Add Item</Text>
                </TouchableOpacity>  
            
                {drinks.items.length > 0 && (
                    <View style={styles.categoryActions}>
                        <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="trash" size={20} color="#ef4444" />
                        </TouchableOpacity>
                    </View>
                )}
            </TouchableOpacity>
                {
                    drinks.isExpanded && (
                        <View style={styles.categoryContent}>
                            {drinks.items.map((item: Drink) => (
                                <TouchableOpacity key={item.id} style={(styles as any).itemCard}
                                    onPress={() => {
                                        setSelectedItem(item);
                                        setShowItemDetailModal(true);
                                    }}
                                >
                                    {/* Left - Image */}
                                    <View style={(styles as any).itemLeftSection}>
                                        <View style={(styles as any).itemImageContainer}>
                                            <Image 
                                                source={{ uri: item.imageUrl || 'https://via.placeholder.com/60x60' }}
                                                style={(styles as any).itemImage}
                                                resizeMode="cover"
                                            /> 
                                        </View>
                                    </View>

                                    {/* Middle - Details */}
                                    <View style={(styles as any).itemDetails}>
                                        <Text style={styles.itemName}>{item.name}</Text>
                                        <Text style={styles.itemDescription}>{item.description}</Text>

                                        <View style={(styles as any).itemStats}>
                                            <View style={(styles as any).statItem}>
                                                <Text style={styles.itemPrice}>${(Number(item.basePrice) || 0).toFixed(2)}</Text>
                                            </View>
                                            <View style={(styles as any).statDivider} />
                                            <View style={(styles as any).statItem}>
                                                <MaterialCommunityIcons name="brightness-percent" size={16} color="#6b7280" />
                                                <Text style={(styles as any).statText}>{item.promotions?.length || 0}</Text>
                                            </View>
                                            <View style={(styles as any).statDivider} />
                                            <View style={(styles as any).statItem}>
                                                <MaterialCommunityIcons name="tune-variant" size={16} color="#6b7280" />
                                                <Text style={(styles as any).statText}>{item.variants?.length || 0}</Text>
                                            </View>
                                        </View>
                                    </View>

                                    {/* Right - Actions */}
                                    <View style={(styles as any).itemActions}>
                                        <TouchableOpacity 
                                            style={[(styles as any).actionIcon]}
                                            onPress={() => {
                                                // Toggle active status (wire to updateDrink if needed)
                                                console.log('Toggle active status for:', item.name);
                                            }}
                                        >
                                            <Ionicons name="checkmark-circle" size={20} color={item.isActive ? "#10b981" : "#6b7280"} />
                                        </TouchableOpacity>
                                        
                                        <TouchableOpacity 
                                            style={[(styles as any).actionIcon, (styles as any).deleteIcon]}
                                            onPress={() => handleDeleteItem(item)}
                                        >
                                            <Ionicons name="trash" size={18} color="#000000" />
                                        </TouchableOpacity>
                                        
                                        <TouchableOpacity 
                                            style={[(styles as any).actionIcon, (styles as any).editIcon]}
                                            onPress={() => handleEditItem(item)}
                                        >
                                            <MaterialCommunityIcons name="pencil-outline" size={18} color="#000000" />
                                        </TouchableOpacity>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )
                }
            <AddItemModal 
                visible={showAddModal}
                onClose={() => setShowAddModal(false)}
                onSave={handleAddItem}
            />
            <ItemDetailModal 
                visible={showItemDetailModal}
                onClose={() => setShowItemDetailModal(false)}
                onEdit={handleEditItem}
                onDelete={handleDeleteItem}
                item={selectedItem}
            />
        </View>
    )
}

export default Drinks;