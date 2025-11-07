import { FONT_SIZES, SPACING } from "@/src/constants/ResponsiveConstants";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f8f9fa',
    },
    headerStats: {
      flexDirection: 'row',
      padding: SPACING.LG,
      backgroundColor: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#e5e7eb',
    },
    statItem: {
      flex: 1,
      marginRight: SPACING.LG,
    },
    statLabel: {
      fontSize: FONT_SIZES.SM,
      fontWeight: '600',
      color: '#6b7280',
      marginBottom: SPACING.XS,
    },
    statValue: {
      fontSize: FONT_SIZES.XL,
      fontWeight: '700',
      color: '#111827',
    },
    queueItems: {
      marginTop: SPACING.XS,
    },
    queueItem: {
      fontSize: FONT_SIZES.SM,
      color: '#374151',
      marginBottom: 2,
    },
    orderColumns: {
      flex: 1,
      flexDirection: 'row',
    },
    orderColumn: {
      flex: 1,
      padding: SPACING.MD,
    },
    columnHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: SPACING.MD,
    },
    columnTitle: {
      fontSize: FONT_SIZES.LG,
      fontWeight: '600',
      color: '#111827',
    },
    columnCount: {
      fontSize: FONT_SIZES.SM,
      color: '#6b7280',
      marginLeft: SPACING.XS,
    },
    ordersList: {
      flex: 1,
    },
    orderCard: {
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: SPACING.MD,
      marginBottom: SPACING.MD,
      borderWidth: 1,
      borderColor: '#e5e7eb',
    },
    orderHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    orderInfo: {
      flex: 1,
    },
    customerName: {
      fontSize: FONT_SIZES.MD,
      fontWeight: '600',
      color: '#111827',
    },
    orderId: {
      fontSize: FONT_SIZES.SM,
      color: '#6b7280',
    },
    autoDeclineContainer: {
      backgroundColor: '#fef3c7',
      paddingHorizontal: SPACING.SM,
      paddingVertical: SPACING.XS,
      borderRadius: 6,
      marginRight: SPACING.SM,
    },
    autoDeclineText: {
      fontSize: FONT_SIZES.XS,
      color: '#92400e',
      fontWeight: '500',
    },
    readyTimeContainer: {
      backgroundColor: '#dbeafe',
      paddingHorizontal: SPACING.SM,
      paddingVertical: SPACING.XS,
      borderRadius: 6,
      marginRight: SPACING.SM,
    },
    readyTimeText: {
      fontSize: FONT_SIZES.SM,
      color: '#1e40af',
      fontWeight: '500',
    },
    acceptButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#1e3a8a',
      paddingHorizontal: SPACING.MD,
      paddingVertical: SPACING.SM,
      borderRadius: 8,
    },
    acceptButtonText: {
      color: '#fff',
      fontSize: FONT_SIZES.SM,
      fontWeight: '500',
      marginLeft: SPACING.XS,
    },
    readyButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#1e3a8a',
      paddingHorizontal: SPACING.MD,
      paddingVertical: SPACING.SM,
      borderRadius: 8,
    },
    readyButtonRed: {
      backgroundColor: '#ef4444',
    },
    readyButtonYellow: {
      backgroundColor: '#f59e0b',
    },
    readyButtonText: {
      color: '#fff',
      fontSize: FONT_SIZES.SM,
      fontWeight: '500',
      marginLeft: SPACING.XS,
    },
    orderDetails: {
      marginTop: SPACING.MD,
      paddingTop: SPACING.MD,
      borderTopWidth: 1,
      borderTopColor: '#f3f4f6',
    },
    noteContainer: {
      backgroundColor: '#f3f4f6',
      padding: SPACING.MD,
      borderRadius: 8,
      marginBottom: SPACING.MD,
    },
    noteText: {
      fontSize: FONT_SIZES.SM,
      color: '#374151',
      fontStyle: 'italic',
    },
    deliveryInfo: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: SPACING.MD,
    },
    deliveryTime: {
      fontSize: FONT_SIZES.SM,
      color: '#374151',
      fontWeight: '500',
    },
    cutleryText: {
      fontSize: FONT_SIZES.SM,
      color: '#6b7280',
    },
    itemsContainer: {
      marginBottom: SPACING.MD,
    },
    itemsTitle: {
      fontSize: FONT_SIZES.SM,
      fontWeight: '600',
      color: '#111827',
      marginBottom: SPACING.SM,
    },
    itemRow: {
      marginBottom: SPACING.SM,
    },
    itemText: {
      fontSize: FONT_SIZES.SM,
      color: '#374151',
      fontWeight: '500',
    },
    addonsContainer: {
      marginLeft: SPACING.MD,
      marginTop: SPACING.XS,
    },
    addonText: {
      fontSize: FONT_SIZES.XS,
      color: '#6b7280',
    },
    deliveryAgentContainer: {
      marginBottom: SPACING.MD,
    },
    deliveryAgentTitle: {
      fontSize: FONT_SIZES.SM,
      fontWeight: '600',
      color: '#111827',
      marginBottom: SPACING.XS,
    },
    agentInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.SM,
    },
    agentName: {
      fontSize: FONT_SIZES.SM,
      color: '#374151',
      fontWeight: '500',
    },
    agentRating: {
      fontSize: FONT_SIZES.SM,
      color: '#6b7280',
    },
    agentStatus: {
      fontSize: FONT_SIZES.SM,
      color: '#059669',
      fontWeight: '500',
    },
    orderActions: {
      flexDirection: 'row',
      gap: SPACING.SM,
    },
    actionButton: {
      flex: 1,
      backgroundColor: '#f3f4f6',
      paddingVertical: SPACING.SM,
      borderRadius: 6,
      alignItems: 'center',
    },
    actionButtonText: {
      fontSize: FONT_SIZES.SM,
      color: '#374151',
      fontWeight: '500',
    },
    cancelButton: {
      flex: 1,
      backgroundColor: '#fef2f2',
      paddingVertical: SPACING.SM,
      borderRadius: 6,
      alignItems: 'center',
    },
    cancelButtonText: {
      fontSize: FONT_SIZES.SM,
      color: '#ef4444',
      fontWeight: '500',
    },
    expandButton: {
      alignSelf: 'center',
      marginTop: SPACING.SM,
    },
    footerStats: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      padding: SPACING.MD,
      backgroundColor: '#fff',
      borderTopWidth: 1,
      borderTopColor: '#e5e7eb',
    },
    preparedText: {
      fontSize: FONT_SIZES.SM,
      color: '#059669',
      fontWeight: '500',
    },
    waitingText: {
      fontSize: FONT_SIZES.SM,
      color: '#ef4444',
      fontWeight: '500',
    },
  });