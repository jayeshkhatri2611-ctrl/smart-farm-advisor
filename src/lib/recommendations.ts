// Shared rule engine — used by API route and chatbot.
// Matches the spec's logic exactly and is easy to extend.

export type Weather = "low_rain" | "normal" | "humid";

export interface RecommendInput {
  crop: string;
  soil: string;
  weather: Weather;
}

export interface Recommendation {
  id: string;
  category: "fertilizer" | "soil" | "irrigation" | "warning" | "general";
  icon: "wheat" | "droplets" | "bug" | "sprout" | "cloud-rain" | "leaf" | "shield";
  title: { en: string; hi: string };
  detail: { en: string; hi: string };
}

const norm = (s: string) => s.trim().toLowerCase();

export function getRecommendations(input: RecommendInput): Recommendation[] {
  const crop = norm(input.crop);
  const soil = norm(input.soil);
  const weather = input.weather;
  const recs: Recommendation[] = [];

  // ---- Crop rules ----
  if (crop === "wheat" || crop === "गेहूं" || crop === "गेहूँ") {
    recs.push({
      id: "crop-wheat-n",
      category: "fertilizer",
      icon: "wheat",
      title: { en: "Apply nitrogen fertilizer", hi: "नाइट्रोजन उर्वरक डालें" },
      detail: {
        en: "Wheat responds strongly to nitrogen during the tillering stage. Apply urea in 2–3 split doses.",
        hi: "गेहूं को कल्ले निकलते समय नाइट्रोजन की अधिक आवश्यकता होती है। यूरिया को 2-3 बार में बांटकर डालें।",
      },
    });
  } else if (crop === "rice" || crop === "धान" || crop === "चावल") {
    recs.push({
      id: "crop-rice",
      category: "fertilizer",
      icon: "sprout",
      title: { en: "Maintain standing water + potassium", hi: "खड़ा पानी रखें और पोटाश डालें" },
      detail: {
        en: "Keep 2–5 cm standing water during vegetative stage. Apply potassium for grain filling.",
        hi: "वानस्पतिक अवस्था में 2-5 सेमी पानी बनाए रखें। दाना भरने के लिए पोटाश डालें।",
      },
    });
  } else if (crop === "maize" || crop === "corn" || crop === "मक्का") {
    recs.push({
      id: "crop-maize",
      category: "fertilizer",
      icon: "sprout",
      title: { en: "Balanced NPK with phosphorus boost", hi: "संतुलित NPK, फॉस्फोरस अधिक" },
      detail: {
        en: "Maize needs phosphorus at sowing for strong root development. Use a balanced NPK mix.",
        hi: "मक्का को बुवाई के समय जड़ विकास के लिए फॉस्फोरस की आवश्यकता है। संतुलित NPK का प्रयोग करें।",
      },
    });
  } else if (crop.length > 0) {
    recs.push({
      id: "crop-general",
      category: "general",
      icon: "leaf",
      title: { en: `General care for ${input.crop}`, hi: `${input.crop} की सामान्य देखभाल` },
      detail: {
        en: "Use a balanced NPK fertilizer and follow recommended seed spacing for your crop.",
        hi: "संतुलित NPK उर्वरक का प्रयोग करें और अनुशंसित बीज दूरी का पालन करें।",
      },
    });
  }

  // ---- Soil rules ----
  if (soil === "clay" || soil === "चिकनी") {
    recs.push({
      id: "soil-clay",
      category: "soil",
      icon: "droplets",
      title: { en: "Ensure good drainage", hi: "अच्छी जल निकासी सुनिश्चित करें" },
      detail: {
        en: "Clay soil retains water and risks waterlogging. Add organic matter, gypsum, and use raised beds.",
        hi: "चिकनी मिट्टी पानी रोकती है। जैविक खाद, जिप्सम मिलाएं और ऊंची क्यारियां बनाएं।",
      },
    });
  } else if (soil === "sandy" || soil === "रेतीली") {
    recs.push({
      id: "soil-sandy",
      category: "irrigation",
      icon: "droplets",
      title: { en: "Frequent light irrigation + mulch", hi: "बार-बार हल्की सिंचाई और मल्चिंग" },
      detail: {
        en: "Sandy soil drains fast. Irrigate often in small amounts and mulch to retain moisture.",
        hi: "रेतीली मिट्टी जल्दी सूखती है। थोड़ी-थोड़ी मात्रा में बार-बार सिंचाई करें और मल्च बिछाएं।",
      },
    });
  } else if (soil === "loamy" || soil === "दोमट") {
    recs.push({
      id: "soil-loamy",
      category: "soil",
      icon: "leaf",
      title: { en: "Ideal soil — maintain organic matter", hi: "आदर्श मिट्टी — जैविक तत्व बनाए रखें" },
      detail: {
        en: "Loamy soil is excellent. Add compost yearly to keep fertility and structure.",
        hi: "दोमट मिट्टी सर्वोत्तम है। उर्वरता बनाए रखने के लिए हर साल कम्पोस्ट डालें।",
      },
    });
  } else if (soil.length > 0) {
    recs.push({
      id: "soil-general",
      category: "soil",
      icon: "leaf",
      title: { en: "Test your soil", hi: "मिट्टी की जांच कराएं" },
      detail: {
        en: "Get a soil test for pH and nutrients before deciding fertilizer dosage.",
        hi: "उर्वरक की मात्रा तय करने से पहले pH और पोषक तत्वों की जांच कराएं।",
      },
    });
  }

  // ---- Weather rules ----
  if (weather === "low_rain") {
    recs.push({
      id: "weather-lowrain",
      category: "irrigation",
      icon: "cloud-rain",
      title: { en: "Increase irrigation frequency", hi: "सिंचाई की आवृत्ति बढ़ाएं" },
      detail: {
        en: "Low rainfall — schedule extra irrigation, prefer drip or sprinkler to conserve water.",
        hi: "कम वर्षा — अतिरिक्त सिंचाई करें, पानी बचाने के लिए ड्रिप या स्प्रिंकलर अपनाएं।",
      },
    });
  } else if (weather === "humid") {
    recs.push({
      id: "weather-humid",
      category: "warning",
      icon: "bug",
      title: { en: "Pest & fungal risk warning", hi: "कीट व फफूंद का खतरा" },
      detail: {
        en: "Humid weather raises pest and fungal disease pressure. Scout fields weekly and apply preventive bio-fungicide if needed.",
        hi: "आर्द्र मौसम में कीट व फफूंद रोग बढ़ते हैं। साप्ताहिक निगरानी करें और जरूरत पर जैविक फफूंदनाशक छिड़कें।",
      },
    });
  } else if (weather === "normal") {
    recs.push({
      id: "weather-normal",
      category: "general",
      icon: "shield",
      title: { en: "Follow standard schedule", hi: "सामान्य कार्यक्रम का पालन करें" },
      detail: {
        en: "Weather is favourable. Stick to your regular irrigation and fertilizer plan.",
        hi: "मौसम अनुकूल है। अपनी नियमित सिंचाई और उर्वरक योजना का पालन करें।",
      },
    });
  }

  return recs;
}

// ---- Chatbot helper ----
export function chatReply(message: string, lang: "en" | "hi"): string {
  const m = norm(message);
  if (!m) return lang === "hi" ? "कृपया कुछ पूछें।" : "Please ask a question.";

  const cropMatch =
    /(wheat|गेहूं|गेहूँ|rice|धान|चावल|maize|corn|मक्का)/.exec(m)?.[1] ?? "";
  const soilMatch = /(clay|चिकनी|sandy|रेतीली|loamy|दोमट)/.exec(m)?.[1] ?? "";
  let weather: Weather = "normal";
  if (/low.?rain|कम.?वर्षा|drought|सूखा/.test(m)) weather = "low_rain";
  else if (/humid|आर्द्र|नमी/.test(m)) weather = "humid";

  const recs = getRecommendations({ crop: cropMatch, soil: soilMatch, weather });

  if (recs.length === 0) {
    return lang === "hi"
      ? "कृपया फसल, मिट्टी या मौसम के बारे में पूछें। उदाहरण: \"गेहूं के लिए कौन सा उर्वरक?\""
      : 'Try asking about a crop, soil type, or weather condition. Example: "What fertilizer for wheat?"';
  }

  const lines = recs.map((r) => `• ${r.title[lang]} — ${r.detail[lang]}`);
  return lines.join("\n");
}
