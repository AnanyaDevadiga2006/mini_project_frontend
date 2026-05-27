// types.ts
// This new file holds all the data structures for your app.

export interface FarmerProfile {
  name: string;
  phone: string;
  address: string;
}

export interface ScanHistory {
  id: string; // A unique ID, like Date.now().toString()
  disease: string;
  date: string; // Stored as "YYYY-MM-DD"
}

export interface Reminder {
  id: string;
  disease: string;
  details: string; // The reminder text, e.g., "Apply 1% Bordeaux mixture..."
}

export interface Message {
  from: "user" | "bot";
  text: string;
}

// This is the shape of your disease data
export interface DiseaseInfo {
  reason: string;
  description: string;
  fertilizer: string;
  productImage?: any; // e.g., require('../assets/products/bordeaux.png')
  reminderInfo: string; // The default text for the reminder
}

// This maps disease names (strings) to the DiseaseInfo object
export interface DiseaseData {
  [key: string]: DiseaseInfo;
}
// types.ts

// ... (keep all your existing types like FarmerProfile, Message, etc.)

// -----------------------------------------------------------------
// ⬇️ ADD THESE NEW TYPES for data/chatbotData.js ⬇️
// -----------------------------------------------------------------

/**
 * Defines the set of answers for a specific intent within a topic.
 * e.g., { default: "...", symptoms: "...", treatment: "..." }
 */
export interface ChatbotAnswerSet {
  default: string;
  symptoms?: string;
  treatment?: string;
  what_is?: string;
  dose?: string;
}

/**
 * Defines a single topic in the chatbot database.
 * It can be a simple topic (with just one answer)
 * or a complex topic (with a nested set of answers).
 */
export interface ChatbotTopic {
  keywords: string[];
  answer?: string; // For simple topics like "greetings"
  answers?: ChatbotAnswerSet; // For complex topics like "koleroga"
}

/**
 * Defines the structure of the main 'chatbotData' object.
 * The keys are the topic names (e.g., "greetings", "koleroga").
 */
export interface ChatbotData {
  [key: string]: ChatbotTopic;
}