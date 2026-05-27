// data/chatbotData.js

export const chatbotData = {
  // -----------------------------------------------------------------
  // INTENT 1: GREETINGS / HELP
  // -----------------------------------------------------------------
  greetings: {
    keywords: ["hello", "hi", "help", "hey"],
    answer: "Hello! I am the Arecanut expert. You can ask me about symptoms, treatments, or fertilizers.",
  },

  // -----------------------------------------------------------------
  // INTENT 2: DISEASE INFORMATION
  // -----------------------------------------------------------------
  koleroga: {
    // Keywords for this general topic
    keywords: ["koleroga", "mahali"],
    
    // Structured answers based on *secondary* keywords (intent)
    answers: {
      default: "Koleroga (Mahali) is a fungal disease. You can ask me about its symptoms or treatment.",
      symptoms: "Koleroga causes rotting and shedding of nuts during heavy rain. You'll see white fungal growth.",
      treatment: "Control Koleroga by spraying 1% Bordeaux mixture on all bunches and ensuring good field sanitation.",
      what_is: "Koleroga (Mahali) is a fungal disease that causes rotting of arecanut fruits during heavy rainfall.",
    },
  },

  bud_rot: {
    keywords: ["bud rot", "crown rot"],
    answers: {
      default: "Bud rot is a lethal disease. You can ask me about its symptoms or treatment.",
      symptoms: "The central spear leaf turns yellow, then brown, and can be easily pulled out, often with a bad smell.",
      treatment: "In early stages, drench the crown with a copper-based fungicide. Severely infected trees must be removed and burned.",
      what_is: "Bud rot attacks the crown and spear leaf and is caused by a fungus. It can kill the palm.",
    },
  },

  yellow_leaf: {
    keywords: ["yellow leaf", "yld"],
    answers: {
      default: "Yellow Leaf Disease is a slow decline. You can ask me about its symptoms or management.",
      symptoms: "Leaves turn yellow from the tips, starting with the oldest. The crown may get smaller, and yield will be poor.",
      treatment: "There is no cure. Manage it with proper nutrition (NPK + micronutrients) and improving soil drainage.",
      what_is: "Yellow Leaf Disease is a systemic disease, often caused by a phytoplasma, leading to poor yield.",
    },
  },

  // -----------------------------------------------------------------
  // INTENT 3: GENERAL TOPICS
  // -----------------------------------------------------------------
  // fertilizer: {
  //   keywords: ["fertilizer", "dose", "schedule", "nutrition", "food"],
  //   answers: {
  //     default: "Fertilizer schedule depends on tree age. In general, apply recommended NPK dose 2–3 times a year and follow local agri guidelines.",
  //     dose: "A common dose for a mature palm is 100g N, 40g P, and 140g K per year, split into two applications. But always check with your local agricultural office.",
  //   },
  // },
};