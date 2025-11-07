import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FONT_SIZES, SPACING } from '../../constants/ResponsiveConstants';

const PromoSpecials: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Specials</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.placeholder}>Specials management coming soon...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.LG,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: FONT_SIZES.XL,
    fontWeight: '600',
    color: '#111827',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.XL,
  },
  placeholder: {
    fontSize: FONT_SIZES.LG,
    color: '#6b7280',
  },
});

export default PromoSpecials;
