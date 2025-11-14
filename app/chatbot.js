import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

// ------------------------------------------------------
// 🔥 Powerful Keyword Matching Function
// ------------------------------------------------------
const getDiseaseAnswer = (userInput) => {
  if (!userInput) return "Please ask something.";

  const text = userInput.toLowerCase().trim();

  const lookup = {
    "koleroga": "Koleroga (Mahali Disease) is caused by the fungus *Phytophthora*. It leads to nut shedding and blackening.",
    "fruit rot": "Fruit Rot is caused by fungal infection. Nuts develop brown rot patches and fall prematurely.",
    "bud rot": "Bud Rot is caused by *Phytophthora palmivora*. The crown region rots and the tree may die if untreated.",
    "yellow leaf": "Yellow Leaf Disease is caused by root infections and nutrient deficiency. Leaves turn yellow from the tips.",
    "stem bleeding": "Stem Bleeding is caused by the fungus *Thielaviopsis paradoxa*. Dark lesions and gum oozing occur on the trunk.",
    "suli roga": "Suli Roga commonly occurs in wet places and causes rotting of tender arecanut bunches.",
  };

  // Find matching keyword anywhere in the sentence
  for (let key in lookup) {
    if (text.includes(key)) return lookup[key];
  }

  return "I couldn't find a match. Please ask about Koleroga, Fruit Rot, Bud Rot, Yellow Leaf, Stem Bleeding or Suli Roga.";
};

export default function Chatbot() {
  const router = useRouter();
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! Ask me about Koleroga, Bud Rot, Yellow Leaf, etc." },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = input;
    const reply = getDiseaseAnswer(userMessage);

    setMessages([
      ...messages,
      { from: "user", text: userMessage },
      { from: "bot", text: reply },
    ]);

    setInput("");
  };

  return (
    <View style={styles.container}>

      {/* 🔙 BIG BACK BUTTON (STYLE B) */}
      <TouchableOpacity style={styles.backCircle} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={26} color="white" />
      </TouchableOpacity>

      {/* CHAT AREA */}
      <ScrollView style={styles.chatArea}>
        {messages.map((msg, index) => (
          <View
            key={index}
            style={[
              styles.messageBubble,
              msg.from === "user" ? styles.userBubble : styles.botBubble,
            ]}
          >
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      {/* INPUT BAR */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask about any Arecanut disease..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ------------------------------------------------------
// 🎨 STYLES
// ------------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    paddingTop: 40,
  },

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
    zIndex: 10,
  },

  chatArea: {
    paddingTop: 80,
    paddingHorizontal: 20,
    marginBottom: 90,
  },

  messageBubble: {
    maxWidth: "75%",
    marginVertical: 6,
    padding: 12,
    borderRadius: 10,
  },

  botBubble: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
  },

  userBubble: {
    backgroundColor: "#A5D6A7",
    alignSelf: "flex-end",
  },

  messageText: {
    fontSize: 15,
    color: "#1B5E20",
  },

  inputContainer: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 5,
    elevation: 4,
  },

  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    paddingHorizontal: 10,
  },

  sendBtn: {
    backgroundColor: "#2E7D32",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 25,
  },

  sendText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
