// app/history.tsx
import { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView 
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScanHistory } from "../types"; // Import the type

// Key for AsyncStorage
const HISTORY_KEY = "scan_history";

// Dummy data is no longer needed
// const dummyHistory = [ ... ];

export default function History() {
  const router = useRouter();
  
  // -----------------------------------------------------------------
  // ⬇️ LOGIC ADDED: State for storing history ⬇️
  // -----------------------------------------------------------------
  const [history, setHistory] = useState<ScanHistory[]>([]);

  // -----------------------------------------------------------------
  // ⬇️ LOGIC ADDED: Load history from storage on mount ⬇️
  // -----------------------------------------------------------------
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const historyJson = await AsyncStorage.getItem(HISTORY_KEY);
        setHistory(historyJson ? JSON.parse(historyJson) : []);
      } catch (e) {
        console.log("Error loading history", e);
      }
    };
    
    loadHistory();
  }, []);

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity style={styles.backCircle} onPress={() => router.replace("/home")}>
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Scan History</Text>

      {/* The ScrollView now maps over the 'history' state variable
        instead of 'dummyHistory'
      */}
      <ScrollView contentContainerStyle={styles.list}>
        {history.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.disease}>No history found.</Text>
            <Text style={styles.date}>Scans will appear here after you use the scanner.</Text>
          </View>
        ) : (
          history.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.disease}>{item.disease}</Text>
              <Text style={styles.date}>Scanned on {item.date}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

// ... (Styles from app/history.js)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    paddingTop: 70,
    paddingHorizontal: 18,
  },
  backCircle: {
    position: "absolute",
    top: 24,
    left: 16,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#1B5E20",
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  disease: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2E7D32",
  },
  date: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
});