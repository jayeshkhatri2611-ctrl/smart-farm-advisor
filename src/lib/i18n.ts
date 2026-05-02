export type Lang = "en" | "hi";

export const t = {
  appName: { en: "Smart Agri Advisor", hi: "स्मार्ट कृषि सलाहकार" },
  tagline: {
    en: "Personalized crop advice from your soil, crop and weather.",
    hi: "मिट्टी, फसल और मौसम के अनुसार वैयक्तिकृत कृषि सलाह।",
  },
  openDashboard: { en: "Open Dashboard", hi: "डैशबोर्ड खोलें" },
  home: { en: "Home", hi: "होम" },
  dashboard: { en: "Dashboard", hi: "डैशबोर्ड" },
  hero: {
    en: "Better decisions for every farm",
    hi: "हर खेत के लिए बेहतर निर्णय",
  },
  feature1Title: { en: "Personalized advice", hi: "वैयक्तिकृत सलाह" },
  feature1Body: {
    en: "Recommendations tailored to your crop, soil and weather.",
    hi: "आपकी फसल, मिट्टी और मौसम के अनुसार सुझाव।",
  },
  feature2Title: { en: "Weather-aware", hi: "मौसम-अनुसार" },
  feature2Body: {
    en: "Adjusts irrigation and pest warnings based on conditions.",
    hi: "मौसम के अनुसार सिंचाई व कीट चेतावनी।",
  },
  feature3Title: { en: "English & Hindi", hi: "अंग्रेज़ी व हिन्दी" },
  feature3Body: {
    en: "Use the app in your preferred language.",
    hi: "अपनी पसंदीदा भाषा में उपयोग करें।",
  },
  formTitle: { en: "Get crop recommendations", hi: "फसल सुझाव प्राप्त करें" },
  crop: { en: "Crop", hi: "फसल" },
  cropPh: { en: "e.g. wheat, rice, maize", hi: "जैसे गेहूं, धान, मक्का" },
  soil: { en: "Soil type", hi: "मिट्टी का प्रकार" },
  soilPh: { en: "e.g. clay, sandy, loamy", hi: "जैसे चिकनी, रेतीली, दोमट" },
  weather: { en: "Weather", hi: "मौसम" },
  weatherSelect: { en: "Select weather", hi: "मौसम चुनें" },
  low_rain: { en: "Low rainfall", hi: "कम वर्षा" },
  normal: { en: "Normal", hi: "सामान्य" },
  humid: { en: "Humid", hi: "आर्द्र" },
  submit: { en: "Get Recommendation", hi: "सुझाव पाएं" },
  loading: { en: "Analyzing…", hi: "विश्लेषण हो रहा है…" },
  empty: { en: "Please fill in all fields.", hi: "कृपया सभी फ़ील्ड भरें।" },
  results: { en: "Recommendations", hi: "सुझाव" },
  noResults: {
    en: "Submit the form to see recommendations.",
    hi: "सुझाव देखने के लिए फ़ॉर्म भरें।",
  },
  weatherToday: { en: "Weather today", hi: "आज का मौसम" },
  chatTitle: { en: "Ask the assistant", hi: "सहायक से पूछें" },
  chatPh: {
    en: 'Try: "What fertilizer for wheat?"',
    hi: 'कोशिश करें: "गेहूं के लिए कौन सा उर्वरक?"',
  },
  send: { en: "Send", hi: "भेजें" },
  chatGreet: {
    en: "Hi! Ask me about crops, soil, fertilizer or weather advice.",
    hi: "नमस्ते! फसल, मिट्टी, उर्वरक या मौसम के बारे में पूछें।",
  },
} as const;

export type TKey = keyof typeof t;
