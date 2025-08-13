// Individual picklist detail screen showing shelf locations and items
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   FlatList,
//   StatusBar,
//   Modal,
//   Alert,
// } from 'react-native';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import type { StackNavigationProp } from '@react-navigation/stack';
// import type { RouteProp } from '@react-navigation/native';
// import type { RootStackParamList } from '../navigation/AppNavigator';
// import { useBarcodeMode } from '../contexts/BarcodeModeContext';
// import { useShelves } from '../hooks/useShelves';
// import { Shelf } from '../../shared/schema';

// type NavigationProp = StackNavigationProp<RootStackParamList, 'PicklistDetail'>;
// type RouteProps = RouteProp<RootStackParamList, 'PicklistDetail'>;

// // Mock shelf data
// // const mockShelves: ShelfSection[] = [
// //   { id: '1', code: 'A1-001', level: 1, items: 3 },
// //   { id: '2', code: 'A1-002', level: 1, items: 2 },
// //   { id: '3', code: 'B2-001', level: 2, items: 4 },
// //   { id: '4', code: 'B2-002', level: 2, items: 1 },
// //   { id: '5', code: 'C3-001', level: 3, items: 2 },
// // ];


// export const PicklistDetailScreen: React.FC = () => {
//   const navigation = useNavigation<NavigationProp>();
//   const route = useRoute<RouteProps>();
//   const { picklistCode } = route.params;
//   const { barcodeMode } = useBarcodeMode();
//   const [showSectionDialog, setShowSectionDialog] = useState(false);
//   const { data: shelves = [], isLoading, isError } = useShelves(picklistCode);
// const [sortAZ, setSortAZ] = useState(true);

// const sortedShelves = React.useMemo(() => {
//   return [...shelves].sort((a, b) =>
//     sortAZ
//       ? a.shelfCode.localeCompare(b.shelfCode)
//       : b.shelfCode.localeCompare(a.shelfCode)
//   );
// }, [shelves, sortAZ]);

//   const handleStartPicking = () => {
//     if (barcodeMode) {
//       // Go to tote scanner for barcode mode
//       navigation.navigate('ToteScanner', { id:picklistCode});
//     } else {
//       // Go to shelf selection for input mode
//       navigation.navigate('ShelfSelection', { id: picklistCode });
//     }
//   };

//   const handleSectionPress = () => {
//     setShowSectionDialog(true);
//   };

//   const handleSectionSelect = (section: string) => {
//     Alert.alert('Section Selected', `Selected section: ${section}`);
//     setShowSectionDialog(false);
//   };

//   const toggleSort = () => {
//     setSortAZ(!sortAZ);
//   };

//   const renderShelfItem = ({ item }: { item: Shelf }) => (
//     <View style={styles.shelfCard}>
//       <View style={styles.shelfHeader}>
//         <Text style={styles.shelfCode}>{item.shelfCode}</Text>
//       </View>
//       <View ><Text style={styles.pendingQty}>pendingQty: {item.pendingQty}</Text></View>
//       {/* <Text style={styles.shelfItems}>{item.items} items</Text> */}
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.backButton}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>Picklist {picklistCode}</Text>
//         <View style={styles.placeholder} />
//       </View>

//       {/* Barcode Info */}
//       <View style={styles.barcodeSection}>
//         <Text style={styles.barcodeLabel}>Barcode: {picklistCode}</Text>
//         <Text style={styles.modeLabel}>
//           Mode: {barcodeMode ? 'Scanner' : 'Manual Input'}
//         </Text>
//       </View>

//       {/* Section Controls */}
//       <View style={styles.controls}>
//         <TouchableOpacity 
//           style={styles.sectionButton}
//           onPress={handleSectionPress}
//         >
//           <Text style={styles.sectionButtonText}>Select Section</Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity 
//           style={styles.sortButton}
//           onPress={toggleSort}
//         >
//           <Text style={styles.sortButtonText}>
//             {sortAZ ? 'A-Z' : 'Z-A'}
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Shelves List */}
//       <FlatList
//         data={sortedShelves}
//         renderItem={renderShelfItem}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={styles.listContainer}
//         showsVerticalScrollIndicator={false}
//       />

//       {/* Start Picking Button */}
//       <View style={styles.bottomSection}>
//         <TouchableOpacity 
//           style={styles.startButton}
//           onPress={handleStartPicking}
//         >
//           <Text style={styles.startButtonText}>START PICKING</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Section Selection Modal */}
//       <Modal
//         visible={showSectionDialog}
//         animationType="slide"
//         // presentationStyle="pageSheet"
//         // transparent={true}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContainer}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>Select Section</Text>
//             </View>
            
//             <FlatList
//               data={['Section A', 'Section B', 'Section C', 'Section D']}
//               renderItem={({ item }) => (
//                 <TouchableOpacity 
//                   style={styles.sectionItem}
//                   onPress={() => handleSectionSelect(item)}
//                 >
//                   <Text style={styles.sectionItemText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//               keyExtractor={(item) => item}
//             />
            
//             <View style={styles.modalButtons}>
//               <TouchableOpacity 
//                 style={styles.cancelButton}
//                 onPress={() => setShowSectionDialog(false)}
//               >
//                 <Text style={styles.cancelButtonText}>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity 
//                 style={styles.confirmButton}
//                 onPress={() => setShowSectionDialog(false)}
//               >
//                 <Text style={styles.confirmButtonText}>Confirm</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f9fafb',
//   },
//   header: {
//     backgroundColor: '#ffffff',
//     paddingHorizontal: 16,
//     paddingVertical: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//   },
//   backButton: {
//     fontSize: 16,
//     color: '#2563eb',
//     fontWeight: '600',
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#1f2937',
//   },
//   placeholder: {
//     width: 50,
//   },
//   barcodeSection: {
//     backgroundColor: '#ffffff',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//   },
//   barcodeLabel: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#1f2937',
//     marginBottom: 4,
//   },
//   modeLabel: {
//     fontSize: 14,
//     color: '#6b7280',
//   },
//   controls: {
//     backgroundColor: '#ffffff',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//   },
//   sectionButton: {
//     backgroundColor: '#e5e7eb',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 6,
//   },
//   sectionButtonText: {
//     fontSize: 14,
//     color: '#374151',
//     fontWeight: '500',
//   },
//   sortButton: {
//     backgroundColor: '#e5e7eb',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 6,
//   },
//   sortButtonText: {
//     fontSize: 14,
//     color: '#374151',
//     fontWeight: '500',
//   },
//   listContainer: {
//     padding: 16,
//   },
//   shelfCard: {
//     backgroundColor: '#ffffff',
//     borderRadius: 8,
//     padding: 16,
//     marginBottom: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   shelfHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   shelfCode: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#1f2937',
//   },
//   pendingQty:{
//     fontSize:10,
//     fontWeight:'400'
//   },
//   shelfLevel: {
//     fontSize: 14,
//     color: '#6b7280',
//   },
//   shelfItems: {
//     fontSize: 14,
//     color: '#9ca3af',
//   },
//   bottomSection: {
//     backgroundColor: '#ffffff',
//     paddingHorizontal: 16,
//     paddingVertical: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#e5e7eb',
//   },
//   startButton: {
//     backgroundColor: '#2563eb',
//     paddingVertical: 16,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   startButtonText: {
//     color: '#ffffff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContainer: {
//     backgroundColor: '#ffffff',
//     borderRadius: 12,
//     margin: 20,
//     maxHeight: '80%',
//     width: '90%',
//   },
//   modalHeader: {
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#1f2937',
//     textAlign: 'center',
//   },
//   sectionItem: {
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f3f4f6',
//   },
//   sectionItemText: {
//     fontSize: 16,
//     color: '#374151',
//   },
//   modalButtons: {
//     flexDirection: 'row',
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     gap: 12,
//   },
//   cancelButton: {
//     flex: 1,
//     backgroundColor: '#e5e7eb',
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   cancelButtonText: {
//     fontSize: 16,
//     color: '#374151',
//     fontWeight: '600',
//   },
//   confirmButton: {
//     flex: 1,
//     backgroundColor: '#2563eb',
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   confirmButtonText: {
//     fontSize: 16,
//     color: '#ffffff',
//     fontWeight: '600',
//   },
// });



// // PicklistDetailScreen.tsx
// import React, { useState, useMemo } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   FlatList,
//   StatusBar,
//   Modal,
//   Alert,
// } from 'react-native';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import type { StackNavigationProp } from '@react-navigation/stack';
// import type { RouteProp } from '@react-navigation/native';
// import type { RootStackParamList } from '../navigation/AppNavigator';
// import { useBarcodeMode } from '../contexts/BarcodeModeContext';
// import { useShelves } from '../hooks/useShelves';
// import { Shelf } from '../../shared/schema';

// type NavigationProp = StackNavigationProp<RootStackParamList, 'PicklistDetail'>;
// type RouteProps = RouteProp<RootStackParamList, 'PicklistDetail'>;

// export const PicklistDetailScreen: React.FC = () => {
//   const navigation = useNavigation<NavigationProp>();
//   const route = useRoute<RouteProps>();
//   const { picklistCode } = route.params;
//   const { barcodeMode } = useBarcodeMode();
//   const [showSectionDialog, setShowSectionDialog] = useState(false);
//   const [activeTab, setActiveTab] = useState<'pending' | 'scanned'>('pending');
//   const [sortAZ, setSortAZ] = useState(true);

//   const { data: shelves = [], isLoading, isError } = useShelves(picklistCode);

//   console.log(shelves)

//   // Sort shelves
//   const sortedShelves = useMemo(() => {
//     return [...shelves].sort((a, b) =>
//       sortAZ
//         ? a.shelfCode.localeCompare(b.shelfCode)
//         : b.shelfCode.localeCompare(a.shelfCode)
//     );
//   }, [shelves, sortAZ]);

//   // Filter by tab
//   const pendingShelves = sortedShelves.filter(shelf => shelf.status === 'pending');
//   const scannedShelves = sortedShelves.filter(shelf => shelf.status === 'scanned');
//   const displayShelves = activeTab === 'pending' ? pendingShelves : scannedShelves;

//   const handleStartPicking = () => {
//     if (barcodeMode) {
//       navigation.navigate('ToteScanner', { id: picklistCode });


      
//     } else {
//       navigation.navigate('ShelfSelection', { id: picklistCode });
//     }
//   };

//   const handleSectionPress = () => {
//     setShowSectionDialog(true);
//   };

//   const handleSectionSelect = (section: string) => {
//     Alert.alert('Section Selected', `Selected section: ${section}`);
//     setShowSectionDialog(false);
//   };

//   const toggleSort = () => {
//     setSortAZ(prev => !prev);
//   };

//   const renderShelfItem = ({ item }: { item: Shelf }) => (
//     <View style={styles.shelfCard}>
//       <Text style={styles.shelfCode}>{item.shelfCode}</Text>

//       <View style={styles.shelfStats}>
//         <View style={styles.statItem}>
//           <Text style={styles.statLabel}>SKU Count</Text>
//           <Text style={styles.statValue}>{item.skuCount ?? '-'}</Text>
//         </View>
//         <View style={styles.statItem}>
//           <Text style={styles.statLabel}>Pending Qty</Text>
//           <Text style={styles.statValue}>{item.pendingQty}</Text>
//         </View>
//       </View>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.headerLeft}>
//           <TouchableOpacity style={styles.hamburgerButton}>
//             <View style={styles.hamburgerLine} />
//             <View style={styles.hamburgerLine} />
//             <View style={styles.hamburgerLine} />
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
//             <Text style={styles.backArrow}>←</Text>
//           </TouchableOpacity>
//         </View>

//         <Text style={styles.title}>PL{picklistCode}-WH</Text>

//         <TouchableOpacity style={styles.menuButton}>
//           <Text style={styles.menuDots}>⋮</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Tabs */}
//       <View style={styles.tabsContainer}>
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'pending' && styles.activeTab]}
//           onPress={() => setActiveTab('pending')}
//         >
//           <Text style={[styles.tabText, activeTab === 'pending' && styles.activeTabText]}>
//             Pending Shelf ({pendingShelves.length})
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'scanned' && styles.activeTab]}
//           onPress={() => setActiveTab('scanned')}
//         >
//           <Text style={[styles.tabText, activeTab === 'scanned' && styles.activeTabText]}>
//             Scanned Shelf ({scannedShelves.length})
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Section Controls */}
//       <View style={styles.sectionControls}>
//         <TouchableOpacity onPress={handleSectionPress}>
//           <Text style={styles.sectionLabel}>SECTION</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={toggleSort}>
//           <Text style={styles.shelfCodeSort}>
//             Shelf Code {sortAZ ? 'A-Z' : 'Z-A'}
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Shelves List */}
//       <FlatList
//         data={shelves}
//         renderItem={renderShelfItem}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={styles.listContainer}
//         showsVerticalScrollIndicator={false}
//       />

//       {/* Start Picking Button */}
//       <View style={styles.bottomSection}>
//         <TouchableOpacity
//           style={styles.startButton}
//           onPress={handleStartPicking}
//         >
//           <Text style={styles.startButtonText}>START PICKING</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Section Selection Modal */}
//       <Modal
//         visible={showSectionDialog}
//         animationType="slide"
//         transparent={true}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContainer}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>Select Section</Text>
//             </View>

//             <FlatList
//               data={['Section A', 'Section B', 'Section C', 'Section D']}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.sectionItem}
//                   onPress={() => handleSectionSelect(item)}
//                 >
//                   <Text style={styles.sectionItemText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//               keyExtractor={(item) => item}
//             />

//             <View style={styles.modalButtons}>
//               <TouchableOpacity
//                 style={styles.cancelButton}
//                 onPress={() => setShowSectionDialog(false)}
//               >
//                 <Text style={styles.cancelButtonText}>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={styles.confirmButton}
//                 onPress={() => setShowSectionDialog(false)}
//               >
//                 <Text style={styles.confirmButtonText}>Confirm</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f5f5f5' },
//   header: {
//     backgroundColor: '#ffffff',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//   },
//   headerLeft: { flexDirection: 'row', alignItems: 'center' },
//   hamburgerButton: { width: 24, height: 24, justifyContent: 'space-between', marginRight: 16 },
//   hamburgerLine: { width: 24, height: 3, backgroundColor: '#000000', borderRadius: 2 },
//   backButton: { marginRight: 8 },
//   backArrow: { fontSize: 24, color: '#000000' },
//   title: { fontSize: 18, fontWeight: 'bold', color: '#1f2937' },
//   menuButton: { padding: 8 },
//   menuDots: { fontSize: 20, color: '#000000' },
//   tabsContainer: {
//     backgroundColor: '#ffffff',
//     flexDirection: 'row',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//   },
//   tab: { flex: 1, paddingVertical: 16, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
//   activeTab: { borderBottomColor: '#2563eb' },
//   tabText: { fontSize: 16, color: '#6b7280', fontWeight: '500' },
//   activeTabText: { color: '#2563eb', fontWeight: '600' },
//   sectionControls: {
//     backgroundColor: '#ffffff',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//   },
//   sectionLabel: { fontSize: 14, color: '#6b7280', fontWeight: '600' },
//   shelfCodeSort: { fontSize: 14, color: '#6b7280', fontWeight: '500' },
//   listContainer: { padding: 16 },
//   shelfCard: {
//     backgroundColor: '#ffffff',
//     borderRadius: 8,
//     padding: 16,
//     marginBottom: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   shelfCode: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginBottom: 16 },
//   shelfStats: { flexDirection: 'row', justifyContent: 'space-between' },
//   statItem: { flex: 1 },
//   statLabel: { fontSize: 14, color: '#6b7280', marginBottom: 4 },
//   statValue: { fontSize: 24, fontWeight: 'bold', color: '#1f2937' },
//   bottomSection: {
//     backgroundColor: '#ffffff',
//     paddingHorizontal: 16,
//     paddingVertical: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#e5e7eb',
//   },
//   startButton: { backgroundColor: '#2563eb', paddingVertical: 16, borderRadius: 8, alignItems: 'center' },
//   startButtonText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'center', alignItems: 'center' },
//   modalContainer: { backgroundColor: '#ffffff', borderRadius: 12, margin: 20, maxHeight: '80%', width: '90%' },
//   modalHeader: { paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2937', textAlign: 'center' },
//   sectionItem: { paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
//   sectionItemText: { fontSize: 16, color: '#374151' },
//   modalButtons: { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 16, gap: 12 },
//   cancelButton: { flex: 1, backgroundColor: '#e5e7eb', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
//   cancelButtonText: { fontSize: 16, color: '#374151', fontWeight: '600' },
//   confirmButton: { flex: 1, backgroundColor: '#2563eb', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
//   confirmButtonText: { fontSize: 16, color: '#ffffff', fontWeight: '600' },
// });

// PicklistDetailScreen.tsx
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  FlatList,
  StatusBar,
  Modal,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/AppNavigator';
// ❌ Removed context import
// import { useBarcodeMode } from '../contexts/BarcodeModeContext';
import { useShelves } from '../hooks/useShelves';
import { Shelf } from '../../shared/schema';

// ✅ Redux imports
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

type NavigationProp = StackNavigationProp<RootStackParamList, 'PicklistDetail'>;
type RouteProps = RouteProp<RootStackParamList, 'PicklistDetail'>;

export const PicklistDetailScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { picklistCode } = route.params;

  // ✅ Get barcodeMode from Redux instead of context
  const barcodeMode = useSelector((state: RootState) => state.barcode.barcodeMode);

  const [showSectionDialog, setShowSectionDialog] = useState(false);
  const [activeTab, setActiveTab] = useState<'pending' | 'scanned'>('pending');
  const [sortAZ, setSortAZ] = useState(true);

  const { data: shelves = [], isLoading, isError } = useShelves(picklistCode);

  // Sort shelves (must be declared before any early returns to keep hooks order stable)
  const sortedShelves = useMemo(() => {
    return [...shelves].sort((a, b) =>
      sortAZ
        ? a.shelfCode.localeCompare(b.shelfCode)
        : b.shelfCode.localeCompare(a.shelfCode)
    );
  }, [shelves, sortAZ]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <Text style={{ padding: 16 }}>Loading shelves...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <Text style={{ padding: 16, color: 'red' }}>Failed to load shelves.</Text>
      </SafeAreaView>
    );
  }

  // Filter by tab
  const pendingShelves = sortedShelves.filter(shelf => (shelf.status ?? 'pending') === 'pending');
  const scannedShelves = sortedShelves.filter(shelf => (shelf.status ?? 'pending') === 'scanned');
  const displayShelves = activeTab === 'pending' ? pendingShelves : scannedShelves;

  const handleStartPicking = () => {
    if (barcodeMode) {
      navigation.navigate('ToteScanner', { id: picklistCode });
    } else {
      navigation.navigate('ShelfSelection', { id: picklistCode });
    }
  };

  const handleSectionPress = () => {
    setShowSectionDialog(true);
  };

  const handleSectionSelect = (section: string) => {
    Alert.alert('Section Selected', `Selected section: ${section}`);
    setShowSectionDialog(false);
  };

  const toggleSort = () => {
    setSortAZ(prev => !prev);
  };

  const renderShelfItem = ({ item }: { item: Shelf }) => (
    <View style={styles.shelfCard}>
      <Text style={styles.shelfCode}>{item.shelfCode}</Text>

      <View style={styles.shelfStats}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>SKU Count</Text>
          <Text style={styles.statValue}>{item.skuCount ?? '-'}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Pending Qty</Text>
          <Text style={styles.statValue}>{item.pendingQty}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.hamburgerButton}>
            <View style={styles.hamburgerLine} />
            <View style={styles.hamburgerLine} />
            <View style={styles.hamburgerLine} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{picklistCode}</Text>

        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuDots}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'pending' && styles.activeTab]}
          onPress={() => setActiveTab('pending')}
        >
          <Text style={[styles.tabText, activeTab === 'pending' && styles.activeTabText]}>
            Pending Shelf ({pendingShelves.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'scanned' && styles.activeTab]}
          onPress={() => setActiveTab('scanned')}
        >
          <Text style={[styles.tabText, activeTab === 'scanned' && styles.activeTabText]}>
            Scanned Shelf ({scannedShelves.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Section Controls */}
      <View style={styles.sectionControls}>
        <TouchableOpacity onPress={handleSectionPress}>
          <Text style={styles.sectionLabel}>SECTION</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleSort}>
          <Text style={styles.shelfCodeSort}>
            Shelf Code {sortAZ ? 'A-Z' : 'Z-A'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Shelves List */}
      <FlatList
        data={displayShelves} // ✅ Updated to use filtered & sorted shelves by activeTab
        renderItem={renderShelfItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Start Picking Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStartPicking}
        >
          <Text style={styles.startButtonText}>START PICKING</Text>
        </TouchableOpacity>
      </View>

      {/* Section Selection Modal */}
      <Modal
        visible={showSectionDialog}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Section</Text>
            </View>

            <FlatList
              data={['Section A', 'Section B', 'Section C', 'Section D']}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.sectionItem}
                  onPress={() => handleSectionSelect(item)}
                >
                  <Text style={styles.sectionItemText}>{item}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowSectionDialog(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={() => setShowSectionDialog(false)}
              >
                <Text style={styles.confirmButtonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// ✅ Styles remain unchanged
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  hamburgerButton: { width: 24, height: 24, justifyContent: 'space-between', marginRight: 16 },
  hamburgerLine: { width: 24, height: 3, backgroundColor: '#000000', borderRadius: 2 },
  backButton: { marginRight: 8 },
  backArrow: { fontSize: 24, color: '#000000' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1f2937' },
  menuButton: { padding: 8 },
  menuDots: { fontSize: 20, color: '#000000' },
  tabsContainer: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tab: { flex: 1, paddingVertical: 16, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  activeTab: { borderBottomColor: '#2563eb' },
  tabText: { fontSize: 16, color: '#6b7280', fontWeight: '500' },
  activeTabText: { color: '#2563eb', fontWeight: '600' },
  sectionControls: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  sectionLabel: { fontSize: 14, color: '#6b7280', fontWeight: '600' },
  shelfCodeSort: { fontSize: 14, color: '#6b7280', fontWeight: '500' },
  listContainer: { padding: 16 },
  shelfCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  shelfCode: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginBottom: 16 },
  shelfStats: { flexDirection: 'row', justifyContent: 'space-between' },
  statItem: { flex: 1 },
  statLabel: { fontSize: 14, color: '#6b7280', marginBottom: 4 },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#1f2937' },
  bottomSection: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  startButton: { backgroundColor: '#2563eb', paddingVertical: 16, borderRadius: 8, alignItems: 'center' },
  startButtonText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContainer: { backgroundColor: '#ffffff', borderRadius: 12, margin: 20, maxHeight: '80%', width: '90%' },
  modalHeader: { paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2937', textAlign: 'center' },
  sectionItem: { paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  sectionItemText: { fontSize: 16, color: '#374151' },
  modalButtons: { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 16, gap: 12 },
  cancelButton: { flex: 1, backgroundColor: '#e5e7eb', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  cancelButtonText: { fontSize: 16, color: '#374151', fontWeight: '600' },
  confirmButton: { flex: 1, backgroundColor: '#2563eb', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  confirmButtonText: { fontSize: 16, color: '#ffffff', fontWeight: '600' },
});
