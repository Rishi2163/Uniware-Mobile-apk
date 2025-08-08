import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Dimensions,
  Modal,
} from 'react-native';
import { SKUItem } from '../../shared/schema';

const { height } = Dimensions.get('window');

interface BulkPickModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSubmit: (quantity: number, inventoryType: string) => void;
  product: SKUItem | null;
}

export const BulkPickModal: React.FC<BulkPickModalProps> = ({
  isVisible,
  onClose,
  onSubmit,
  product
}) => {
  const [quantity, setQuantity] = useState('1');
  const [inventoryType, setInventoryType] = useState('Good');

  const handleSubmit = () => {
    const qty = parseInt(quantity, 10);
    if (qty > 0 && product) {
      const maxQty = product.quantity - product.pickedQuantity;
      const finalQty = Math.min(qty, maxQty);
      onSubmit(finalQty, inventoryType);
      setQuantity('1');
      setInventoryType('Good');
    }
  };

  const maxQuantity = product ? product.quantity - product.pickedQuantity : 0;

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
                <Text style={styles.modalTitle}>Pick in Bulk</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>

              {product && (
                <View style={styles.productInfo}>
                  <Text style={styles.productTitle}>{product.name || product.name}</Text>
                  <Text style={styles.productDetails}>
                    Available: {maxQuantity} items
                  </Text>
                </View>
              )}

              <View style={styles.inputSection}>
                <Text style={styles.label}>Quantity to Pick</Text>
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => {
                      const current = parseInt(quantity, 10) || 0;
                      if (current > 1) {
                        setQuantity((current - 1).toString());
                      }
                    }}
                  >
                    <Text style={styles.quantityButtonText}>-</Text>
                  </TouchableOpacity>
                  
                  <TextInput
                    style={styles.quantityInput}
                    value={quantity}
                    onChangeText={setQuantity}
                    keyboardType="numeric"
                    selectTextOnFocus
                  />
                  
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => {
                      const current = parseInt(quantity, 10) || 0;
                      if (current < maxQuantity) {
                        setQuantity((current + 1).toString());
                      }
                    }}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.inputSection}>
                <Text style={styles.label}>Inventory Type</Text>
                <View style={styles.inventoryTypes}>
                  {['Good', 'Damaged'].map((type) => (
                    <TouchableOpacity
                      key={type}
                      style={[
                        styles.inventoryButton,
                        inventoryType === type && styles.selectedInventoryButton
                      ]}
                      onPress={() => setInventoryType(type)}
                    >
                      <Text style={[
                        styles.inventoryButtonText,
                        inventoryType === type && styles.selectedInventoryButtonText
                      ]}>
                        {type}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                  <Text style={styles.submitButtonText}>Pick Items</Text>
                </TouchableOpacity>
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
  inputSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
  },
  quantityInput: {
    width: 80,
    height: 50,
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 20,
  },
  inventoryTypes: {
    flexDirection: 'row',
    gap: 12,
  },
  inventoryButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedInventoryButton: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  inventoryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
  selectedInventoryButtonText: {
    color: '#2563eb',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
  submitButton: {
    flex: 1,
    paddingVertical: 16,
    backgroundColor: '#2563eb',
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});
