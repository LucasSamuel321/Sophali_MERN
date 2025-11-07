import useFoodTruck from '@/src/hooks/useFoodTruck';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FoodTruckEditModal from './FoodTruckEditModal';

interface FoodTruckDisplayProps {
  onEdit?: () => void;
}

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

const FoodTruckDisplay: React.FC<FoodTruckDisplayProps> = ({ onEdit }) => {
  const { foodTruck, toggleFoodTruckStatus } = useFoodTruck();
  const [editModalVisible, setEditModalVisible] = useState(false);

  if (!foodTruck) {
    return null;
  }

  const handleStatusToggle = async (active: boolean) => {
    try {
      await toggleFoodTruckStatus(active);
    } catch (error) {
      console.error('Failed to toggle status:', error);
    }
  };

  const handleEdit = () => {
    setEditModalVisible(true);
    onEdit?.();
  };

  const handleEditSuccess = () => {
    setEditModalVisible(false);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Text key={`full-${i}`} style={styles.star}>⭐</Text>);
    }
    
    if (hasHalfStar) {
      stars.push(<Text key="half" style={styles.star}>⭐</Text>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Text key={`empty-${i}`} style={[styles.star, styles.emptyStar]}>☆</Text>);
    }

    return stars;
  };

  const formatTime = (timeNumber: number) => {
    const hours = Math.floor(timeNumber);
    const minutes = Math.round((timeNumber - hours) * 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const renderBusinessHours = () => {
    if (!foodTruck.operationalHours || !Array.isArray(foodTruck.operationalHours)) {
      return (
        <View style={styles.hourRow}>
          <Text style={styles.dayText}>Business Hours</Text>
          <Text style={styles.timeText}>Not available</Text>
        </View>
      );
    }

    return foodTruck.operationalHours.map((hour: any, index: number) => (
      <View key={index} style={styles.hourRow}>
        <Text style={styles.dayText}>{hour.day}</Text>
        <Text style={[styles.timeText, hour.closed && styles.closedText]}>
          {hour.closed 
            ? 'Closed' 
            : `${formatTime(hour.openTime)} - ${formatTime(hour.closeTime)}`
          }
        </Text>
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <View style={styles.heroLeft}>
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: foodTruck.coverImageUrl }}
                  style={styles.logo}
                  defaultSource={{uri: "https://res.cloudinary.com/do99dohrh/image/upload/v1760739320/truckLogo_jyhpqn.png"}}
                />
                <View style={styles.ratingOverlay}>
                  <Text style={styles.ratingNumber}>{foodTruck?.star.toFixed(1)}</Text>
                  <View style={styles.starsContainer}>
                    {renderStars(foodTruck?.star)}
                  </View>
                </View>
              </View>
            </View>
            
            <View style={styles.heroRight}>
              <View style={styles.titleSection}>
                <Text style={styles.title}>{foodTruck.name}</Text>
                <View style={[styles.statusBadge, foodTruck.active ? styles.activeBadge : styles.inactiveBadge]}>
                  <Text style={[styles.statusText, foodTruck.active ? styles.activeStatusText : styles.inactiveStatusText]}>
                    {foodTruck.active ? '● ACTIVE' : '● INACTIVE'}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.description}>{foodTruck.description}</Text>
              
              <View style={styles.quickStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Price Range</Text>
                  <Text style={styles.statValue}>${foodTruck.minPrice} - ${foodTruck.maxPrice}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Delivery</Text>
                  <Text style={[styles.statValue, foodTruck.freeDelivery ? styles.freeDeliveryText : styles.paidDeliveryText]}>
                    {foodTruck.freeDelivery ? 'FREE' : 'PAID'}
                  </Text>
                </View>
              </View>
              
              <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
                <Text style={styles.editButtonText}>✏️ Edit Food Truck</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Main Content Grid */}
        <View style={styles.mainContent}>
          <View style={styles.contentGrid}>
            {/* Left Column */}
            <View style={styles.leftColumn}>
              {/* Location Card */}
              <View style={styles.infoCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardIcon}>📍</Text>
                  <Text style={styles.cardTitle}>Location & Address</Text>
                </View>
                <Text style={styles.cardContent}>{foodTruck.address}</Text>
              </View>

              {/* Business Hours Card */}
              <View style={styles.infoCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardIcon}>🕒</Text>
                  <Text style={styles.cardTitle}>Business Hours</Text>
                </View>
                <View style={styles.hoursContainer}>
                  {renderBusinessHours()}
                </View>
              </View>
            </View>

            {/* Right Column */}
            <View style={styles.rightColumn}>
              {/* Status Control Card */}
              <View style={styles.statusCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardIcon}>⚡</Text>
                  <Text style={styles.cardTitle}>Business Status</Text>
                </View>
                
                <View style={styles.statusContent}>
                  <View style={styles.statusInfo}>
                    <Text style={[styles.statusLabel, foodTruck.active ? styles.activeLabel : styles.inactiveLabel]}>
                      {foodTruck.active ? 'Currently Active' : 'Currently Inactive'}
                    </Text>
                    <Text style={styles.statusDescription}>
                      {foodTruck.active 
                        ? 'Your food truck is visible to customers and accepting orders'
                        : 'Your food truck is hidden from customers and not accepting orders'
                      }
                    </Text>
                  </View>
                  
                  <View style={styles.toggleContainer}>
                    <Switch
                      value={foodTruck.active}
                      onValueChange={handleStatusToggle}
                      trackColor={{ false: '#E0E0E0', true: '#4CAF50' }}
                      thumbColor={foodTruck.active ? '#FFFFFF' : '#FFFFFF'}
                      ios_backgroundColor="#E0E0E0"
                      style={styles.switch}
                    />
                    <Text style={styles.toggleLabel}>
                      {foodTruck.active ? 'Active' : 'Inactive'}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Analytics Card */}
              <View style={styles.analyticsCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardIcon}>📊</Text>
                  <Text style={styles.cardTitle}>Quick Analytics</Text>
                </View>
                
                <View style={styles.analyticsGrid}>
                  <View style={styles.analyticsItem}>
                    <Text style={styles.analyticsNumber}>0</Text>
                    <Text style={styles.analyticsLabel}>Orders Today</Text>
                  </View>
                  <View style={styles.analyticsItem}>
                    <Text style={styles.analyticsNumber}>$0</Text>
                    <Text style={styles.analyticsLabel}>Revenue Today</Text>
                  </View>
                  <View style={styles.analyticsItem}>
                    <Text style={styles.analyticsNumber}>0</Text>
                    <Text style={styles.analyticsLabel}>Total Orders</Text>
                  </View>
                  <View style={styles.analyticsItem}>
                    <Text style={styles.analyticsNumber}>0</Text>
                    <Text style={styles.analyticsLabel}>Reviews</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <FoodTruckEditModal
        visible={editModalVisible}
        onClose={() => setEditModalVisible(false)}
        onSuccess={handleEditSuccess}
        foodTruck={foodTruck}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 40,
    paddingHorizontal: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  heroLeft: {
    marginRight: 60,
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#F0F0F0',
    borderWidth: 6,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  ratingOverlay: {
    position: 'absolute',
    bottom: -20,
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    alignItems: 'center',
  },
  ratingNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FF6B35',
    marginBottom: 4,
  },
  starsContainer: {
    flexDirection: 'row',
  },
  star: {
    fontSize: 18,
    marginHorizontal: 2,
  },
  emptyStar: {
    color: '#D0D0D0',
  },
  heroRight: {
    flex: 1,
    justifyContent: 'space-between',
    minHeight: 200,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1A1A1A',
    marginRight: 20,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  activeBadge: {
    backgroundColor: '#E8F5E8',
  },
  inactiveBadge: {
    backgroundColor: '#FFEBEE',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  activeStatusText: {
    color: '#2E7D32',
  },
  inactiveStatusText: {
    color: '#C62828',
  },
  description: {
    fontSize: 18,
    color: '#666666',
    lineHeight: 28,
    marginBottom: 30,
  },
  quickStats: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  statItem: {
    marginRight: 40,
  },
  statLabel: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  freeDeliveryText: {
    color: '#2E7D32',
  },
  paidDeliveryText: {
    color: '#F57C00',
  },
  editButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 16,
    borderRadius: 30,
    alignSelf: 'flex-start',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  mainContent: {
    padding: 40,
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  contentGrid: {
    flexDirection: 'row',
    gap: 40,
  },
  leftColumn: {
    flex: 1,
  },
  rightColumn: {
    flex: 1,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  analyticsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  cardContent: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  hoursContainer: {
    gap: 12,
  },
  hourRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dayText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  timeText: {
    fontSize: 16,
    color: '#666666',
  },
  closedText: {
    color: '#C62828',
    fontWeight: '500',
  },
  statusContent: {
    gap: 20,
  },
  statusInfo: {
    gap: 8,
  },
  statusLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  activeLabel: {
    color: '#2E7D32',
  },
  inactiveLabel: {
    color: '#C62828',
  },
  statusDescription: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    padding: 20,
    borderRadius: 15,
  },
  switch: {
    transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }],
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  analyticsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  analyticsItem: {
    flex: 1,
    minWidth: 120,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8F9FA',
    borderRadius: 15,
  },
  analyticsNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 4,
  },
  analyticsLabel: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
});

export default FoodTruckDisplay;
