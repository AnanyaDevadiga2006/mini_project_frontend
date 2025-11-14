// app/history.js
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const dummyHistory = [
  { id: 1, disease: "Koleroga (Mahali)", date: "2025-08-12" },
  { id: 2, disease: "Yellow Leaf Disease", date: "2025-08-13" },
  { id: 3, disease: "Stem Bleeding", date: "2025-08-14" },
];

export default function History() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity style={styles.backCircle} onPress={() => router.replace("/home")}>
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Scan History</Text>

      <ScrollView contentContainerStyle={styles.list}>
        {dummyHistory.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.disease}>{item.disease}</Text>
            <Text style={styles.date}>Scanned on {item.date}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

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
