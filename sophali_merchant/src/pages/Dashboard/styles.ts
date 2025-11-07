import { StyleSheet } from 'react-native';
import { FONT_SIZES, SPACING } from '../../constants/ResponsiveConstants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: SPACING.LG,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: FONT_SIZES.HEADER,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: SPACING.XS,
  },
  subtitle: {
    fontSize: FONT_SIZES.MD,
    color: '#6b7280',
  },
  content: {
    padding: SPACING.LG,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: SPACING.LG,
    marginBottom: SPACING.LG,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: '#333',
    marginBottom: SPACING.MD,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: FONT_SIZES.XXL,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  statLabel: {
    fontSize: FONT_SIZES.SM,
    color: '#6b7280',
    marginTop: SPACING.XS,
  },
  description: {
    fontSize: FONT_SIZES.MD,
    color: '#6b7280',
    lineHeight: 24,
    marginBottom: SPACING.SM,
  },
  statusText: {
    fontSize: FONT_SIZES.MD,
    color: '#6b7280',
    marginBottom: SPACING.XS,
  },
  highlight: {
    color: '#1e3a8a',
    fontWeight: '600',
  },
});
