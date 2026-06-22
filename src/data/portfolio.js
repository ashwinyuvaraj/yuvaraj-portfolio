export const profile = {
  name: 'Yuvaraj T',
  title: 'AI Engineer | IoT Developer',
  email: 'aswinyuvaraj333@gmail.com',
  phone: '+91 8870257283',
  whatsapp: 'https://wa.me/918870257283',
  summary:
    'AI Engineer and IoT Developer with hands-on experience in embedded systems, computer vision, machine learning, and IoT-based automation solutions. Proficient in Python, ESP32, Raspberry Pi, and Arduino, with expertise in developing intelligent systems for environmental monitoring, waste management, water conservation, and emergency communication.',
  longSummary:
    'Successfully developed projects including an autonomous lake-cleaning system, an AI-powered waste classification system, a machine learning-based water leakage detection solution, and a LoRa-based emergency alert platform. Passionate about leveraging artificial intelligence and emerging technologies to develop innovative, scalable, and impactful real-world solutions.',
};

export const stats = [
  { label: 'Projects', value: 30, suffix: '+' },
  { label: 'Internships', value: 4, suffix: '+' },
  { label: 'Students coordinated', value: 400, suffix: '+' },
  { label: 'CGPA', value: 7.61, suffix: '' },
];

export const education = {
  degree: 'B.Tech, Artificial Intelligence and Data Science',
  institution: 'Anna University',
  duration: '2021 – 2025',
  cgpa: '7.61',
};

export const timeline = [
  {
    year: '2021',
    title: 'Started B.Tech — AI & Data Science',
    org: 'Anna University',
    description: 'Began formal study in artificial intelligence, laying the groundwork in algorithms, statistics, and systems thinking.',
  },
  {
    year: '2023',
    title: 'IoT Developer Intern',
    org: 'UNITYR TECHLABS',
    description: 'First hands-on embedded systems work — building the early groundwork that would become Hydrabug.',
  },
  {
    year: '2024',
    title: 'IoT Developer Intern',
    org: 'QTL Agritech',
    description: 'Built crop monitoring and cloud-connected sensor systems for real farms — AI meeting agriculture.',
  },
  {
    year: '2024',
    title: 'Hydrabug at TN Startup Thiruvizha',
    org: 'Tamil Nadu Startup Mission',
    description: 'Presented an autonomous lake-cleaning boat combining computer vision and embedded control to a startup audience.',
  },
  {
    year: '2025',
    title: 'Graduated B.Tech, CGPA 7.61',
    org: 'Anna University',
    description: 'Completed degree while developing AI, IoT, Embedded Systems, and Computer Vision solutions and managing operations at Dreamdaa.',
  },
];

export const skillGroups = [
  {
    category: 'Programming',
    skills: ['Python', 'JavaScript'],
  },
  {
    category: 'Web',
    skills: ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Node.js'],
  },
  {
    category: 'AI & ML',
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'CNN', 'TensorFlow', 'PyTorch', 'OpenCV', 'YOLO', 'Scikit-Learn', 'Pandas', 'NumPy'],
  },
  {
    category: 'Embedded Systems & IoT',
    skills: ['Arduino', 'ESP32', 'STM32', 'Raspberry Pi', 'MQTT', 'LoRa', 'Bluetooth HC-05'],
  },
  {
    category: 'Database',
    skills: ['MySQL'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'Linux', 'VS Code', 'Postman'],
  },
];

export const experience = [
  {
    company: 'Dreamdaa',
    role: 'Administrative Manager',
    duration: '',
    points: [
      'Managed records for 400+ students',
      'Coordinated operations across 5 colleges',
      'Prepared weekly performance reports',
      'Improved student confidence and communication',
    ],
  },
  {
    company: 'QTL Agritech',
    role: 'IoT Developer Intern',
    duration: '',
    points: [
      'Developed crop monitoring systems',
      'Built cloud monitoring solutions',
      'Led sensor integration projects',
    ],
  },
  {
    company: 'UNITYR TECHLABS',
    role: 'IoT Developer Intern',
    duration: '',
    points: [
      'Built AI and IoT solutions',
      'Worked across embedded systems',
      'Contributed to Hydrabug development',
    ],
  },
  {
    company: "Grow Your Farms Pvt Ltd",
    role: "AI Intern",
    duration: '',
    points: [
      "Worked on AI solutions for agriculture.",
      "Developed prediction and monitoring systems.",
      "Collaborated with farmers to improve productivity."
   ]
  },
  {
    role: "AI&ML Intern",
    company: "Cropfit - Thalavady Farmers Foundation",
    duration: '',
    points: [
      "Developed mobile application features.",
      "Worked on UI and farmer-centric solutions.",
      "Integrated backend APIs and testing."
    ]
  }

];

export const projects = [
  {
    id: 'hydrabug',
    title: 'Hydrabug',
    subtitle: 'AI-Based Autonomous Lake Cleaning Boat',
    description:
      'An autonomous boat that navigates lake surfaces, identifies floating waste using computer vision, and collects it without human intervention. Presented at TN Startup Thiruvizha 2024.',
    tech: ['Python', 'OpenCV', 'CNN', 'ESP32', 'Arduino', 'Raspberry Pi'],
    features: ['Autonomous navigation', 'Waste detection', 'Computer vision', 'Lake cleaning automation'],
    presented: 'TN Startup Thiruvizha 2024',
    category: 'Robotics',
    image: 'hydrabug',
  },
  {
    id: 'smart-dustbin',
    title: 'Smart Dustbin',
    subtitle: 'AI Waste Classification System',
    description:
      'A smart bin that uses a trained CNN model to classify waste as biodegradable or non-biodegradable in real time and automatically opens the matching compartment.',
    tech: ['TensorFlow', 'CNN', 'OpenCV', 'Arduino', 'ESP32'],
    features: ['Waste classification', 'Biodegradable detection', 'Non-biodegradable detection', 'Automatic lid opening'],
    category: 'Computer Vision',
    image: 'dustbin',
  },
  {
    id: 'water-leakage-detection',
    title: 'Water Leakage Detection',
    subtitle: 'ML-Based Leak Detection & Monitoring',
    description:
      'A sensor-driven system that detects water leakage patterns using a Random Forest model and surfaces live status through a monitoring dashboard with mobile control.',
    tech: ['Machine Learning', 'Random Forest', 'ESP32', 'Arduino'],
    features: ['Leak detection', 'Monitoring dashboard', 'Mobile control'],
    category: 'Smart Systems',
    image: 'leak',
  },
  {
    id: 'lora-emergency-alert',
    title: 'LoRa Emergency Alert System',
    subtitle: 'Off-Grid Disaster Communication',
    description:
      'A long-range emergency alert platform that shares GPS location and distress signals over LoRa, enabling communication during disasters when cellular networks are down.',
    tech: ['LoRa', 'ESP32', 'GPS'],
    features: ['Emergency alerts', 'GPS location sharing', 'Disaster communication', 'Works without cellular networks'],
    category: 'Embedded Systems',
    image: 'lora',
  },
];

export const certifications = [
  { title: 'Artificial Intelligence Training Program', issuer: 'Blend Vidya Edutech' },
  { title: 'Networking Essentials', issuer: 'Cisco' },
  { title: 'Microsoft 365 Fundamentals', issuer: 'Microsoft' },
  { title: 'Microsoft 365 Advanced', issuer: 'Microsoft' },
  { title: 'MySQL', issuer: 'Infosys Springboard' },
  { title: 'Introduction to IoT', issuer: 'Simplilearn' },
];

export const achievements = [
  {
    title: 'Organized a 24-Hour Inter-College Hackathon',
    description: 'Led end-to-end planning and execution of a 24-hour hackathon bringing together students across colleges.',
  },
  {
    title: 'Hydrabug at TN Startup Thiruvizha 2024',
    description: 'Showcased the autonomous lake-cleaning boat to Tamil Nadu\u2019s startup ecosystem.',
  },
  {
    title: 'Multiple AI & IoT Solutions Developed',
    description: 'Designed and deployed several independent AI and IoT systems addressing real environmental problems.',
  },
];

export const galleryCategories = ['All', 'AI', 'IoT', 'Robotics', 'Computer Vision', 'Smart Agriculture', 'Embedded Systems'];
