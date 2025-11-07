import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { MainLayout } from '../../components/Navigation';
import { useNavigation } from '../../context/NavigationContext';
import { styles } from './styles';

const Dashboard: React.FC = () => {
  const { activeTab, activeSidebarItem } = useNavigation();

  return (
    <MainLayout>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>Welcome to your restaurant management system</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Order Summary</Text>
            <View style={styles.statsContainer}>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>8</Text>
                <Text style={styles.statLabel}>In Progress</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>2</Text>
                <Text style={styles.statLabel}>Late Orders</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>Items in Queue</Text>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Quick Actions</Text>
            <Text style={styles.description}>
              Use the navigation above to access different sections of your restaurant management system.
            </Text>
            <Text style={styles.description}>
              • Dashboard: Overview and analytics{'\n'}
              • KOB: Kitchen Order Board{'\n'}
              • Menu: Manage your menu items{'\n'}
              • Promotions: Create and manage promotions{'\n'}
              • Availability: Set your availability
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Current Status</Text>
            <Text style={styles.statusText}>
              Active Tab: <Text style={styles.highlight}>{activeTab}</Text>
            </Text>
            <Text style={styles.statusText}>
              Active Sidebar Item: <Text style={styles.highlight}>{activeSidebarItem}</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </MainLayout>
  );
};

export default Dashboard;
