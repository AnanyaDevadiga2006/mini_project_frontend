// app/scan.js
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Scan() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      
      {/* BIG BACK BUTTON – STYLE B (circle) */}
      <TouchableOpacity style={styles.backCircle} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="white" />
      </TouchableOpacity>

      <Text style={styles.title}>Scanning the image</Text>

      <View style={styles.previewBox}>
        <Text style={styles.previewText}>[ Here camera preview / image will appear ]</Text>
      </View>

      <TouchableOpacity style={styles.openBtn}>
        <Text style={styles.openText}>Open Camera</Text>
      </TouchableOpacity>

      {/* NEXT ARROW */}
      <TouchableOpacity
        style={styles.nextArrow}
        onPress={() => router.push("/result")}
      >
        <Ionicons name="arrow-forward" size={26} color="#2E7D32" />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E8F5E9", padding: 20 },

  backCircle: {
    position: "absolute",
    top: 20,
    left: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    zIndex: 10,
  },

  title: {
    marginTop: 80,
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1B5E20",
  },

  previewBox: {
    marginTop: 40,
    borderWidth: 2,
    borderColor: "#9CCC65",
    borderStyle: "dashed",
    borderRadius: 20,
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffffaa",
  },

  previewText: {
    color: "#666",
    fontSize: 14,
  },

  openBtn: {
    marginTop: 30,
    backgroundColor: "#2E7D32",
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignSelf: "center",
  },

  openText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  nextArrow: {
    position: "absolute",
    bottom: 30,
    right: 30,
  },
});
