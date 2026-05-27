import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Button from "../components/Button";
import diseaseData from "../data/diseaseData";

export default function ResultScreen({ route, navigation }) {
  const { disease } = route.params;
  const info = diseaseData[disease];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Disease Detected</Text>
      <Text style={styles.disease}>{disease}</Text>

      <Text style={styles.label}>Description:</Text>
      <Text style={styles.text}>{info.description}</Text>

      <Text style={styles.label}>Recommended Fertilizer:</Text>
      <Text style={styles.text}>{info.fertilizer}</Text>

      <Button
        title="Set Fertilizer Reminder"
        onPress={() => navigation.navigate("Reminder")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 10 },
  disease: { fontSize: 22, color: "green", marginBottom: 20 },
  label: { marginTop: 10, fontWeight: "bold" },
  text: { fontSize: 16, marginTop: 5 },
});
