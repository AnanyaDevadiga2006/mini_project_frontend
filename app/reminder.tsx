// app/reminder.tsx
import { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView 
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Reminder } from "../types"; // Import the type

const REMINDER_KEY = "active_reminders";

export default function ReminderScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ disease?: string, details?: string }>();
  
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [status, setStatus] = useState<string>("");

  // Function to load all reminders
  const loadReminders = async () => {
    try {
      const remindersJson = await AsyncStorage.getItem(REMINDER_KEY);
      setReminders(remindersJson ? JSON.parse(remindersJson) : []);
    } catch (e) {
      console.log("Error loading reminders", e);
    }
  };

  // Load reminders when the screen first opens
  useEffect(() => {
    loadReminders();
  }, []);

  // -----------------------------------------------------------------
  // ⬇️ THIS IS THE CORRECT, VERIFIED useEffect TO ADD A NEW REMINDER ⬇️
  // -----------------------------------------------------------------
  useEffect(() => {
    // This 'if' guard checks that params are real strings
    if (params.disease&&params.details) {
      
      const addReminder = async () => {
        try {
          // Because of the 'if' check, TypeScript knows
          // these are 'string' and the error is fixed.
          const newReminder: Reminder = {
            id: Date.now().toString(),
            disease: params.disease as string,
            details: params.details as string,
          };

          const remindersJson = await AsyncStorage.getItem(REMINDER_KEY);
          const existingReminders: Reminder[] = remindersJson ? JSON.parse(remindersJson) : [];

          const updatedReminders = [newReminder, ...existingReminders];
          await AsyncStorage.setItem(REMINDER_KEY, JSON.stringify(updatedReminders));
          
          setReminders(updatedReminders);
          setStatus(`Reminder for ${params.disease} added!`);
          setTimeout(() => setStatus(""), 3000);
          
          // Clear params so it doesn't run again
          router.setParams({ disease: '', details: '' });

        } catch (e) {
          console.log("Error saving reminder", e);
          setStatus("Error saving reminder");
        }
      };

      addReminder();
    }
  }, [params.disease, params.details]); // Dependency array

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity style={styles.backCircle} onPress={() => router.replace("/home")}>
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Fertilizer Reminders</Text>
      
      {status ? <Text style={styles.status}>{status}</Text> : null}

      <ScrollView contentContainerStyle={styles.content}>
        {reminders.length === 0 ? (
          <Text style={styles.text}>No active reminders.</Text>
        ) : (
          reminders.map((item) => (
            <View key={item.id} style={styles.reminderCard}>
              <Text style={styles.bullet}>• {item.disease}</Text>
              <Text style={styles.details}>{item.details}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

// ... (Your styles)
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
    fontSize: 16,
    fontWeight: "600",
    color: "#2E7D32",
  },
  reminderCard: {
    backgroundColor: "#FFFDE7",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },
  details: {
    fontSize: 15,
    color: "#333",
    marginTop: 4,
    marginLeft: 16,
  },
  status: {
    fontSize: 15,
    color: "#1B5E20",
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "bold",
  }
});