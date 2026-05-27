import React, { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, Alert } from "react-native";
import Button from "../components/Button";
import * as Notifications from "expo-notifications";

export default function ReminderScreen() {
  const [age, setAge] = useState("");

  useEffect(() => {
    Notifications.requestPermissionsAsync();
  }, []);

  const setReminder = async () => {
    if (!age) {
      Alert.alert("Enter tree age in months");
      return;
    }

    let trigger = new Date();
    trigger.setMonth(trigger.getMonth() + 3); // next fertilizer date

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Fertilizer Reminder 🌿",
        body: "It is time to apply fertilizer to your Arecanut trees!",
      },
      trigger,
    });

    Alert.alert("Reminder set!", "You will be notified on the next due date.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set Fertilizer Reminder</Text>

      <Text>Tree Age (months)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Button title="Set Reminder" onPress={setReminder} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        borderRadius: 8,
        marginVertical: 10,
      },
});
