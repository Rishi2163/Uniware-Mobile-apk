// Manual SKU input screen (input mode when barcode is OFF)
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { useQuery } from '@tanstack/react-query';
import { fetchSKUItemsFromShelf } from '../../services/api';
import { SKUItem } from '../../shared/schema';

type NavigationProp = StackNavigationProp<RootStackParamList, 'SKUInput'>;
type RouteProps = RouteProp<RootStackParamList, 'SKUInput'>;

export const SKUInputScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  
  const [skuInput, setSkuInput] = useState('');
  const [quantityInput, setQuantityInput] = useState('');
  const [searchText, setSearchText] = useState('');

  // Get picklistId and shelfCode from route params
  const { id: picklistId, shelfCode } = route.params;

  // Fetch SKU items from API using React Query
  const {
    data: skuItems = [],
    isLoading,
    isError,
  } = useQuery<SKUItem[]>({
    queryKey: ['skuItems', picklistId, shelfCode],
    queryFn: () => fetchSKUItemsFromShelf(picklistId, shelfCode),
    enabled: !!picklistId && !!shelfCode
  });

  // Filter SKU items based on search text
  const filteredSKUItems = useMemo(() => {
    if (!searchText.trim()) return skuItems;
    return skuItems.filter((item: SKUItem) =>
      item.sku.toLowerCase().includes(searchText.toLowerCase()) ||
      item.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [searchText, skuItems]);

  const handleSKUInput = () => {
    if (!skuInput.trim()) {
      Alert.alert('Error', 'Please enter a SKU code');
      return;
    }

    const quantity = parseInt(quantityInput) || 1;
    const foundItem = skuItems.find(item => 
      item.sku.toLowerCase() === skuInput.toLowerCase()
    );

    if (foundItem) {
      // In a real app, you would update the API here
      Alert.alert('Success', `Added ${quantity} of ${foundItem.name}`);
      setSkuInput('');
      setQuantityInput('');
    } else {
      Alert.alert('Error', 'SKU not found in this shelf');
    }
  };

  const handleItemPress = (item: SKUItem) => {
    // In a real app, you would update the picked quantity here
    Alert.alert('Item Selected', `Selected ${item.name} (${item.sku})`);
  };

  const handleComplete = () => {
    const allCompleted = skuItems.every(item => item.pickedQuantity >= item.quantity);
    
    if (allCompleted) {
      Alert.alert(
        'Picking Complete',
        'All items have been picked!',
        [{ text: 'OK', onPress: () => navigation.navigate('PicklistDetail', { picklistCode: picklistId }) }]
      );
    } else {
      Alert.alert('Warning', 'Not all items have been picked. Continue anyway?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => navigation.navigate('PicklistDetail', { picklistCode: picklistId }) }
      ]);
    }
  };

  const renderSKUItem = ({ item }: { item: SKUItem }) => {
    const isCompleted = item.pickedQuantity >= item.quantity;
    
    return (
      <TouchableOpacity 
        style={[styles.skuCard, isCompleted && styles.completedCard]}
        onPress={() => handleItemPress(item)}
      >
        <View style={styles.skuHeader}>
          <View style={styles.skuInfo}>
            <Text style={styles.skuCode}>{item.sku}</Text>
            <Text style={styles.skuName}>{item.name}</Text>
            <Text style={styles.skuDetails}>
              {item.vendor} • {item.color} • ₹{item.mrp}
            </Text>
          </View>
          
          <View style={styles.quantitySection}>
            <Text style={[
              styles.quantityText,
              isCompleted && styles.completedText
            ]}>
              {item.pickedQuantity}/{item.quantity}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading SKU items...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.errorText}>Failed to load SKU items.</Text>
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
        <Text style={styles.title}>SKU Input</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Shelf Info */}
      <View style={styles.shelfInfo}>
        <Text style={styles.shelfLabel}>Shelf: {shelfCode}</Text>
        <Text style={styles.modeLabel}>Manual Input Mode</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search SKU or product name..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Input Section */}
      <View style={styles.inputSection}>
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, styles.skuInputField]}
            placeholder="Enter SKU code..."
            value={skuInput}
            onChangeText={setSkuInput}
            autoCapitalize="characters"
          />
          <TextInput
            style={[styles.input, styles.quantityInputField]}
            placeholder="Qty"
            value={quantityInput}
            onChangeText={setQuantityInput}
            keyboardType="numeric"
          />
        </View>
        
        <TouchableOpacity 
          style={styles.addButton}
          onPress={handleSKUInput}
        >
          <Text style={styles.addButtonText}>Add Item</Text>
        </TouchableOpacity>
      </View>

      {/* Items List */}
      <View style={styles.listSection}>
        <Text style={styles.sectionTitle}>
          Items in {shelfCode} ({filteredSKUItems.length} total)
        </Text>
        
        <FlatList
          data={filteredSKUItems}
          renderItem={renderSKUItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Complete Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity 
          style={styles.completeButton}
          onPress={handleComplete}
        >
          <Text style={styles.completeButtonText}>
            Complete Shelf Picking
          </Text>
        </TouchableOpacity>
      </View>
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
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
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
  placeholder: {
    width: 50,
  },
  shelfInfo: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  shelfLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  modeLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  searchContainer: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  searchInput: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  inputSection: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  skuInputField: {
    flex: 1,
  },
  quantityInputField: {
    width: 80,
  },
  addButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  listSection: {
    flex: 1,
    backgroundColor: '#ffffff',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  listContainer: {
    padding: 16,
  },
  skuCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  completedCard: {
    backgroundColor: '#f0fdf4',
    borderColor: '#22c55e',
  },
  skuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  skuInfo: {
    flex: 1,
  },
  skuCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  skuName: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 2,
  },
  skuDetails: {
    fontSize: 12,
    color: '#6b7280',
  },
  quantitySection: {
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
  },
  completedText: {
    color: '#22c55e',
  },
  bottomSection: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  completeButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  completeButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
