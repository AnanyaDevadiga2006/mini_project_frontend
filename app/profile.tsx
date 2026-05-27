// app/profile.tsx
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FarmerProfile } from "../types"; // Import the type

const STORAGE_KEY = "farmer_profile";

export default function Profile() {
  const router = useRouter();
  // -----------------------------------------------------------------
  // ⬇️ LOGIC ADDED: Explicitly type 'useState' hooks ⬇️
  // -----------------------------------------------------------------
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  // Load saved profile on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          // -----------------------------------------------------------------
          // ⬇️ LOGIC ADDED: Parse JSON with the FarmerProfile type ⬇️
          // -----------------------------------------------------------------
          const data = JSON.parse(json) as FarmerProfile;
          setName(data.name || "");
          setPhone(data.phone || "");
          setAddress(data.address || "");
        }
      } catch (e) {
        console.log("Error loading profile", e);
      }
    };
    loadProfile();
  }, []);

  const handleSave = async () => {
    try {
      // -----------------------------------------------------------------
      // ⬇️ LOGIC ADDED: Create a typed data object ⬇️
      // -----------------------------------------------------------------
      const data: FarmerProfile = { name, phone, address };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStatus("Profile saved!");
      setTimeout(() => setStatus(""), 2000);
    } catch (e) {
      console.log("Error saving profile", e);
      setStatus("Error saving profile");
    }
  };

  return (
    <View style={styles.container}>
      {/* Big green back button */}
      <TouchableOpacity
        style={styles.backCircle}
        onPress={() => router.replace("/home")}
      >
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Farmer Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Farmer name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="Phone number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Village, Taluk, District"
          multiline
          value={address}
          onChangeText={setAddress}
        />

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>Save Profile</Text>
        </TouchableOpacity>

        {status ? <Text style={styles.status}>{status}</Text> : null}
      </View>
    </View>
  );
}

// ... (Styles from app/profile.js)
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
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 18,
    color: "#1B5E20",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
  },
  label: {
    fontSize: 15,
    color: "#1B5E20",
    marginTop: 10,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#A5D6A7",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
  },
  saveBtn: {
    marginTop: 20,
    backgroundColor: "#2E7D32",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  saveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  status: {
    marginTop: 8,
    fontSize: 14,
    color: "#1B5E20",
    textAlign: "center",
  },
});