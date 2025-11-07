import { FONT_SIZES, SPACING } from "@/src/constants/ResponsiveConstants";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: SPACING.SM,
    },
    title: {
        fontSize: FONT_SIZES.XL,
        fontWeight: '700',
        color: '#111827',
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f3f4f6',
        paddingHorizontal: SPACING.MD,
        paddingVertical: SPACING.SM,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
    addButtonText: {
        fontSize: FONT_SIZES.SM,
        fontWeight: '500',
        color: '#111827',
        marginLeft: 4,
    },
    content: {
      flex: 1,
      padding: SPACING.SM,
    },
    mainContent: {
      flex: 1,
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: SPACING.XL * 2,
    },
    emptyStateText: {
      fontSize: FONT_SIZES.LG,
      fontWeight: '600',
      color: '#374151',
      marginTop: SPACING.MD,
    },
    emptyStateSubtext: {
      fontSize: FONT_SIZES.SM,
      color: '#6b7280',
      marginTop: SPACING.SM,
      textAlign: 'center',
    },
    addonItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#fff',
      padding: SPACING.MD,
      marginBottom: SPACING.SM,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#e5e7eb',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    addonInfo: {
      flex: 1,
      marginRight: SPACING.MD,
    },
    addonHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: SPACING.XS,
    },
    addonName: {
      fontSize: FONT_SIZES.MD,
      fontWeight: '600',
      color: '#111827',
      marginRight: SPACING.SM,
    },
    inactiveAddonName: {
      color: '#9ca3af',
    },
    statusBadge: {
      paddingHorizontal: SPACING.SM,
      paddingVertical: 2,
      borderRadius: 12,
    },
    activeBadge: {
      backgroundColor: '#dcfce7',
    },
    inactiveBadge: {
      backgroundColor: '#fef3c7',
    },
    statusText: {
      fontSize: FONT_SIZES.XS,
      fontWeight: '500',
    },
    activeStatusText: {
      color: '#166534',
    },
    inactiveStatusText: {
      color: '#92400e',
    },
    addonPrice: {
      fontSize: FONT_SIZES.SM,
      color: '#059669',
      fontWeight: '500',
    },
    addonActions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    actionButton: {
      padding: SPACING.SM,
      marginLeft: SPACING.XS,
      borderRadius: 6,
      backgroundColor: '#f9fafb',
    },
    placeholder: {
      fontSize: FONT_SIZES.LG,
      color: '#6b7280',
    },
  });