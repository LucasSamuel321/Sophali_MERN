import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import MainLayout from '../../components/Navigation/MainLayout';
import { styles } from './index.style';

interface Order {
  id: string;
  customerName: string;
  customerId: string;
  items: OrderItem[];
  status: 'new' | 'accepted' | 'ready';
  autoDeclineTime?: string;
  readyTime?: string;
  customerNote?: string;
  deliveryTime?: string;
  cutlery?: boolean;
  deliveryAgent?: {
    name: string;
    rating: string;
    status: string;
  };
}

interface OrderItem {
  name: string;
  quantity: number;
  addons?: string[];
}

const KOB: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'D324',
      customerName: 'Catherine Bates',
      customerId: 'D324',
      status: 'new',
      autoDeclineTime: '3:12',
      items: [
        { name: 'Chicken Biryani', quantity: 1, addons: ['+ Coriander', '+ Raita'] },
        { name: 'Butter Chicken', quantity: 1, addons: ['+ Garlic Naan'] }
      ]
    },
    {
      id: 'D323',
      customerName: 'John T.',
      customerId: 'D323',
      status: 'new',
      autoDeclineTime: '2:47',
      items: [
        { name: 'Chicken Biryani', quantity: 2, addons: ['+ Coriander', '+ Raita'] },
        { name: 'Butter Chicken', quantity: 1, addons: ['+ Garlic Naan'] }
      ]
    },
    {
      id: 'D322',
      customerName: 'Peter B.',
      customerId: 'D322',
      status: 'new',
      autoDeclineTime: '1:18',
      customerNote: 'Coriander tastes like soap to me, please skip it. Make it medium spicy and put it in a large container.',
      deliveryTime: 'Today - ASAP',
      cutlery: true,
      items: [
        { name: 'Chicken Biryani', quantity: 1, addons: ['+ Coriander', '+ Raita'] },
        { name: 'Chicken Biryani', quantity: 1, addons: ['+ Coriander', '+ Raita'] },
        { name: 'Butter Chicken', quantity: 1, addons: ['+ Garlic Naan'] }
      ]
    },
    {
      id: 'D321',
      customerName: 'Catherine Bates',
      customerId: 'D321',
      status: 'accepted',
      readyTime: '18:00',
      items: [
        { name: 'Chicken Biryani', quantity: 1, addons: ['+ Coriander', '+ Raita'] }
      ]
    },
    {
      id: 'D320',
      customerName: 'John T.',
      customerId: 'D320',
      status: 'accepted',
      readyTime: '3:18',
      items: [
        { name: 'Butter Chicken', quantity: 1, addons: ['+ Garlic Naan'] }
      ]
    },
    {
      id: 'D319',
      customerName: 'Bart A.',
      customerId: 'D319',
      status: 'accepted',
      readyTime: '4:59',
      customerNote: 'I have a meeting for 1pm so if you could please make sure it\'s ready on time. Thanks.',
      deliveryTime: 'Today - 12:15 PM (20 Mins)',
      cutlery: false,
      deliveryAgent: {
        name: 'Jack Brown',
        rating: '4.4',
        status: 'Already here'
      },
      items: [
        { name: 'Chicken Biryani', quantity: 2, addons: ['+ Coriander', '+ Raita'] },
        { name: 'Butter Chicken', quantity: 1, addons: ['+ Garlic Naan'] }
      ]
    }
  ]);

  const [expandedOrder, setExpandedOrder] = useState<string | null>('D322');

  const newOrders = orders.filter(order => order.status === 'new');
  const acceptedOrders = orders.filter(order => order.status === 'accepted');

  const acceptOrder = (orderId: string) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId 
          ? { ...order, status: 'accepted' as const }
          : order
      )
    );
  };

  const toggleOrderExpansion = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const renderOrderCard = (order: Order, isNewOrder: boolean = false) => {
    const isExpanded = expandedOrder === order.id;
    
    return (
      <View key={order.id} style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View style={styles.orderInfo}>
            <Text style={styles.customerName}>{order.customerName}</Text>
            <Text style={styles.orderId}>#{order.customerId}</Text>
          </View>
          
          {isNewOrder && order.autoDeclineTime && (
            <View style={styles.autoDeclineContainer}>
              <Text style={styles.autoDeclineText}>
                Auto decline in {order.autoDeclineTime}
              </Text>
            </View>
          )}
          
          {!isNewOrder && order.readyTime && (
            <View style={styles.readyTimeContainer}>
              <Text style={styles.readyTimeText}>{order.readyTime}</Text>
            </View>
          )}
          
          {isNewOrder ? (
            <TouchableOpacity 
              style={styles.acceptButton}
              onPress={() => acceptOrder(order.id)}
            >
              <Ionicons name="checkmark" size={16} color="#fff" />
              <Text style={styles.acceptButtonText}>Accept</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              style={[
                styles.readyButton,
                order.readyTime === '3:18' && styles.readyButtonRed,
                order.readyTime === '4:59' && styles.readyButtonYellow
              ]}
            >
              <Ionicons name="checkmark" size={16} color="#fff" />
              <Text style={styles.readyButtonText}>Ready</Text>
            </TouchableOpacity>
          )}
        </View>

        {isExpanded && (
          <View style={styles.orderDetails}>
            {order.customerNote && (
              <View style={styles.noteContainer}>
                <Text style={styles.noteText}>{order.customerNote}</Text>
              </View>
            )}
            
            {order.deliveryTime && (
              <View style={styles.deliveryInfo}>
                <Text style={styles.deliveryTime}>{order.deliveryTime}</Text>
                <Text style={styles.cutleryText}>
                  {order.cutlery ? 'Yes' : 'No'} Cutlery
                </Text>
              </View>
            )}
            
            <View style={styles.itemsContainer}>
              <Text style={styles.itemsTitle}>{order.items.length} Items</Text>
              {/* {order.items.map((item, index) => (
                <View key={index} style={styles.itemRow}>
                  <Text style={styles.itemText}>
                    {item.quantity} x {item.name}
                  </Text>
                  {item.addons && item.addons.length > 0 && (
                    <View style={styles.addonsContainer}>
                      {item.addons.map((addon, addonIndex) => (
                        <Text key={addonIndex} style={styles.addonText}>
                          {addon}
                        </Text>
                      ))}
                    </View>
                  )}
                </View>
              ))} */}
            </View>

            {order.deliveryAgent && (
              <View style={styles.deliveryAgentContainer}>
                <Text style={styles.deliveryAgentTitle}>Delivery Agent</Text>
                <View style={styles.agentInfo}>
                  <Text style={styles.agentName}>{order.deliveryAgent.name}</Text>
                  <Text style={styles.agentRating}>⭐ {order.deliveryAgent.rating}</Text>
                  <Text style={styles.agentStatus}>{order.deliveryAgent.status}</Text>
                </View>
              </View>
            )}

            {!isNewOrder && (
              <View style={styles.orderActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>Increase Ready Time</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelButton}>
                  <Text style={styles.cancelButtonText}>Cancel Order</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

        <TouchableOpacity 
          style={styles.expandButton}
          onPress={() => toggleOrderExpansion(order.id)}
        >
          <Ionicons 
            name={isExpanded ? "chevron-up" : "chevron-down"} 
            size={20} 
            color="#6b7280" 
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <MainLayout>
      <View style={styles.container}>
        {/* Header Stats */}
        <View style={styles.headerStats}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>IN PROGRESS</Text>
            <Text style={styles.statValue}>8</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>LATE ORDERS</Text>
            <Text style={styles.statValue}>2</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>ITEMS IN QUEUE</Text>
            <View style={styles.queueItems}>
              <Text style={styles.queueItem}>Chicken Biryani 3</Text>
              <Text style={styles.queueItem}>Butter Chicken 2</Text>
              <Text style={styles.queueItem}>Raita 2</Text>
              <Text style={styles.queueItem}>Paneer Tikka Masala 1</Text>
            </View>
          </View>
        </View>

        {/* Order Columns */}
        <View style={styles.orderColumns}>
          {/* New Orders */}
          <View style={styles.orderColumn}>
            <View style={styles.columnHeader}>
              <Text style={styles.columnTitle}>New Orders</Text>
              <Text style={styles.columnCount}>({newOrders.length})</Text>
            </View>
            <ScrollView style={styles.ordersList} showsVerticalScrollIndicator={true}>
              {newOrders.map(order => renderOrderCard(order, true))}
            </ScrollView>
          </View>

          {/* Accepted Orders */}
          <View style={styles.orderColumn}>
            <View style={styles.columnHeader}>
              <Text style={styles.columnTitle}>Accepted</Text>
              <Text style={styles.columnCount}>({acceptedOrders.length})</Text>
            </View>
            <ScrollView style={styles.ordersList} showsVerticalScrollIndicator={false}>
              {acceptedOrders.map(order => renderOrderCard(order, false))}
            </ScrollView>
          </View>
        </View>

        {/* Footer Stats */}
        <View style={styles.footerStats}>
          <Text style={styles.preparedText}>Prepared 2</Text>
          <Text style={styles.waitingText}>2 Driver/Customer Waiting</Text>
        </View>
      </View>
    </MainLayout>
  );
};



export default KOB;
