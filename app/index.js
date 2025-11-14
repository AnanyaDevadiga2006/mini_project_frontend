// app/index.js  (LOGIN PAGE)

import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function LoginScreen() {
  const [phone, setPhone] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Arecanut Disease Detection</Text>

      <View style={styles.box}>
        <TextInput
          placeholder="Enter Phone Number"
          keyboardType="numeric"
          value={phone}
          onChangeText={setPhone}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/home")}
        >
          <Text style={styles.btnText}>Login with OTP</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => router.push("/home")} style={styles.arrowBtn}>
        <Text style={styles.arrow}>→</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
    color: "#1B5E20",
  },
  box: {
    width: "85%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#A5D6A7",
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },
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
  arrowBtn: {
    marginTop: 30,
    padding: 12,
    backgroundColor: "#1B5E20",
    borderRadius: 50,
  },
  arrow: {
    fontSize: 26,
    color: "white",
  },
});
