import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    category: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 10,
        marginBottom: 10,
    },
    categoryHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    categoryTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    categoryTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    addItemButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    addItemButtonText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
    },
    categoryActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    actionButton: {
        padding: 8,
        borderRadius: 8,
    },
    actionButtonText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
    },
    categoryContent: {
        marginTop: 10,
    },
    itemCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        marginLeft: 32,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e5e7eb',
        // elevation: 5,
    },
    itemLeftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
    },
    itemImageContainer: {
        width: 75,
        height: 75,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#f3f4f6',
    },
    itemImage: {
        width: '100%',
        height: '100%',
    },
    itemDetails: {
        flex: 1,
        marginRight: 12,
    },
    itemName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    itemDescription: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 4,
    },
    itemPriceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: '500',
        // color: '#059669',
        marginBottom: 4,
        marginRight: 25,
    },
    itemComponents: {
        fontSize: 12,
        color: '#6b7280',
        fontStyle: 'italic',
    },
    itemActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    actionIcon: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeIcon: {
        backgroundColor: '#10b981',
    },
    deleteIcon: {
        backgroundColor: 'transparent',
    },
    editIcon: {
        backgroundColor: 'transparent',
    },
    itemStatus: {
        marginLeft: 10,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        minWidth: 60,
        alignItems: 'center',
    },
    activeBadge: {
        backgroundColor: '#d1fae5',
    },
    inactiveBadge: {
        backgroundColor: '#fee2e2',
    },
    statusText: {
        fontSize: 12,
        fontWeight: '500',
    },
    activeStatusText: {
        color: '#065f46',
    },
    inactiveStatusText: {
        color: '#991b1b',
    },
})