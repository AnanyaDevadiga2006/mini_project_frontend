// app/result.tsx
import { useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image 
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import diseaseData from "../data/diseaseData";
import { ScanHistory, DiseaseData } from "../types"; // Import types

// Key for AsyncStorage
const HISTORY_KEY = "scan_history";

export default function Result() {
  // Add type for the search parameters
  const { disease } = useLocalSearchParams<{ disease?: string }>();
  const router = useRouter();
  
  // Ensure 'name' is a valid key, default to "Unknown"
  const name = disease && (disease in diseaseData) ? disease : "Unknown";

  // Type-safe data access
  const typedDiseaseData: DiseaseData = diseaseData;
  const info = typedDiseaseData[name];

  // -----------------------------------------------------------------
  // ⬇️ LOGIC ADDED: Save to History ⬇️
  // -----------------------------------------------------------------
  useEffect(() => {
    // Only save if it's a valid, known disease
    if (name && name !== "Unknown") {
      const saveScan = async () => {
        try {
          // 1. Create the new scan object
          const newScan: ScanHistory = {
            id: Date.now().toString(),
            disease: name,
            date: new Date().toISOString().split("T")[0], // YYYY-MM-DD
          };

          // 2. Get existing history
          const historyJson = await AsyncStorage.getItem(HISTORY_KEY);
          const history: ScanHistory[] = historyJson ? JSON.parse(historyJson) : [];

          // 3. Add new scan to the top (unshift) and save
          history.unshift(newScan);
          await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history));

        } catch (e) {
          console.log("Error saving scan to history", e);
        }
      };
      
      saveScan();
    }
  }, [name]); // This effect runs once when 'name' is set


  // -----------------------------------------------------------------
  // ⬇️ LOGIC ADDED: Handle "Add Reminder" button press ⬇️
  // -----------------------------------------------------------------
  const handleAddReminder = () => {
    router.push({
      pathname: "/reminder",
      params: { 
        disease: name, 
        details: info.reminderInfo // Pass the reminder text
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Predicted Disease</Text>
      <Text style={styles.disease}>{name}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Reason</Text>
        <Text style={styles.text}>{info.reason}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.text}>{info.description}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Fertilizer Suggested</Text>
        <Text style={styles.text}>{info.fertilizer}</Text>
      </View>

      {/* ⬇️ LOGIC ADDED: Show product image (if it exists) ⬇️ */}
      {info.productImage ? (
        <View style={styles.card}>
          <Text style={styles.label}>Recommended Product</Text>
          <Image source={info.productImage} style={styles.productImage} />
        </View>
      ) : null}
      
      {/* ⬇️ LOGIC ADDED: "Add Reminder" Button ⬇️ */}
      <TouchableOpacity style={styles.reminderButton} onPress={handleAddReminder}>
        <Text style={styles.reminderButtonText}>Set Reminder for This</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E8F5E9", padding: 16 },
  back: { fontSize: 18, marginBottom: 10 },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 6,
  },
  disease: {
    fontSize: 20,
    textAlign: "center",
    color: "#2E7D32",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FFFDE7",
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
    elevation: 3,
  },
  label: { fontSize: 16, fontWeight: "bold" },
  text: { marginTop: 6, fontSize: 15, lineHeight: 21 },
  // Style for the new product image
  productImage: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    marginTop: 10,
    borderRadius: 10,
  },
  // Style for the new reminder button
  reminderButton: {
    backgroundColor: "#2E7D32",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 40,
    elevation: 4,
  },
  reminderButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },backCircle: {
    position: "absolute",
    top: 40,
    left: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    zIndex: 10,
  },
});