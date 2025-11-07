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
      padding: SPACING.SM / 2,
    },
    title: {
      fontSize: FONT_SIZES.XL,
      fontWeight: '700',
      color: '#111827',
    },
    addButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      paddingHorizontal: SPACING.MD,
      paddingVertical: SPACING.SM / 2,
      borderRadius: 25,
      borderWidth: 1,
      borderColor: '#111827',
    },
    addButtonText: {
      color: '#111827',
      fontSize: FONT_SIZES.SM,
      fontWeight: '500',
      marginLeft: SPACING.XS,
    },
    content: {
      flex: 1,
      flexDirection: 'row',
    },
    mainContent: {
      flex: 1,
      padding: SPACING.SM / 2,
    },
    section: {
      marginBottom: SPACING.LG,
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: SPACING.MD,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: SPACING.MD,
    },
    sectionTitleContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.SM,
    },
    sectionTitle: {
      fontSize: FONT_SIZES.LG,
      fontWeight: '600',
      color: '#111827',
      // marginBottom: SPACING.XS,
    },
    sectionSubtitle: {
      fontSize: FONT_SIZES.SM,
      color: '#6b7280',
    },
    sectionActions: {
      flexDirection: 'row',
      gap: SPACING.SM,
    },
    addItemButtonText: {
      fontSize: FONT_SIZES.SM,
      fontWeight: '500',
      color: '#111827',
    },
    itemsContainer: {
      marginTop: SPACING.MD,
    },
    additiveItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: SPACING.MD,
      borderBottomWidth: 1,
      borderBottomColor: '#f3f4f6',
    },
    itemReorder: {
      marginRight: SPACING.SM,
    },
    itemInfo: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    itemName: {
      fontSize: FONT_SIZES.MD,
      fontWeight: '600',
      color: '#111827',
    },
    itemPrice: {
      fontSize: FONT_SIZES.MD,
      fontWeight: '500',
      color: '#111827',
    },
    itemActions: {
      flexDirection: 'row',
      gap: SPACING.SM,
    },
    actionButton: {
      padding: SPACING.XS,
      flexDirection: 'row',
    },
    sidebar: {
      width: 300,
      backgroundColor: '#fff',
      borderLeftWidth: 1,
      borderLeftColor: '#e5e7eb',
      padding: SPACING.LG,
    },
    sidebarSection: {
      marginBottom: SPACING.XL,
    },
    sidebarTitle: {
      fontSize: FONT_SIZES.MD,
      fontWeight: '600',
      color: '#111827',
      marginBottom: SPACING.MD,
    },
    publishButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#1e3a8a',
      paddingVertical: SPACING.MD,
      borderRadius: 8,
    },
    publishButtonDisabled: {
      backgroundColor: '#9ca3af',
    },
    publishButtonText: {
      color: '#fff',
      fontSize: FONT_SIZES.SM,
      fontWeight: '500',
      marginLeft: SPACING.XS,
    },
  });