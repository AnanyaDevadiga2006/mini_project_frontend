// app/index.tsx (LOGIN PAGE)
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Button from "../components/Button"; // Assuming you have this component

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [stage, setStage] = useState<"phone" | "otp">("phone");

  const sendOtp = () => {
    if (phone.length !== 10) {
      Alert.alert("Invalid", "Enter a valid 10-digit mobile number.");
      return;
    }
    Alert.alert("OTP Sent", "Use OTP: 123456 (demo).");
    setStage("otp");
  };

  const verifyOtp = async () => {
    if (otp !== "123456") {
      Alert.alert("Incorrect OTP", "Please enter correct OTP.");
      return;
    }
    await AsyncStorage.setItem("loggedIn", "yes");
    router.replace("/home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Arecanut Disease Detection App</Text>

      {stage === "phone" ? (
        <>
          <Text style={styles.label}>Login through OTP (enter fake mobile number)</Text>
          <TextInput
            style={styles.input}
            keyboardType="phone-pad"
            maxLength={10}
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter mobile number"
          />
          <Button title="Send OTP" onPress={sendOtp} />
        </>
      ) : (
        <>
          <Text style={styles.label}>Enter OTP (enter: 123456)</Text>
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            maxLength={6}
            value={otp}
            onChangeText={setOtp}
            placeholder="6 digit OTP"
          />
          <Button title="Verify & Continue" onPress={verifyOtp} />
        </>
      )}

      {/* This 'Button' component isn't defined in your files, 
          so I'm adding a fallback style for it. 
          You should create 'components/Button.tsx' */}
    </View>
  );
}

// Remove fallback Button logic to avoid import conflicts.


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 40,
    fontWeight: "bold",
    color: "#1B5E20",
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: "#1B5E20",
  },
  input: {
    borderWidth: 1,
    borderColor: "#A5D6A7",
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    backgroundColor: "white",
    fontSize: 16,
  },
  // Styles for the fallback button
  button: {
    backgroundColor: "#2E7D32",
    padding: 14,
    borderRadius: 12,
  },
  btnText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
});