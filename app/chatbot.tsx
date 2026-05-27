// app/chatbot.tsx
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
import { Message } from "../types"; // Import the type
import { chatbotData } from "../data/chatbotData"; // Import your structured data

// ------------------------------------------------------
// 🔥 "Level 1" Smart Matching Function 🔥
// This function uses your chatbotData.js file to find
// not just the topic, but the user's intent.
// ------------------------------------------------------
const getDiseaseAnswer = (userInput: string): string => {
  const text = userInput.toLowerCase().trim();
  if (!text) return "Please ask something.";

  // Define secondary keywords to understand intent
  const intentKeywords = {
    symptoms: ["symptom", "see", "look like", "signs"],
    treatment: ["treat", "control", "fix", "cure", "prevent", "management"],
    what_is: ["what is", "define", "about"],
    dose: ["dose", "how much", "quantity", "schedule"],
  };

  // 1. Find the main topic (e.g., "koleroga", "fertilizer")
  for (const key in chatbotData) {
    // Cast key to the correct type to access chatbotData
    const topicKey = key as keyof typeof chatbotData;
    const topic = chatbotData[topicKey];
    
    // Check if any of the topic's keywords are in the user's text
    if (topic.keywords.some(k => text.includes(k))) {
      
      // 2. We found a topic! Now, find the specific intent (symptoms, etc.)
      if ("answers" in topic && topic.answers) {
        if (intentKeywords.symptoms.some(k => text.includes(k))) {
          return topic.answers.symptoms || topic.answers.default;
        }
        if (intentKeywords.treatment.some(k => text.includes(k))) {
          return topic.answers.treatment || topic.answers.default;
        }
        if (intentKeywords.what_is.some(k => text.includes(k))) {
          return topic.answers.what_is || topic.answers.default;
        }
        // Only try to read 'dose' if it exists at runtime; cast to any to satisfy TS
        if (intentKeywords.dose.some(k => text.includes(k))) {
          if ("dose" in topic.answers && (topic.answers as any).dose) {
            return (topic.answers as any).dose;
          }
          return topic.answers.default;
        }
        
        // No specific intent found, return the default answer for that topic
        return topic.answers.default;
      }
      
      // Fallback for simple topics with only one answer (like greetings)
      if ("answer" in topic && topic.answer) {
        return topic.answer;
      }
    }
  }

  // 3. If no topic is found, return the fallback message
  return "I'm sorry, I don't have information on that. Please ask about a specific disease like Koleroga or about fertilizer.";
};

export default function Chatbot() {
  const router = useRouter();
  
  // Restore the original simple state
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hi! Ask me about disease symptoms, treatment, or fertilizer." },
  ]);
  const [input, setInput] = useState<string>("");

  // -----------------------------------------------------------------
  // ⬇️ This is the original, simple sendMessage function ⬇️
  // It is now offline and synchronous (not 'async')
  // -----------------------------------------------------------------
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = { from: "user", text: input };
    // Get the reply directly from our smart offline function
    const replyText = getDiseaseAnswer(userMessage.text);
    const botReply: Message = { from: "bot", text: replyText };

    // Update the messages list
    setMessages([
      ...messages,
      userMessage,
      botReply,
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

// ... (Styles from app/chatbot.js)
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