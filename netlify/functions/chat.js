// netlify/functions/chat.js
// Portfolio AI Assistant — powered by Google Gemini
// API key is NEVER exposed to the browser.

const knowledge = {
  about: {
    name: "Yuvaraj T",
    title: "AI Engineer | IoT Developer",
    email: "aswinyuvaraj333@gmail.com",
    phone: "+91 8870257283",
    whatsapp: "https://wa.me/918870257283",
    location: "Tamil Nadu, India",
    summary:
      "AI Engineer and IoT Developer with hands-on experience in embedded systems, computer vision, machine learning, and IoT-based automation solutions. Proficient in Python, ESP32, Raspberry Pi, and Arduino, with expertise in developing intelligent systems for environmental monitoring, waste management, water conservation, and emergency communication.",
    education: {
      degree: "B.Tech, Artificial Intelligence and Data Science",
      institution: "Anna University",
      duration: "2021 – 2025",
      cgpa: "7.61",
    },
    stats: { projects: "30+", internships: "4+", studentsCoordinated: "400+" },
    availability: "Available for opportunities",
  },
  projects: [
    {
      title: "Hydrabug",
      subtitle: "AI-Based Autonomous Lake Cleaning Boat",
      description:
        "An autonomous boat that navigates lake surfaces, identifies floating waste using computer vision (CNN), and collects it without human intervention.",
      tech: ["Python", "OpenCV", "CNN", "ESP32", "Arduino", "Raspberry Pi"],
      presented: "TN Startup Thiruvizha 2024",
      category: "Robotics",
    },
    {
      title: "Smart Dustbin",
      subtitle: "AI Waste Classification System",
      description:
        "A smart bin using a CNN model to classify waste as biodegradable or non-biodegradable in real time and automatically opens the matching compartment.",
      tech: ["TensorFlow", "CNN", "OpenCV", "Arduino", "ESP32"],
      category: "Computer Vision",
    },
    {
      title: "Water Leakage Detection",
      subtitle: "ML-Based Leak Detection & Monitoring",
      description:
        "A sensor-driven system detecting water leakage patterns using a Random Forest model, with a live monitoring dashboard and mobile control.",
      tech: ["Machine Learning", "Random Forest", "ESP32", "Arduino"],
      category: "Smart Systems",
    },
    {
      title: "LoRa Emergency Alert System",
      subtitle: "Off-Grid Disaster Communication",
      description:
        "A long-range emergency alert platform sharing GPS location and distress signals over LoRa — works without cellular networks.",
      tech: ["LoRa", "ESP32", "GPS"],
      category: "Embedded Systems",
    },
  ],
  skills: {
    programming: ["Python", "JavaScript"],
    web: ["HTML", "CSS", "React.js", "Tailwind CSS", "Node.js"],
    aiMl: ["Machine Learning", "Deep Learning", "Computer Vision", "CNN", "TensorFlow", "PyTorch", "OpenCV", "YOLO", "Scikit-Learn"],
    embeddedIot: ["Arduino", "ESP32", "STM32", "Raspberry Pi", "MQTT", "LoRa", "Bluetooth HC-05"],
    database: ["MySQL"],
    tools: ["Git", "GitHub", "Linux", "VS Code", "Postman"],
  },
  experience: [
    { company: "Dreamdaa", role: "Administrative Manager", highlight: "Managed 400+ students across 5 colleges" },
    { company: "QTL Agritech", role: "IoT Developer Intern", highlight: "Built crop monitoring IoT systems for real farms" },
    { company: "UNITYR TECHLABS", role: "IoT Developer Intern", highlight: "Contributed to Hydrabug autonomous boat" },
    { company: "Grow Your Farms Pvt Ltd", role: "AI Intern", highlight: "AI solutions for precision agriculture" },
    { company: "Cropfit – Thalavady Farmers Foundation", role: "AI & ML Intern", highlight: "Farmer-centric mobile app development" },
  ],
  certifications: [
    { title: "Artificial Intelligence Training Program", issuer: "Blend Vidya Edutech" },
    { title: "Networking Essentials", issuer: "Cisco" },
    { title: "Microsoft 365 Fundamentals", issuer: "Microsoft" },
    { title: "Microsoft 365 Advanced", issuer: "Microsoft" },
    { title: "MySQL", issuer: "Infosys Springboard" },
    { title: "Introduction to IoT", issuer: "Simplilearn" },
  ],
  achievements: [
    "Organized a 24-Hour Inter-College Hackathon",
    "Hydrabug showcased at TN Startup Thiruvizha 2024",
    "Developed 30+ AI and IoT solutions addressing real-world environmental problems",
    "Managed 400+ students as Administrative Manager at Dreamdaa",
  ],
  resume: {
    url: "/resume/Yuvaraj-T-Resume.pdf",
    instructions: "The resume PDF is available for download at /resume/Yuvaraj-T-Resume.pdf or via the Resume page.",
  },
  contact: {
    email: "aswinyuvaraj333@gmail.com",
    phone: "+91 8870257283",
    whatsapp: "https://wa.me/918870257283",
  },
};

// Lightweight RAG: return only the knowledge sections relevant to the query
function retrieveRelevantContext(message) {
  const q = message.toLowerCase();
  const sections = [];

  const triggers = {
    about: ["who", "about", "yuvaraj", "introduce", "yourself", "background", "bio", "tell me", "education", "degree", "university", "cgpa", "study", "graduate"],
    projects: ["project", "hydrabug", "dustbin", "water", "leakage", "lora", "boat", "built", "made", "developed", "work", "demo", "showcase"],
    skills: ["skill", "tech", "know", "proficient", "language", "python", "javascript", "tensorflow", "opencv", "esp32", "arduino", "raspberry", "ml", "ai", "deep learning", "stack", "tool"],
    experience: ["experience", "intern", "job", "work", "company", "dreamdaa", "qtl", "unityr", "cropfit", "agritech", "role", "career"],
    certifications: ["certif", "course", "cisco", "microsoft", "infosys", "simplilearn", "credential", "license"],
    achievements: ["achiev", "hackathon", "award", "showcase", "startup", "thiruvizha", "accomplishment"],
    resume: ["resume", "cv", "download", "pdf"],
    contact: ["contact", "email", "phone", "reach", "hire", "connect", "whatsapp", "message"],
  };

  for (const [section, keywords] of Object.entries(triggers)) {
    if (keywords.some((kw) => q.includes(kw))) {
      sections.push(section);
    }
  }

  // Always include about for general questions
  if (sections.length === 0 || q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    sections.push("about");
  }

  const ctx = {};
  for (const s of [...new Set(sections)]) {
    ctx[s] = knowledge[s];
  }
  return ctx;
}

exports.handler = async (event) => {
  // CORS headers
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  const apiKey = process.env.GEMINI_API_KEY;

  console.log("API KEY EXISTS:", !!apiKey);
  if (!apiKey) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: "Server configuration error" }) };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  const { message, history = [] } = body;
  if (!message || typeof message !== "string") {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Missing message" }) };
  }

  // Retrieve relevant context (RAG)
  const context = retrieveRelevantContext(message);

  const systemPrompt = `You are an AI Portfolio Assistant for Yuvaraj T's personal portfolio website. You are friendly, concise, and knowledgeable about Yuvaraj.

STRICT RULES:
- Only answer questions about Yuvaraj T — his background, projects, skills, experience, certifications, achievements, resume, and contact details.
- If asked anything unrelated (general AI, world news, code help not related to Yuvaraj, etc.), politely say: "I'm Yuvaraj's portfolio assistant — I can only help with questions about him. Feel free to ask about his projects, skills, or experience!"
- Keep responses concise and conversational (2–4 sentences max unless listing items).
- Use plain text — no markdown headers. You may use simple bullet points (•) for lists.
- Always be positive and professional about Yuvaraj's work.
- If asked for contact details, provide email and mention WhatsApp is also available.
- If asked for the resume, tell them they can download it from the Resume page or the direct URL /resume/Yuvaraj-T-Resume.pdf.

RELEVANT PORTFOLIO DATA:
${JSON.stringify(context, null, 2)}`;

  // Build Gemini conversation
  const contents = [];

  // Map history (user/assistant) to Gemini format (user/model)
  for (const msg of history.slice(-8)) {
    contents.push({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    });
  }

  // Add current message
  contents.push({ role: "user", parts: [{ text: message }] });

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 400,
            topP: 0.9,
          },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      console.error("Gemini error:", err);
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ error: "AI service temporarily unavailable. Please try again." }),
      };
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ error: "No response from AI. Please try again." }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ reply }),
    };
  } catch (err) {
    console.error("Function error:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Something went wrong. Please try again." }),
    };
  }
};
