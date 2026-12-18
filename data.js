/* ==========================================================================
   S.N. MOURYA - RESUME DATA STORE (VERBATIM SYNC WITH CURRENT RESUME)
   ========================================================================== */

const portfolioData = {
  personal: {
    name: "S.N. MOURYA",
    role: "Associate Software Engineer, Java, Spring Boot, React.js, SQL, and AI Integration",
    location: "Bengaluru, Karnataka, India (Open to Relocate)",
    phone: "+91 8688610728",
    email: "s.n.mourya2005@gmail.com",
    github: "https://github.com/snmourya2005",
    linkedin: "https://www.linkedin.com/in/mourya-sn-1011792b6/",
    leetcode: "https://leetcode.com/u/ytUtdYUYwr/",
    portfolioUrl: "https://portfolio-mocha-theta-14.vercel.app/",
    profileSummary: "Associate Software Engineer (B.Tech CSE - AI & ML, 2026) with 8 months of internship experience building REST APIs and microservices using Java 17, Spring Boot, Hibernate/JPA, React.js, SQL, PostgreSQL, Docker, and OpenAI and Gemini APIs. Experienced in normalized relational database design, JWT authentication, and full-stack web development.",
    stats: [
      { number: "8 Mo", label: "Software Developer Internship (JSpiders)" },
      { number: "2+", label: "Enterprise Full-Stack & AI Systems" },
      { number: "7.57", label: "CGPA / 10.0 (B.Tech CSE - AI & ML)" },
      { number: "100%", label: "Deterministic LLM Validation & Fallbacks" }
    ]
  },

  skills: [
    {
      category: "Languages",
      icon: "☕",
      skills: [
        "Java 17 (Core, OOP, Collections, Streams, Multithreading)",
        "SQL",
        "JavaScript (ES6+)",
        "Python (Basics)"
      ]
    },
    {
      category: "Backend",
      icon: "⚙️",
      skills: [
        "Spring (Boot, MVC, Security, Data JPA)",
        "JWT",
        "Hibernate",
        "REST APIs",
        "Microservices",
        "SOLID",
        "Design Patterns (Basics)"
      ]
    },
    {
      category: "Frontend",
      icon: "⚛️",
      skills: [
        "React.js (Hooks, State Management)",
        "HTML5",
        "CSS3",
        "Tailwind CSS"
      ]
    },
    {
      category: "Databases",
      icon: "🗄️",
      skills: [
        "PostgreSQL",
        "Oracle SQL",
        "Schema Normalization",
        "ACID Transactions",
        "Query Indexing"
      ]
    },
    {
      category: "AI & LLMs",
      icon: "🧠",
      skills: [
        "Spring AI",
        "OpenAI & Gemini APIs",
        "Prompt Engineering",
        "RAG",
        "MCP",
        "Vector DB",
        "Embeddings"
      ]
    },
    {
      category: "Tools & Cloud",
      icon: "🛠️",
      skills: [
        "Agile Scrum",
        "SDLC",
        "Git & GitHub",
        "Maven",
        "Postman",
        "Docker",
        "JUnit 5",
        "AWS (Basics)",
        "Kafka (Basics)",
        "Kubernetes (Basics)"
      ]
    }
  ],

  dsaTopics: [
    { name: "Arrays & Two Pointers", icon: "📊" },
    { name: "Hashing & HashMaps", icon: "🔑" },
    { name: "Stacks & Queues", icon: "🥞" },
    { name: "Linked Lists", icon: "🔗" },
    { name: "Recursion & Backtracking", icon: "🔄" },
    { name: "Greedy & Dynamic Programming", icon: "🎯" },
    { name: "Trees & Graphs", icon: "🌳" },
    { name: "Big-O Complexity", icon: "⚡" }
  ],

  projects: [
    {
      id: "healthcare-bot",
      title: "AI Health Triage & Decision Support Platform",
      demoName: "Live Demo",
      liveUrl: "https://ai-health-checker-frontend.vercel.app/",
      backendRepo: "https://github.com/snmourya2005/ai_health_checker",
      frontendRepo: "https://github.com/snmourya2005/ai-health-checker-frontend",
      badge: "Enterprise Full Stack & AI-Integrated",
      tech: ["Java 17", "Spring Boot", "Spring AI", "OpenAI and Gemini APIs", "Prompt Engineering", "React.js", "Docker", "RESTful APIs"],
      shortDesc: "Engineered an AI health triage app using Spring AI, OpenAI, and Gemini APIs to classify symptom risk tiers.",
      bullets: [
        "Engineered an AI health triage app using Spring AI, OpenAI, and Gemini APIs to classify symptom risk tiers.",
        "Designed few-shot prompt templates enforcing strict JSON schema rules for structured LLM outputs.",
        "Enforced Java exception-handling validation guards and fallback rules to catch malformed LLM outputs.",
        "Validated REST endpoints in Postman and integrated a React.js frontend for symptom triage workflows.",
        "Containerized backend services with Docker for consistent local and cloud deployment."
      ],
      interactiveType: "chatbot",
      interactiveLabel: "⚡ Launch Interactive Simulator"
    },
    {
      id: "courier-logistics",
      title: "Courier Logistics & Supply Chain Tracking Platform",
      demoName: "Live Demo",
      liveUrl: "https://logistics-courier-front-end.vercel.app/",
      backendRepo: "https://github.com/snmourya2005/Logistics-Courier-Backend",
      frontendRepo: "https://github.com/snmourya2005/Logistics-Courier-FrontEnd",
      badge: "Enterprise Full Stack Logistics",
      tech: ["Java 17", "Spring Boot", "Spring Security", "Microservices", "React.js", "PostgreSQL", "Docker", "JWT", "RESTful APIs", "Maven"],
      shortDesc: "Developed a full-stack parcel booking and tracking platform with RBAC for customers, staff, and admins.",
      bullets: [
        "Developed a full-stack parcel booking and tracking platform with RBAC for customers, staff, and admins.",
        "Implemented dispatch state transitions and consignment pricing logic across Spring Boot microservices.",
        "Normalized PostgreSQL schemas with ACID transactions and audit logs for shipment status updates.",
        "Integrated a React.js frontend with Spring Boot REST APIs for parcel booking and tracking.",
        "Secured endpoints with stateless JWT authentication, input validation, and Docker containerization."
      ],
      interactiveType: "logistics-explorer",
      interactiveLabel: "⚡ Launch Interactive Simulator"
    }
  ],

  experience: [
    {
      role: "Software Developer Intern",
      company: "JSpiders",
      location: "Bengaluru, India",
      period: "Jan 2026 - Aug 2026",
      highlights: [
        "Built Java 17 REST APIs and microservices using Spring Boot, Spring MVC, and Spring Data JPA.",
        "Structured layered OOP modules with exception handling across controller, service, and repository tiers.",
        "Modeled normalized Oracle SQL schemas, joins, and column indexes across relational tables.",
        "Validated JSON REST endpoints in Postman and debugged pre-release defects across SDLC workflows.",
        "Authored JUnit 5 unit tests and collaborated in GitHub peer code reviews and Agile Scrum standups."
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech, Computer Science Engineering (AI & ML)",
      institution: "Anantha Lakshmi Institute of Technology and Sciences, Anantapur",
      location: "Anantapur, Andhra Pradesh",
      period: "Sep 2022 - Jun 2026",
      score: "CGPA: 7.57 / 10.0"
    }
  ],

  certifications: [
    {
      title: "Full-Stack Java Development",
      issuer: "JSpiders",
      icon: "🏆"
    },
    {
      title: "Prompt Engineering",
      issuer: "ExcelR",
      icon: "🤖"
    },
    {
      title: "Participant, Smart India Hackathon",
      issuer: "Smart India Hackathon",
      icon: "🚀"
    },
    {
      title: "Agile Process & Software Engineering",
      issuer: "Certified",
      icon: "📜"
    }
  ]
};
