// data/diseaseData.ts

/**
 * Detailed information for all arecanut palm diseases
 * and classifications supported by the model.
 */

const baseData = {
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
      "Caused by the fungus Phytophthora meadii. It is most destructive during continuous monsoon rains.",
    description:
      "This disease, also known as Koleroga or Mahali, causes water-soaked dark lesions, white fungal bloom, and premature shedding of developing nuts.",
    fertilizer:
      "Management: Spray 1% Bordeaux mixture on all bunches before monsoon and repeat mid-monsoon. Collect and destroy all fallen, infected nuts.",
    productImage: null,
    reminderInfo:
      "Apply 1% Bordeaux mixture spray as a prophylactic before the monsoon.",
  },

  "Stem_bleeding": {
    reason:
      "Caused by the fungus Thielaviopsis paradoxa, which enters through wounds or cracks on the trunk.",
    description:
      "Dark, sunken lesions appear on the trunk, oozing a dark reddish-brown gum-like liquid. Severely weakens the trunk and reduces yield.",
    fertilizer:
      "Management: Scrape off affected discolored bark down to healthy tissue. Apply Bordeaux paste or Copper Oxychloride. Drench root zone with Carbendazim.",
    productImage: null,
    reminderInfo:
      "Inspect tree trunks for new lesions. Re-apply fungicide paste to wounds after rains.",
  },

  "bud borer": {
    reason:
      "Caused by insect pest larvae (Arecanut Spindle Bug / Sophiella) boring into the tender spindle or crown bud.",
    description:
      "Produces linear 'shot-hole' perforations on emergent fronds. Severe infestations kill the central growing shoot, leading to palm death.",
    fertilizer:
      "Management: Apply systemic insecticide (Imidacloprid 17.8 SL @ 0.5ml/L or Chlorantraniliprole) into leaf axils. Remove and burn heavily infested material.",
    productImage: null,
    reminderInfo:
      "Inspect new spear leaves for shot-holes. Apply insecticide during peak infestation periods.",
  },

  "stem cracking": {
    reason:
      "Often caused by severe Boron deficiency combined with sudden fluctuations in soil moisture and hot sun exposure.",
    description:
      "Longitudinal fissures and splits form along the trunk. These weaken the palm structurally and serve as entry points for stem bleeding pathogens.",
    fertilizer:
      "Management: Apply Borax (25-50g per palm annually). Maintain consistent irrigation and organic mulching to prevent moisture stress.",
    productImage: null,
    reminderInfo:
      "Apply Boron supplement once per year. Check and maintain consistent irrigation.",
  },

  "yellow leaf disease": {
    reason:
      "Associated with phytoplasma infection and chronic micronutrient depletion in acidic, waterlogged soils.",
    description:
      "Yellowing starts from the lower leaves and ascends upward. Leaves turn golden yellow, crown size reduces drastically, and nuts become black and kernel dries.",
    fertilizer:
      "Management: Improve drainage channels. Apply balanced NPK fertilizers (100:40:140g) plus Magnesium Sulphate (500g) and organic compost.",
    productImage: null,
    reminderInfo:
      "Apply NPK and micronutrient fertilizer mix every 6 months. Improve soil drainage.",
  },

  "Unknown": {
    reason: "No disease information available.",
    description:
      "The disease could not be identified from the image. Please take a clearer, close-up photo of the affected leaf, nut, or trunk.",
    fertilizer: "No recommendation available. Monitor the tree closely.",
    productImage: null,
    reminderInfo: "No reminder available.",
  },
};

// Aliases for friendly names
const diseaseData: Record<string, any> = {
  ...baseData,
  "Healthy Leaf": baseData["Healthy_Leaf"],
  "Healthy Nut": baseData["Healthy_Nut"],
  "Healthy Trunk": baseData["Healthy_Trunk"],
  "Healthy Foot": baseData["healthy_foot"],
  "Koleroga (Mahali)": baseData["Mahali_Koleroga"],
  "Mahali Koleroga": baseData["Mahali_Koleroga"],
  "Stem Bleeding": baseData["Stem_bleeding"],
  "Bud Borer": baseData["bud borer"],
  "Stem Cracking": baseData["stem cracking"],
  "Yellow Leaf Disease": baseData["yellow leaf disease"],
};

export default diseaseData;
