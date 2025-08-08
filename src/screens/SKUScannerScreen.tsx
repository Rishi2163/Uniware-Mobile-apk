import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  Alert,
  Dimensions,
  Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { CameraCapture } from '../components/CameraCapture';
import { BulkPickModal } from '../components/BulkPickModal';
import { ProductActionsModal } from '../components/ProductActionsModal';
import { ShelfEmptyAlert } from '../components/ShelfEmptyAlert';
import { SKUItem } from '../../shared/schema';
import { useSkus } from '../hooks/useSkus';

const { height, width } = Dimensions.get('window');

type NavigationProp = StackNavigationProp<RootStackParamList, 'SKUScanner'>;
type RouteProps = RouteProp<RootStackParamList, 'SKUScanner'>;

export const SKUScannerScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const [activeTab, setActiveTab] = useState<'pending' | 'scanned'>('pending');
  const [showCamera, setShowCamera] = useState(true);
  const [showBulkPickModal, setShowBulkPickModal] = useState(false);
  const [showActionsModal, setShowActionsModal] = useState(false);
  const [showShelfEmptyAlert, setShowShelfEmptyAlert] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<SKUItem | null>(null);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const { id, shelfId } = route.params;
  const { data: Skus = [], isLoading, isError } = useSkus(id, shelfId);

  const [localItems, setLocalItems] = useState<SKUItem[] | null>(null);
  const items = useMemo(() => {
    return localItems ?? Skus;
  }, [Skus, localItems]);

  // Update local items when Skus change
  useEffect(() => {
    if (Skus.length > 0 && !localItems) {
      setLocalItems(Skus);
    }
  }, [Skus, localItems]);

  // Derived filtered lists
  const pendingItems = useMemo(() => {
    return items.filter(item => item.pickedQuantity < item.quantity);
  }, [items]);

  const scannedItems = useMemo(() => {
    return items.filter(item => item.pickedQuantity > 0);
  }, [items]);

  const handleBarcodeScanned = (data: string) => {
    if (isScanning) return;
    
    setIsScanning(true);
    
    // Find matching item and increment scanned quantity
    const updatedItems = items.map(item => {
      if (item.sku === data && item.pickedQuantity < item.quantity) {
        return { ...item, pickedQuantity: item.pickedQuantity + 1 };
      }
      return item;
    });

    setLocalItems(updatedItems);

    // Check if all items are completed
    const allCompleted = updatedItems.every(item => item.pickedQuantity >= item.quantity);
    if (allCompleted) {
      setTimeout(() => setShowShelfEmptyAlert(true), 500);
    }

    // Reset scanning after delay
    setTimeout(() => {
      setIsScanning(false);
    }, 1500);
  };

  const handleItemPress = (item: SKUItem) => {
    if (activeTab === 'scanned' && item.pickedQuantity > 0) {
      // Reverse scan: move one unit back to pending
      const updatedItems = items.map(i => {
        if (i.id === item.id) {
          return { ...i, pickedQuantity: Math.max(0, i.pickedQuantity - 1) };
        }
        return i;
      });
      setLocalItems(updatedItems);
    } else if (activeTab === 'pending' && item.pickedQuantity < item.quantity) {
      // Quick pick one item
      const updatedItems = items.map(i => {
        if (i.id === item.id) {
          const newPickedQuantity = Math.min(i.pickedQuantity + 1, i.quantity);
          return { ...i, pickedQuantity: newPickedQuantity };
        }
        return i;
      });
      
      setLocalItems(updatedItems);
      
      // Check if all items are completed
      const allCompleted = updatedItems.every(item => item.pickedQuantity >= item.quantity);
      if (allCompleted) {
        setTimeout(() => setShowShelfEmptyAlert(true), 500);
      }
    }
  };

  const handleQuantityAction = (product: SKUItem) => {
    setSelectedProduct(product);
    setShowActionsModal(true);
  };

  const handlePickInBulk = () => {
    setShowActionsModal(false);
    setShowBulkPickModal(true);
  };

  const handleMarkDamaged = () => {
    if (!selectedProduct) return;
    const updatedItems = items.map(item => 
      item.id === selectedProduct.id ? { ...item, status: "DAMAGED" as const } : item
    );
    setLocalItems(updatedItems);
    setShowActionsModal(false);
  };

  const handleMarkNotFound = () => {
    if (!selectedProduct) return;
    // For now, just close the modal - could implement special handling
    setShowActionsModal(false);
  };

  const handleShortPick = () => {
    if (!selectedProduct) return;
    // For now, just close the modal - could implement special handling
    setShowActionsModal(false);
  };

  const handleBulkPickSubmit = (quantity: number, inventoryType: string) => {
    if (!selectedProduct) return;
    
    const updatedItems = items.map(item => {
      if (item.id === selectedProduct.id) {
        const newPickedQuantity = Math.min(item.pickedQuantity + quantity, item.quantity);
        return { 
          ...item, 
          pickedQuantity: newPickedQuantity,
          status: inventoryType === 'Damaged' ? 'DAMAGED' : 'GOOD'
        };
      }
      return item;
    });
    
    setLocalItems(updatedItems);
    setShowBulkPickModal(false);
    
    // Check if all items are completed
    const allCompleted = updatedItems.every(item => item.pickedQuantity >= item.quantity);
    if (allCompleted) {
      setTimeout(() => setShowShelfEmptyAlert(true), 500);
    }
  };

  const handleShelfEmptyConfirm = () => {
    setShowShelfEmptyAlert(false);
    navigation.goBack();
  };

  const handleCameraCapture = (imageUri: string) => {
    setCapturedImages(prev => [...prev, imageUri]);
  };

  const getShoeColor = (title: string) => {
    if (title?.includes('Red')) return { start: '#dc2626', end: '#b91c1c', bg: '#fef2f2', accent: '#dc2626' };
    if (title?.includes('Blue')) return { start: '#2563eb', end: '#1d4ed8', bg: '#eff6ff', accent: '#2563eb' };
    if (title?.includes('Yellow')) return { start: '#eab308', end: '#ca8a04', bg: '#fefce8', accent: '#eab308' };
    return { start: '#1f2937', end: '#111827', bg: '#f9fafb', accent: '#1f2937' };
  };

  const renderProductCard = ({ item }: { item: SKUItem }) => {
    const isCompleted = item.pickedQuantity >= item.quantity;
    const isScannedView = activeTab === 'scanned';
    const pendingQty = item.quantity - item.pickedQuantity;
    const colors = getShoeColor(item.name|| '');

    return (
      <TouchableOpacity
        style={[
          styles.productCard,
          isCompleted && styles.completedCard,
          isScannedView && styles.scannedCard,
          item.isPicking && styles.pickingCard
        ]}
        onPress={() => handleItemPress(item)}
        disabled={activeTab === 'pending' && isCompleted}
      >
        {/* Status Badge and Quantity Button */}
        <View style={styles.productHeader}>
          {item.isPicking && (
            <View style={styles.pickingBadge}>
              <Text style={styles.pickingBadgeText}>• PICKING</Text>
            </View>
          )}
          <View style={styles.spacer} />
          {/* Always show quantity button for pending items */}
          {activeTab === 'pending' && pendingQty > 0 && (
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={(e) => {
                e.stopPropagation();
                handleQuantityAction(item);
              }}
            >
              <Text style={styles.quantityButtonText}>{pendingQty}</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.productInfo}>
          <Text style={styles.productTitle} numberOfLines={2}>
            {item.name || item.sku}
          </Text>
          <Text style={styles.productSku}>{item.sku}</Text>
        </View>

        <View style={styles.productDetails}>
          {/* Product Image/Color indicator */}
          <View style={[styles.productImage, { backgroundColor: colors.bg }]}>
            <View style={[styles.colorIndicator, { backgroundColor: colors.accent }]} />
          </View>

          <View style={styles.productMeta}>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Batch:</Text>
              <Text style={styles.metaValue}>{item.vendor || 'N/A'}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Expiry:</Text>
              <Text style={styles.metaValue}>{item.mfgDate || 'N/A'}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Cost:</Text>
              <Text style={styles.metaValue}>₹{item.mrp}</Text>
            </View>
          </View>

          <View style={styles.statusSection}>
            <View style={[
              styles.statusIndicator,
              { backgroundColor: item.status === 'GOOD' ? '#22c55e' : '#ef4444' }
            ]}>
              <Text style={styles.statusText}>
                {item.status === 'GOOD' ? 'GOOD' : 'DAMAGED'}
              </Text>
            </View>
            <Text style={styles.quantityText}>
              {item.pickedQuantity}/{item.quantity}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading SKUs...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error loading SKUs</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>SKU Scanner</Text>
        <TouchableOpacity onPress={() => setShowCamera(!showCamera)}>
          <Text style={styles.toggleButton}>📷</Text>
        </TouchableOpacity>
      </View>

      {/* Camera Section */}
      {showCamera && (
        <View style={styles.cameraSection}>
          <CameraCapture
            mode="barcode"
            onScan={handleBarcodeScanned}
            onCapture={handleCameraCapture}
            overlayText="Scan product barcode"
          />
          {isScanning && (
            <View style={styles.scanningOverlay}>
              <Text style={styles.scanningText}>Processing scan...</Text>
            </View>
          )}
        </View>
      )}

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'pending' && styles.activeTab]}
          onPress={() => setActiveTab('pending')}
        >
          <Text style={[styles.tabText, activeTab === 'pending' && styles.activeTabText]}>
            Pending ({pendingItems.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'scanned' && styles.activeTab]}
          onPress={() => setActiveTab('scanned')}
        >
          <Text style={[styles.tabText, activeTab === 'scanned' && styles.activeTabText]}>
            Scanned ({scannedItems.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <FlatList
        data={activeTab === 'pending' ? pendingItems : scannedItems}
        renderItem={renderProductCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {activeTab === 'pending' ? 'No pending items' : 'No scanned items'}
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Modals */}
      <BulkPickModal
        isVisible={showBulkPickModal}
        onClose={() => setShowBulkPickModal(false)}
        onSubmit={handleBulkPickSubmit}
        product={selectedProduct}
      />

      <ProductActionsModal
        isVisible={showActionsModal}
        onClose={() => setShowActionsModal(false)}
        onPickInBulk={handlePickInBulk}
        onMarkDamaged={handleMarkDamaged}
        onMarkNotFound={handleMarkNotFound}
        onShortPick={handleShortPick}
        product={selectedProduct}
      />

      <ShelfEmptyAlert
        isVisible={showShelfEmptyAlert}
        onConfirm={handleShelfEmptyConfirm}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6b7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#ef4444',
    textAlign: 'center',
    marginBottom: 20,
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    fontSize: 16,
    color: '#2563eb',
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  toggleButton: {
    fontSize: 20,
  },
  cameraSection: {
    height: 200,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  scanningOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanningText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  tabContainer: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#2563eb',
  },
  tabText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#2563eb',
    fontWeight: '600',
  },
  listContainer: {
    padding: 16,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  productCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  completedCard: {
    backgroundColor: '#f0fdf4',
    borderColor: '#22c55e',
  },
  scannedCard: {
    backgroundColor: '#fefce8',
    borderColor: '#eab308',
  },
  pickingCard: {
    backgroundColor: '#eff6ff',
    borderColor: '#2563eb',
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  pickingBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  pickingBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#166534',
  },
  spacer: {
    flex: 1,
  },
  quantityButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  quantityButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  productInfo: {
    marginBottom: 16,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
    lineHeight: 22,
  },
  productSku: {
    fontSize: 12,
    color: '#6b7280',
  },
  productDetails: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorIndicator: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  productMeta: {
    flex: 1,
    gap: 4,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  metaValue: {
    fontSize: 12,
    color: '#1f2937',
    fontWeight: '600',
  },
  statusSection: {
    alignItems: 'flex-end',
    gap: 8,
  },
  statusIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'white',
  },
  quantityText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
  },
});
