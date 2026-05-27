// app/description.tsx
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import diseaseData from "../data/diseaseData";

export default function DescriptionScreen() {
  const router = useRouter();

  const diseaseNames = Object.keys(diseaseData);

  return (
    <View style={styles.container}>
      {/* TOP BACK ARROW */}
      <TouchableOpacity
        style={styles.backIcon}
        onPress={() => router.replace("/home")}
      >
        <Ionicons name="arrow-back" size={30} color="#1B5E20" />
      </TouchableOpacity>

      <Text style={styles.title}>All Arecanut Diseases</Text>

      <ScrollView contentContainerStyle={styles.grid}>
        {diseaseNames.map((name) => (
          <TouchableOpacity
            key={name}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/result",
                params: { disease: name },
              })
            }
          >
            <Text style={styles.cardText}>{name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* BIG ROUND BACK BUTTON */}
      <TouchableOpacity
        style={styles.bigBack}
        onPress={() => router.replace("/home")}
      >
        <Ionicons name="arrow-back" size={45} color="white" />
      </TouchableOpacity>
    </View>
  );
}

// ... (Styles from app/description.js)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  backIcon: {
    position: "absolute",
    top: 20,
    left: 15,
    padding: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1B5E20",
    textAlign: "center",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 120,
  },
  card: {
    width: "48%",
    paddingVertical: 22,
    backgroundColor: "#C8E6C9",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    elevation: 3,
  },
  cardText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1B5E20",
    textAlign: "center",
  },
  bigBack: {
    position: "absolute",
    bottom: 25,
    alignSelf: "center",
    backgroundColor: "#2E7D32",
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
  },
  arrow: { fontSize: 20, color: "#1B5E20" }
});