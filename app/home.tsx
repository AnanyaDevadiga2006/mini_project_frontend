// app/home.tsx
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* LEFT PANEL */}
      <View style={styles.leftPanel}>
        <Text style={styles.appName}>
          Arecanut{"\n"}Disease{"\n"}Detection
        </Text>

        <View style={styles.menuArea}>
          <TouchableOpacity
            style={styles.leftItem}
            onPress={() => router.push("/description")}
          >
            <Text style={styles.leftText}>Description</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.leftItem}
            onPress={() => router.push("/reminder")}
          >
            <Text style={styles.leftText}>Reminder</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.leftItem}
            onPress={() => router.push("/history")}
          >
            <Text style={styles.leftText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.leftItem}
            onPress={() => router.push("/chatbot")}
          >
            <Text style={styles.leftText}>Chatbot</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* RIGHT PANEL */}
      <View style={styles.rightPanel}>
        {/* top icons */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.push("/profile")}>
            <Ionicons name="person-circle-outline" size={50} color="#1B5E20" />
          </TouchableOpacity>
          {/* <TouchableOpacity onPress={() => router.push("/notifications")}>
            <Ionicons name="notifications-outline" size={36} color="#1B5E20" />
          </TouchableOpacity> */}
        </View>

        {/* center message */}
        <View style={styles.centerArea}>
          <Text style={styles.centerText}>
            Welcome Farmer!{"\n"}
            Tap Scan to capture your Arecanut tree.
          </Text>
        </View>

        {/* Scan button */}
        <View style={styles.scanWrapper}>
          <TouchableOpacity
            style={styles.scanCircle}
            onPress={() => router.push("/scan")}
          >
            <Ionicons name="scan" size={50} color="#fff" />
            <Text style={styles.scanText}>Scan Here</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// ... (Styles from app/home.js)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#E8F5E9",
  },
  leftPanel: {
    width: "43%",
    backgroundColor: "#C8E6C9",
    paddingTop: 28,
    paddingHorizontal: 12,
  },
  appName: {
    fontSize:26,
    fontWeight: "900",
    color: "#1B5E20",
    marginTop: 12,
    marginBottom: 30,
    lineHeight: 40,
  },
  menuArea: {
    flex: 1,
    justifyContent: "space-around",
    height: 30,

  },
  leftItem: {
    backgroundColor: "#A5D6A7",
    paddingVertical: 40,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginBottom: 16,
    height:"auto",
    justifyContent: "center",
    alignItems: "center",

  },
  leftText: {
    color: "#1B5E20",
    fontSize: 16,
    fontWeight: "600",
  },
  rightPanel: {
    flex: 1,
    padding: 18,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 16,
    marginBottom: 10,
  },
  centerArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#A5D6A7",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  centerText: {
    fontSize: 18,
    textAlign: "center",
    color: "#2E7D32",
  },
  scanWrapper: {
    alignItems: "center",
    marginVertical: 12,
  },
  scanCircle: {
    width: 130,
    height: 130,
    backgroundColor: "#2E7D32",
    borderRadius: 65,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
  },
  scanText: {
    color: "white",
    marginTop: 6,
    fontWeight: "bold",
    fontSize: 15,
  },
});