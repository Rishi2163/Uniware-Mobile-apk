import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
} from 'react-native';
import { SKUItem } from '../../shared/schema';

const { height } = Dimensions.get('window');

interface ProductActionsModalProps {
  isVisible: boolean;
  onClose: () => void;
  onPickInBulk: () => void;
  onMarkDamaged: () => void;
  onMarkNotFound: () => void;
  onShortPick: () => void;
  product: SKUItem | null;
}

export const ProductActionsModal: React.FC<ProductActionsModalProps> = ({
  isVisible,
  onClose,
  onPickInBulk,
  onMarkDamaged,
  onMarkNotFound,
  onShortPick,
  product
}) => {
  const actions = [
    {
      title: 'Pick in Bulk',
      description: 'Select quantity and pick multiple items',
      onPress: onPickInBulk,
      color: '#2563eb',
      icon: '📦'
    },
    {
      title: 'Mark as Damaged',
      description: 'Item is damaged and cannot be picked',
      onPress: onMarkDamaged,
      color: '#dc2626',
      icon: '⚠️'
    },
    {
      title: 'Mark as Not Found',
      description: 'Item is not available on shelf',
      onPress: onMarkNotFound,
      color: '#7c2d12',
      icon: '❌'
    },
    {
      title: 'Short Pick',
      description: 'Pick less than required quantity',
      onPress: onShortPick,
      color: '#ea580c',
      icon: '📉'
    }
  ];

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalBackdrop}>
        <TouchableOpacity 
          style={styles.modalBackdrop} 
          activeOpacity={1} 
          onPress={onClose}
        >
          <View style={styles.modalWrapper} onStartShouldSetResponder={() => true}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Product Actions</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>

              {product && (
                <View style={styles.productInfo}>
                  <Text style={styles.productTitle}>{product.pickedQuantity || product.sku}</Text>
                  <Text style={styles.productDetails}>
                    Pending: {product.quantity - product.pickedQuantity} items
                  </Text>
                </View>
              )}

              <View style={styles.actionsContainer}>
                {actions.map((action, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.actionButton}
                    onPress={() => {
                      action.onPress();
                      onClose();
                    }}
                  >
                    <View style={styles.actionContent}>
                      <View style={styles.actionLeft}>
                        <Text style={styles.actionIcon}>{action.icon}</Text>
                        <View style={styles.actionText}>
                          <Text style={[styles.actionTitle, { color: action.color }]}>
                            {action.title}
                          </Text>
                          <Text style={styles.actionDescription}>
                            {action.description}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.actionArrow}>›</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalWrapper: {
    flex: 0,
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: height * 0.7,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#6b7280',
  },
  productInfo: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  productDetails: {
    fontSize: 14,
    color: '#6b7280',
  },
  actionsContainer: {
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  actionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  actionText: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  actionDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  actionArrow: {
    fontSize: 20,
    color: '#9ca3af',
  },
});