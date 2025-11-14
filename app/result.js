// app/result.js
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import diseaseData from "../data/diseaseData";

export default function Result() {
  const { disease } = useLocalSearchParams();
  const router = useRouter();
  const name = disease || "Unknown";

  const info = diseaseData[name] || {
    reason: "No reason available.",
    description: "No description available.",
    fertilizer: "No fertilizer recommendation.",
    reminder: "",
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

      {info.reminder ? (
        <View style={styles.card}>
          <Text style={styles.label}>Reminder</Text>
          <Text style={styles.text}>{info.reminder}</Text>
        </View>
      ) : null}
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
});
