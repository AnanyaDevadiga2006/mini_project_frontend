// data/diseaseData.js

/**
 * This file contains the detailed information for all arecanut diseases
 * and classifications supported by the TFLite model.
 *
 * The keys (e.t., 'Mahali_Koleroga', 'Healthy_Leaf') MUST exactly 
 * match the class names your model predicts.
 *
 * 'fertilizer' can also be read as 'treatment' or 'management'.
 * 'productImage' is a placeholder. Use: require('../assets/products/my_image.png')
 * 'reminderInfo' is the default text used to create a new reminder.
 */

export default {
  // ------------------------------------
  // HEALTHY CLASSES
  // ------------------------------------

  "Healthy_Leaf": {
    reason: "No disease detected.",
    description:
      "The leaf appears healthy, with good green color and no significant signs of spots, rot, or nutrient deficiency.",
    fertilizer:
      "No treatment needed. Continue standard nutrient and water management to maintain health.",
    productImage: null,
    reminderInfo: "Continue regular garden monitoring.",
  },

  "Healthy_Nut": {
    reason: "No disease detected.",
    description:
      "The nut bunch appears healthy, firm, and free from rot, fungal growth, or lesions. This indicates a healthy, productive bunch.",
    fertilizer:
      "No treatment needed. Continue standard nutrient and water management.",
    productImage: null,
    reminderInfo: "Continue regular garden monitoring.",
  },

  "Healthy_Trunk": {
    reason: "No disease detected.",
    description:
      "The trunk is free from cracks, bleeding, oozing, or significant fungal growth. The structure appears sound.",
    fertilizer:
      "No treatment needed. Ensure the base is free from debris to prevent moisture buildup.",
    productImage: null,
    reminderInfo: "Continue regular garden monitoring.",
  },

  "healthy_foot": {
    reason: "No disease detected.",
    description:
      "The base of the palm (foot or bole) is healthy and shows no signs of rot, decay, or fungal mats. This indicates good root health.",
    fertilizer:
      "No treatment needed. Ensure proper soil drainage to prevent root rot and other soil-borne diseases.",
    productImage: null,
    reminderInfo: "Check for water stagnation around the palm base after heavy rains.",
  },

  // ------------------------------------
  // DISEASE / PEST CLASSES
  // ------------------------------------

  "Mahali_Koleroga": {
    reason:
      "Caused by the fungus *Phytophthora*. It is most common during the monsoon season with heavy rainfall.",
    description:
      "This disease, also known as Mahali, leads to nut shedding and blackening. Infected nuts are covered in a white fungal growth and fall off the bunch prematurely.",
    fertilizer:
      "Management: Spray 1% Bordeaux mixture on all bunches. Remove and destroy all fallen, infected nuts (field sanitation).",
    productImage: null, // e.g., require('../assets/products/bordeaux_mixture.png')
    reminderInfo:
      "Apply 1% Bordeaux mixture spray as a prophylactic before the monsoon.",
  },

  "Stem_bleeding": {
    reason:
      "Caused by the fungus *Thielaviopsis paradoxa*, which enters through wounds or cracks on the trunk.",
    description:
      "Dark, sunken lesions appear on the trunk, oozing a dark 'gum' or reddish-brown liquid. This can weaken the trunk and, if it girdles the tree, kill it.",
    fertilizer:
      "Management: Scrape off the affected, discolored tissue completely. Apply a fungicide paste (like Bordeaux paste or Copper Oxychloride) to the wound.",
    productImage: null, // e.g., require('../assets/products/bordeaux_paste.png')
    reminderInfo:
      "Inspect tree trunks for new lesions. Re-apply fungicide paste to wounds after rains.",
  },

  "bud borer": {
    reason:
      "Caused by an insect pest (e.g., Arecanut Spindle Bug, 'Sophiella') whose larvae bore into the tender spindle or bud.",
    description:
      "You will see small holes in the new spear leaf. When the leaf opens, it has a 'shot-hole' appearance. Severe infestation can damage the growing point (bud) and kill the palm.",
    fertilizer:
      "Management: Apply a recommended systemic insecticide (e.g., containing Imidacloprid or Thiamethoxam) to the leaf axils. Remove and burn heavily infested material.",
    productImage: null, // e.g., require('../assets/products/insecticide.png')
    reminderInfo:
      "Inspect new spear leaves for shot-holes. Apply insecticide during peak infestation periods.",
  },

  "stem cracking": {
    reason:
      "Often a symptom of Boron (a micronutrient) deficiency. It can also be caused by sudden, extreme changes in soil moisture or physical injury.",
    description:
      "The trunk develops vertical cracks. These can be shallow or deep. These cracks weaken the tree and create entry points for fungi, leading to other diseases like stem bleeding.",
    fertilizer:
      "Management: Apply Borax (Boron supplement) to the soil, based on soil testing (e.g., 25-50g per palm). Maintain consistent irrigation to avoid moisture stress.",
    productImage: null, // e.g., require('../assets/products/borax.png')
    reminderInfo:
      "Apply Boron supplement once per year. Check and maintain consistent irrigation.",
  },

  "yellow leaf disease": {
    reason:
      "Caused by a combination of root infections (Phytoplasma) and nutrient deficiency, often related to poor soil drainage.",
    description:
      "Leaves, starting from the oldest, turn yellow from the tips. The tree's crown may reduce in size, and nut yield will be poor. It is a slow, systemic decline.",
    fertilizer:
      "Management: Improve soil drainage. Apply balanced, recommended NPK fertilizers plus micronutrients (especially Magnesium, Boron, Zinc). There is no cure, but management can slow it.",
    productImage: null, // e.g., require('../assets/products/npk_fertilizer.png')
    reminderInfo:
      "Apply NPK and micronutrient fertilizer mix every 6 months. Improve soil drainage.",
  },

  // ------------------------------------
  // FALLBACK CLASS
  // ------------------------------------

  "Unknown": {
    reason: "No disease information available.",
    description:
      "The disease could not be identified from the image, or it is not in our database. Please try taking a clearer picture.",
    fertilizer: "No recommendation available. Monitor the tree closely.",
    productImage: null,
    reminderInfo: "No reminder available.",
  },
};