import { GlobalContext } from '@/src/context';
import useMainItems from '@/src/hooks/useMainItems';
import { MainItem } from '@/src/types/menu';
import { Ionicons } from '@expo/vector-icons';
import React, { useContext, useState } from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import AddItemModal from './components/AddItemModal';
import ItemDetailModal from './components/ItemDetailModal';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { styles } from './index.style';
import { toast } from '@/src/hooks/use-toast';

const MainItems: React.FC = () => {
    const { mainItems, updateMainItems, addMainItem, updateMainItem, deleteMainItem, getMainItems } = useMainItems();
    const { state }: any = useContext(GlobalContext);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showItemDetailModal, setShowItemDetailModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState<MainItem | null>(null);

    // useEffect(() => {
    //     // Load main items when component mounts
    //     if (state.foodTruck?.id) {
    //         getMainItems(state.foodTruck.id);
    //     }
    // }, [state.foodTruck?.id]);

    const toggle = () => {
        updateMainItems({
            isExpanded: !mainItems.isExpanded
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
            formData.append('essentialInclusions', JSON.stringify(itemData.essentialInclusions || []));
            formData.append('addOns', JSON.stringify(itemData.addOns || []));
            formData.append('variants', JSON.stringify(itemData.variants || []));
            formData.append('promotions', JSON.stringify(itemData.promotions || []));
            formData.append('isActive', itemData.isActive?.toString() || 'false');
            formData.append('foodTruckId', state.foodTruck.id);
            formData.append('categoryId', itemData.categoryId || 'default-category');

            await addMainItem(formData);
        } catch (error) {
            console.error('Error adding main item:', error);
            toast({
                type: "error",
                title: "Error!",
                description: "Failed to add main item."
            });
        }
    }

    const handleEditItem = (item: MainItem) => {
        try {
            // This would typically open an edit modal
            console.log('Edit item:', item);
            Alert.alert('Edit Item', `Edit functionality for ${item.name} would be implemented here.`);
        } catch (error) {
            console.error('Error editing main item:', error);
        }
    }

    const handleDeleteItem = (item: MainItem) => {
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
                            await deleteMainItem(item.id);
                            setShowItemDetailModal(false);
                        } catch (error) {
                            console.error('Error deleting main item:', error);
                        }
                    }
                }
            ]
        );
    }

    return(
        <View key={"mainItems"} style={styles.category}>
            <TouchableOpacity style={styles.categoryHeader}  onPress={() => toggle()}>
                <View 
                    style={styles.categoryTitleRow}
                   
                >
                    <Ionicons 
                        name={ mainItems.isExpanded ? "chevron-down" : "chevron-forward" }
                        size={20} 
                        color="#374151" 
                    />
                    <Text style={styles.categoryTitle}>
                        Main Items ({mainItems.items.length})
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
            
                {mainItems.items.length > 0 && (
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
                    mainItems.isExpanded && (
                        <View style={styles.categoryContent}>
                            {mainItems.items.map((item: MainItem) => (
                                <TouchableOpacity key={item.id} style={styles.itemCard}
                                    onPress={() => {
                                        setSelectedItem(item);
                                        setShowItemDetailModal(true);
                                    }}
                                >
                                    {/* Left side - More options and Image */}
                                    <View style={styles.itemLeftSection}>
                                        {/* <TouchableOpacity style={styles.moreOptionsButton}>
                                            <Ionicons name="ellipsis-vertical" size={16} color="#6b7280" />
                                        </TouchableOpacity> */}
                                        <View style={styles.itemImageContainer}>
                                            <Image 
                                                source={{ uri: item.imageUrl || 'https://via.placeholder.com/60x60' }}
                                                style={styles.itemImage}
                                                resizeMode="cover"
                                            />
                                        </View>
                                    </View>

                                    {/* Middle section - Item details */}
                                    <View style={styles.itemDetails}>
                                        <Text style={styles.itemName}>{item.name}</Text>
                                        <Text style={styles.itemDescription}>{item.description}</Text>
                                        
                                        {/* Item stats */}
                                        <View style={styles.itemStats}>
                                            <View style={styles.statItem}>
                                                <Text style={styles.itemPrice}>${item.basePrice}</Text>
                                            </View>
                                            <View style={styles.statDivider} />
                                            <View style={styles.statItem}>
                                                <MaterialCommunityIcons name="brightness-percent" size={16} color="#6b7280" />
                                                <Text style={styles.statText}>{item.promotions.length}</Text>
                                            </View>
                                            <View style={styles.statDivider} />
                                            <View style={styles.statItem}>

                                                <MaterialCommunityIcons name="view-grid-plus-outline" size={16} color="#6b7280" />
                                                <Text style={styles.statText}>{item.addOns.length}</Text>
                                            </View>
                                            <View style={styles.statDivider} />
                                            <View style={styles.statItem}>
                                                <MaterialCommunityIcons name="tune-variant" size={16} color="#6b7280" />
                                                <Text style={styles.statText}>{item.variants.length}</Text>
                                            </View>
                                        </View>
                                    </View>

                                    {/* Right section - Action buttons */}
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

export default MainItems;