// import * as React from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   StatusBar,
//   Modal,
//   Animated,
//   Dimensions,
//   Switch,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import type { StackNavigationProp } from "@react-navigation/stack";
// import type { RootStackParamList } from "../navigation/AppNavigator";
// import { useBarcodeMode } from "../contexts/BarcodeModeContext";

// type NavigationProp = StackNavigationProp<RootStackParamList, "PickingLanding">;

// const { width } = Dimensions.get("window");

// export const PickingLandingScreen: React.FC = () => {
//   const navigation = useNavigation<NavigationProp>();
//   const { barcodeMode, setBarcodeMode } = useBarcodeMode();
//   const [sidebarVisible, setSidebarVisible] = React.useState(false);
//   const slideAnim = React.useRef(new Animated.Value(-width * 0.75)).current;

//   const navigateToB2BPacking = () => {
//     setSidebarVisible(false);
//     navigation.navigate("B2BPacking");
//   };

//   const navigateToPicklists = () => {
//     setSidebarVisible(false);
//     navigation.navigate("B2BPacking");
//   };

//   const openSidebar = () => {
//     setSidebarVisible(true);
//     Animated.timing(slideAnim, {
//       toValue: 0,
//       duration: 300,
//       useNativeDriver: true,
//     }).start();
//   };

//   const closeSidebar = () => {
//     Animated.timing(slideAnim, {
//       toValue: -width * 0.75,
//       duration: 300,
//       useNativeDriver: true,
//     }).start(() => {
//       setSidebarVisible(false);
//     });
//   };

//   const SidebarContent = () => (
//     <Animated.View
//       style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}
//     >
//       {/* Close button */}
//       <TouchableOpacity style={styles.closeButton} onPress={closeSidebar}>
//         <Text style={styles.closeButtonText}>✕</Text>
//       </TouchableOpacity>

//       {/* User info section */}
//       <View style={styles.userSection}>
//         <View style={styles.userAvatar}>
//           <Text style={styles.avatarText}>JW</Text>
//         </View>
//         <View style={styles.userInfo}>
//           <Text style={styles.userEmail}>johnwick@unicommerce.com</Text>
//           <TouchableOpacity>
//             <Text style={styles.dropdownIcon}>⌄</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Barcode Mode Toggle */}
//       <View style={styles.barcodeSection}>
//         <View style={styles.barcodeModeRow}>
//           <View style={styles.barcodeModeLeft}>
//             <Text style={styles.barcodeModeIcon}>📊</Text>
//             <View>
//               <Text style={styles.barcodeModeTitle}>Barcode Mode</Text>
//               <Text style={styles.barcodeModeSubtitle}>
//                 Camera scanning enabled
//               </Text>
//             </View>
//           </View>
//           <Switch
//             value={barcodeMode}
//             onValueChange={setBarcodeMode}
//             trackColor={{ false: "#e5e7eb", true: "#000000" }}
//             thumbColor={barcodeMode ? "#ffffff" : "#f3f4f6"}
//           />
//         </View>
//       </View>

//       {/* Navigation Items */}
//       <View style={styles.navSection}>
//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() => {
//             closeSidebar();
//           }}
//         >
//           <Text style={styles.navIcon}>📦</Text>
//           <Text style={styles.navText}>Picking</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() => {
//             closeSidebar();
//             navigateToPicklists();
//           }}
//         >
//           <Text style={styles.navIcon}>📋</Text>
//           <Text style={styles.navText}>Picklists</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.navItem}>
//           <Text style={styles.navIcon}>🔄</Text>
//           <View style={styles.navTextContainer}>
//             <Text style={styles.navText}>Cycle Count</Text>
//             <View style={styles.comingSoonBadge}>
//               <Text style={styles.comingSoonText}>COMING SOON!</Text>
//             </View>
//           </View>
//         </TouchableOpacity>
//       </View>

//       {/* Bottom section */}
//       <View style={styles.bottomSection}>
//         <TouchableOpacity style={styles.facilitySection}>
//           <View style={styles.facilityInfo}>
//             <Text style={styles.facilityIcon}>🏢</Text>
//             <Text style={styles.facilityText}>Facility_name</Text>
//           </View>
//           <Text style={styles.dropdownIcon}>⌄</Text>
//         </TouchableOpacity>
//       </View>
//     </Animated.View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#ffffff" translucent={false} />

//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity style={styles.hamburgerButton} onPress={openSidebar}>
//           <View style={styles.hamburgerLine} />
//           <View style={styles.hamburgerLine} />
//           <View style={styles.hamburgerLine} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>PICKING</Text>
//         <View style={styles.headerPlaceholder} />
//       </View>

//       {/* Main Content */}
//       <View style={styles.content}>
//         {/* B2B Packing Card */}
//         <TouchableOpacity style={styles.card} onPress={navigateToB2BPacking}>
//           <Text style={styles.cardTitle}>B2B PACKING</Text>
//         </TouchableOpacity>

//         {/* Picklists Card */}
//         <TouchableOpacity style={[styles.card, styles.disabledCard]}>
//           <Text style={[styles.cardTitle, styles.disabledCardTitle]}>
//             PICKLISTS
//           </Text>
//           <View style={styles.comingSoonBadgeCard}>
//             <Text style={styles.comingSoonTextCard}>COMING SOON!</Text>
//           </View>
//         </TouchableOpacity>
//       </View>

//       {/* Sidebar Modal */}
//       {sidebarVisible && (
//         <Modal
//           transparent
//           visible={sidebarVisible}
//           onRequestClose={closeSidebar}
//           animationType="none"
//         >
//           <View style={styles.modalOverlay}>
//             <TouchableOpacity
//               style={styles.modalBackground}
//               onPress={closeSidebar}
//               activeOpacity={1}
//             />
//             <SidebarContent />
//           </View>
//         </Modal>
//       )}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f8f9fa",
//     paddingTop: 0,
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingVertical: 20,
//     paddingTop: 24,
//     backgroundColor: "#ffffff",
//     borderBottomWidth: 1,
//     borderBottomColor: "#e5e7eb",
//     minHeight: 64,
//   },
//   hamburgerButton: {
//     width: 24,
//     height: 24,
//     justifyContent: "space-between",
//   },
//   hamburgerLine: {
//     width: 24,
//     height: 3,
//     backgroundColor: "#000000",
//     borderRadius: 2,
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#000000",
//     letterSpacing: 1,
//   },
//   headerPlaceholder: {
//     width: 24,
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 60,
//     gap: 20,
//   },
//   card: {
//     backgroundColor: "#ffffff",
//     borderRadius: 12,
//     paddingVertical: 60,
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#e5e7eb",
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   disabledCard: {
//     backgroundColor: "#f3f4f6",
//     opacity: 0.7,
//   },
//   cardTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#1f2937",
//     letterSpacing: 1,
//   },
//   disabledCardTitle: {
//     color: "#9ca3af",
//   },
//   comingSoonBadgeCard: {
//     backgroundColor: "#3b82f6",
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     borderRadius: 12,
//     marginTop: 12,
//   },
//   comingSoonTextCard: {
//     color: "#ffffff",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: "rgba(0, 0, 0, 0.5)",
//   },
//   modalBackground: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//   },
//   sidebar: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     bottom: 0,
//     width: width * 0.75,
//     backgroundColor: "#ffffff",
//     paddingTop: 0,
//   },
//   closeButton: {
//     position: "absolute",
//     top: 16,
//     right: 16,
//     zIndex: 1,
//     width: 32,
//     height: 32,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   closeButtonText: {
//     fontSize: 20,
//     color: "#ffffff",
//   },
//   userSection: {
//     backgroundColor: "#374151",
//     paddingHorizontal: 20,
//     paddingTop: 40,
//     paddingBottom: 20,
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   userAvatar: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     backgroundColor: "#9ca3af",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 12,
//   },
//   avatarText: {
//     color: "#ffffff",
//     fontSize: 14,
//     fontWeight: "bold",
//   },
//   userInfo: {
//     flex: 1,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   userEmail: {
//     color: "#ffffff",
//     fontSize: 16,
//   },
//   dropdownIcon: {
//     color: "#ffffff",
//     fontSize: 16,
//   },
//   barcodeSection: {
//     padding: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: "#e5e7eb",
//   },
//   barcodeModeRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   barcodeModeLeft: {
//     flexDirection: "row",
//     alignItems: "center",
//     flex: 1,
//   },
//   barcodeModeIcon: {
//     fontSize: 24,
//     marginRight: 16,
//   },
//   barcodeModeTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#1f2937",
//     marginBottom: 2,
//   },
//   barcodeModeSubtitle: {
//     fontSize: 14,
//     color: "#6b7280",
//   },
//   navSection: {
//     paddingVertical: 20,
//   },
//   navItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//   },
//   navIcon: {
//     fontSize: 24,
//     marginRight: 16,
//     width: 32,
//   },
//   navText: {
//     fontSize: 16,
//     color: "#374151",
//     fontWeight: "500",
//   },
//   navTextContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     flex: 1,
//   },
//   comingSoonBadge: {
//     backgroundColor: "#3b82f6",
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 8,
//     marginLeft: 12,
//   },
//   comingSoonText: {
//     color: "#ffffff",
//     fontSize: 10,
//     fontWeight: "bold",
//   },
//   bottomSection: {
//     marginTop: "auto",
//     borderTopWidth: 1,
//     borderTopColor: "#e5e7eb",
//   },
//   facilitySection: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     backgroundColor: "#374151",
//   },
//   facilityInfo: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   facilityIcon: {
//     fontSize: 20,
//     marginRight: 12,
//   },
//   facilityText: {
//     color: "#ffffff",
//     fontSize: 16,
//   },
// });

import * as React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Modal,
  Animated,
  Dimensions,
  Switch,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

// ✅ Import Redux hooks
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { setBarcodeMode } from "../store/barcodeSlice";

type NavigationProp = StackNavigationProp<RootStackParamList, "PickingLanding">;

const { width } = Dimensions.get("window");

export const PickingLandingScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  // ✅ Redux: replace context with selector + dispatch
  const barcodeMode = useSelector((state: RootState) => state.barcode.barcodeMode);
  const dispatch = useDispatch<AppDispatch>();

  const [sidebarVisible, setSidebarVisible] = React.useState(false);
  const slideAnim = React.useRef(new Animated.Value(-width * 0.75)).current;

  const navigateToB2BPacking = () => {
    setSidebarVisible(false);
    navigation.navigate("B2BPacking");
  };

  const navigateToPicklists = () => {
    setSidebarVisible(false);
    navigation.navigate("B2BPacking");
  };

  const openSidebar = () => {
    setSidebarVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -width * 0.75,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setSidebarVisible(false);
    });
  };

  const SidebarContent = () => (
    <Animated.View
      style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}
    >
      <TouchableOpacity style={styles.closeButton} onPress={closeSidebar}>
        <Text style={styles.closeButtonText}>✕</Text>
      </TouchableOpacity>

      <View style={styles.userSection}>
        <View style={styles.userAvatar}>
          <Text style={styles.avatarText}>JW</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userEmail}>johnwick@unicommerce.com</Text>
          <TouchableOpacity>
            <Text style={styles.dropdownIcon}>⌄</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ✅ Redux: Barcode toggle */}
      <View style={styles.barcodeSection}>
        <View style={styles.barcodeModeRow}>
          <View style={styles.barcodeModeLeft}>
            <Text style={styles.barcodeModeIcon}>📊</Text>
            <View>
              <Text style={styles.barcodeModeTitle}>Barcode Mode</Text>
              <Text style={styles.barcodeModeSubtitle}>
                Camera scanning enabled
              </Text>
            </View>
          </View>
          <Switch
            value={barcodeMode}
            // ✅ Dispatch Redux action instead of setBarcodeMode
            onValueChange={(value) => {
              dispatch(setBarcodeMode(value));
            }}
            trackColor={{ false: "#e5e7eb", true: "#000000" }}
            thumbColor={barcodeMode ? "#ffffff" : "#f3f4f6"}
          />
        </View>
      </View>

      <View style={styles.navSection}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            closeSidebar();
          }}
        >
          <Text style={styles.navIcon}>📦</Text>
          <Text style={styles.navText}>Picking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            closeSidebar();
            navigateToPicklists();
          }}
        >
          <Text style={styles.navIcon}>📋</Text>
          <Text style={styles.navText}>Picklists</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🔄</Text>
          <View style={styles.navTextContainer}>
            <Text style={styles.navText}>Cycle Count</Text>
            <View style={styles.comingSoonBadge}>
              <Text style={styles.comingSoonText}>COMING SOON!</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.facilitySection}>
          <View style={styles.facilityInfo}>
            <Text style={styles.facilityIcon}>🏢</Text>
            <Text style={styles.facilityText}>Facility_name</Text>
          </View>
          <Text style={styles.dropdownIcon}>⌄</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" translucent={false} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.hamburgerButton} onPress={openSidebar}>
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PICKING</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.card} onPress={navigateToB2BPacking}>
          <Text style={styles.cardTitle}>B2B PACKING</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, styles.disabledCard]}>
          <Text style={[styles.cardTitle, styles.disabledCardTitle]}>
            PICKLISTS
          </Text>
          <View style={styles.comingSoonBadgeCard}>
            <Text style={styles.comingSoonTextCard}>COMING SOON!</Text>
          </View>
        </TouchableOpacity>
      </View>

      {sidebarVisible && (
        <Modal
          transparent
          visible={sidebarVisible}
          onRequestClose={closeSidebar}
          animationType="none"
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackground}
              onPress={closeSidebar}
              activeOpacity={1}
            />
            <SidebarContent />
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
};

// ✅ Styles remain the same
const styles = StyleSheet.create({
  // ... (all styles from original file)
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingTop: 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: 24,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    minHeight: 64,
  },
  hamburgerButton: {
    width: 24,
    height: 24,
    justifyContent: "space-between",
  },
  hamburgerLine: {
    width: 24,
    height: 3,
    backgroundColor: "#000000",
    borderRadius: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
    letterSpacing: 1,
  },
  headerPlaceholder: {
    width: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    gap: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingVertical: 60,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  disabledCard: {
    backgroundColor: "#f3f4f6",
    opacity: 0.7,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
    letterSpacing: 1,
  },
  disabledCardTitle: {
    color: "#9ca3af",
  },
  comingSoonBadgeCard: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 12,
  },
  comingSoonTextCard: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sidebar: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    width: width * 0.75,
    backgroundColor: "#ffffff",
    paddingTop: 0,
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 1,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: 20,
    color: "#ffffff",
  },
  userSection: {
    backgroundColor: "#374151",
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#9ca3af",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
  },
  userInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userEmail: {
    color: "#ffffff",
    fontSize: 16,
  },
  dropdownIcon: {
    color: "#ffffff",
    fontSize: 16,
  },
  barcodeSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  barcodeModeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  barcodeModeLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  barcodeModeIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  barcodeModeTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 2,
  },
  barcodeModeSubtitle: {
    fontSize: 14,
    color: "#6b7280",
  },
  navSection: {
    paddingVertical: 20,
  },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  navIcon: {
    fontSize: 24,
    marginRight: 16,
    width: 32,
  },
  navText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
  },
  navTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  comingSoonBadge: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 12,
  },
  comingSoonText: {
    color: "#ffffff",
    fontSize: 10,
    fontWeight: "bold",
  },
  bottomSection: {
    marginTop: "auto",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  facilitySection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#374151",
  },
  facilityInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  facilityIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  facilityText: {
    color: "#ffffff",
    fontSize: 16,
  },

});
