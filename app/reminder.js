// app/reminder.js
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Reminder() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity style={styles.backCircle} onPress={() => router.replace("/home")}>
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Fertilizer Reminder</Text>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.text}>
          For the predicted disease, you can set a reminder pattern like:
        </Text>
        <Text style={styles.bullet}>• Apply recommended fertilizer once a week.</Text>
        <Text style={styles.bullet}>• Get notified at the start of monsoon season.</Text>
        <Text style={styles.bullet}>• Schedule reminders based on tree age (1–3 years, 4–7 years, etc.).</Text>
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
  content: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
    color: "#2E7D32",
  },
  bullet: {
    fontSize: 15,
    marginBottom: 8,
  },
});
