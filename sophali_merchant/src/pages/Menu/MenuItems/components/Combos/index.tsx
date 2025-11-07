import { GlobalContext } from '@/src/context';
import useCombos from '@/src/hooks/useCombos';
import { Combo } from '@/src/types/menu';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useContext, useEffect, useState } from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import AddItemModal from './components/AddItemModal';
import ItemDetailModal from "./components/ItemDetailModal";
import { styles } from './index.style';

const Combos: React.FC = () => {
    const { combos, updateCombos, addCombo, updateCombo, deleteCombo, getCombos } = useCombos();
    const { state }: any = useContext(GlobalContext);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showItemDetailModal, setShowItemDetailModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Combo | null>(null);

    // useEffect(() => {
    //     // Load combos when component mounts
    //     if (state.foodTruck?.id) {
    //         getCombos(state.foodTruck.id);
    //     }
    // }, [state.foodTruck?.id]);

    const toggle = () => {
        updateCombos({
            isExpanded: !combos.isExpanded
        });
    }

    const handleAddItem = async (itemData: any) => {
        try {
            const formData = new FormData();
            formData.append('name', itemData.name);
            formData.append('description', itemData.description);
            formData.append('basePrice', itemData.basePrice);
            formData.append('imageUrl', itemData.imageUrl);
            formData.append('star', itemData.star.toString());
            formData.append('calories', itemData.calories);
            formData.append('prepareTime', itemData.prepareTime);
             formData.append('mainItem', itemData.mainItem);
             formData.append('mainItemQuantity', itemData.mainItemQuantity?.toString() || '0');
             formData.append('side', itemData.side);
             formData.append('sideQuantity', itemData.sideQuantity?.toString() || '0');
             formData.append('drink', itemData.drink);
             formData.append('drinkQuantity', itemData.drinkQuantity?.toString() || '0');
            formData.append('promotions', JSON.stringify(itemData.promotions || []));
            formData.append('isActive', itemData.isActive?.toString() || 'true');
            formData.append('foodTruckId', state.foodTruck.id); 
            
            const fileName = itemData.imageUrl.split('/').pop() || 'logo.jpg';
            const fileType = 'image/jpeg';
            
            formData.append('image', {
                uri: itemData.imageUrl,
                type: fileType,
                name: fileName,
            } as any);
            await addCombo(formData);
            setShowAddModal(false);
        } catch (error) {
            console.error('Error adding combo:', error);
        }
    }

    const handleEditItem = async (item: Combo) => {
        try {
            // This would typically open an edit modal
            console.log('Edit item:', item);
            Alert.alert('Edit Item', `Edit functionality for ${item.name} would be implemented here.`);
        } catch (error) {
            console.error('Error editing combo:', error);
        }
    }

    const handleDeleteItem = async (item: Combo) => {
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
                            await deleteCombo(item.id);
                            setShowItemDetailModal(false);
                        } catch (error) {
                            console.error('Error deleting combo:', error);
                        }
                    }
                }
            ]
        );
    }

    return(
        <View key={"combos"} style={styles.category}>
            <TouchableOpacity style={styles.categoryHeader} onPress={() => toggle()}>
                <View 
                    style={styles.categoryTitleRow}
                >
                    <Ionicons 
                        name={ combos.isExpanded ? "chevron-down" : "chevron-forward" }
                        size={20} 
                        color="#374151" 
                    />
                    <Text style={styles.categoryTitle}>
                        Combos ({combos.items.length})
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
            
                {combos.items.length > 0 && (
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
                    combos.isExpanded && (
                        <View style={styles.categoryContent}>
                            {combos.items.map((item: Combo) => (
                                <TouchableOpacity 
                                    key={item.id}
                                    style={styles.itemCard}
                                    onPress={() => {
                                        setSelectedItem(item);
                                        setShowItemDetailModal(true);
                                    }}
                                >
                                        <View style={styles.itemLeftSection}>
                                            <View style={styles.itemImageContainer}>
                                                <Image 
                                                    source={{ uri: item.imageUrl || 'https://via.placeholder.com/60x60' }}
                                                    style={styles.itemImage}
                                                    resizeMode="cover"
                                                />
                                            </View>
                                        </View>
                                        <View style={styles.itemDetails}>
                                            <Text style={styles.itemName}>{item.name}</Text>
                                            <Text style={styles.itemDescription}>{item.description}</Text>
                                            <View style={styles.itemPriceContainer}>
                                                <Text style={styles.itemPrice}>${item.basePrice.toFixed(2)}</Text>
                                                <Text style={styles.itemComponents}>
                                                    {item.mainItem ? `${item.mainItemQuantity || 1} main` : '0 main'}, {item.side ? `${item.sideQuantity || 1} side` : '0 sides'}, {item.drink ? `${item.drinkQuantity || 1} drink` : '0 drinks'}
                                                </Text>
                                            </View>
                                        </View>
                                        <View style={styles.itemActions}>
                                        <TouchableOpacity 
                                            style={[styles.actionIcon]}
                                            onPress={() => {
                                                // Toggle active status
                                                console.log('Toggle active status for:', item.name);
                                            }}
                                        >
                                            <Ionicons name="checkmark-circle" size={20} color={item.isActive ? "#10b981" : "#6b7280"} />
                                        </TouchableOpacity>
                                        
                                        <TouchableOpacity 
                                            style={[styles.actionIcon, styles.deleteIcon]}
                                            onPress={() => handleDeleteItem(item)}
                                        >
                                            <Ionicons name="trash" size={18} color="#000000" />
                                        </TouchableOpacity>
                                        
                                        <TouchableOpacity 
                                            style={[styles.actionIcon, styles.editIcon]}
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

export default Combos;