/* =========================================================
   PORTFOLIO CONTENT
   Edit this file to update the site — no other file needs
   to change when you add a project, skill or course.
   ========================================================= */
window.PORTFOLIO = {
  name: "Priyanshu Patel",
  fullName: "Priyanshu Sureshbhai Patel",
  roles: [
    "AI-Enabled Software Developer",
    "Artificial Intelligence & Machine Learning",
    "FastAPI & Python Developer",
    "Agentic AI & RAG Builder"
  ],
  intro:
    "Computer Science and Engineering graduate building mobile and AI-enabled applications with Python, Java, FastAPI, SQL and Firebase.",
  about: [
    "Computer Science and Engineering graduate (B.Tech, Indus University, CGPA 9.33/10) with hands-on experience developing mobile and AI-enabled applications.",
    "My project work spans document intelligence, machine learning and agent-based workflows, taking applications from data and models through to deployed, production-style systems."
  ],
  location: "Ahmedabad, Gujarat, India",
  email: "priyanshuspatel.7654@gmail.com",
  phone: "+91 6359237654",
  github: "https://github.com/PRIYANSHUPATEL7654",
  linkedin: "https://www.linkedin.com/in/priyanshu-patel-407265281/",
  resume: "assets/Priyanshu-Patel-Resume.pdf",
  languages: ["English (Professional)", "Hindi (Native)", "Gujarati (Native)"],

  stats: [
    { value: 9.33, decimals: 2, suffix: "", label: "B.Tech CGPA" },
    { value: 4, decimals: 0, suffix: "", label: "Featured projects" },
    { value: 3, decimals: 0, suffix: "", label: "Live deployments" },
    { value: 40, decimals: 0, suffix: "+", label: "Tools & technologies" }
  ],

  skills: [
    { group: "Languages", icon: "code", items: ["Python", "Java", "SQL", "XML", "Object-Oriented Programming"] },
    { group: "Data Science & Machine Learning", icon: "chart", items: ["pandas", "NumPy", "scikit-learn", "Matplotlib", "Seaborn", "Exploratory Data Analysis", "NLP", "Classification", "Regression"] },
    { group: "Model Development", icon: "flask", items: ["Data Preprocessing", "Feature Scaling", "Cross-Validation", "Hyperparameter Tuning"] },
    { group: "AI & Backend", icon: "spark", items: ["FastAPI", "LangChain", "LangGraph", "CrewAI", "RAG", "MCP", "LLM Integration and Orchestration", "Prompt Engineering", "Agentic AI"] },
    { group: "Databases & Cloud", icon: "db", items: ["PostgreSQL", "MySQL", "Firebase", "ChromaDB", "Neon", "Render", "Cloudflare Pages"] },
    { group: "Frameworks & Tools", icon: "tool", items: ["SQLAlchemy", "Alembic", "Git / GitHub", "Docker", "VS Code", "Android Studio", "Figma", "Canva"] }
  ],

  projects: [
    {
      id: "nexus",
      title: "NEXUS AI",
      subtitle: "Unified Personal AI Workspace",
      categories: ["AI / LLM", "Full-Stack"],
      summary:
        "A responsive AI workspace that brings personal knowledge, learning, money, work and intelligence tools together under shared accounts, profiles, files and data.",
      points: [
        "Built Knowledge features for document upload, summarization, search and retrieval-augmented answers, and Learn features for quizzes and study guidance.",
        "Implemented shared accounts and data across the Knowledge, Learn, Money, Work and Intelligence modules, including financial analysis and task management features.",
        "Developed a FastAPI and PostgreSQL backend with SQLAlchemy, Alembic migrations and JWT authentication; deployed the frontend and backend on Cloudflare Pages, Neon and Render."
      ],
      stack: ["React", "Vite", "Python", "FastAPI", "Uvicorn", "Pydantic", "PostgreSQL", "SQLAlchemy", "Alembic", "psycopg", "JWT Authentication", "pwdlib/Argon2", "RAG", "Neon", "Render", "Cloudflare Pages"],
      live: "https://nexus-ai-dv9.pages.dev"
    },
    {
      id: "store",
      title: "ElectroChat AI",
      subtitle: "3D AI Electronics Storefront",
      categories: ["AI / LLM", "Full-Stack"],
      summary:
        "An AI-powered electronics storefront that combines grounded product discovery, an interactive 3D storefront and safe demo ordering.",
      points: [
        "Made 82 products across 17 categories easier to explore with search, category and price sorting, product details, stock visibility, comparisons and an auto-rotating 3D featured-product carousel built with Three.js.",
        "Handled complex, independent multi-intent requests with Gemini and a deterministic catalog fallback, returning recommendations grounded in current catalog details, prices and stock.",
        "Closed account and checkout trust gaps with customer sign-in, account and order-status views, password-protected admin operations and PostgreSQL-backed orders; added MCP tools and a demo gateway preview that never processes payments."
      ],
      stack: ["React", "Vite", "Three.js", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Gemini API", "MCP", "Docker", "Render"],
      live: "https://electronics-chatbot-store-frontend.onrender.com/"
    },
    {
      id: "talentorbit",
      title: "TalentOrbit",
      subtitle: "AI Recruitment Automation Platform",
      categories: ["AI / LLM", "Full-Stack"],
      summary:
        "An AI recruitment automation platform that processes Gmail applications, builds structured candidate profiles, evaluates resumes and manages assessment and offer workflows for HR teams.",
      points: [
        "Automated resume intake from Gmail with PDF/DOCX extraction, OCR support, duplicate detection and structured candidate profiles matched against active job openings.",
        "Used Gemini for email classification, rubric-based ATS resume scoring and assessment generation with validated outputs and retry handling.",
        "Built timed assessments with autosave and integrity monitoring, secure offer acceptance, role-based authentication, HR dashboards and reports; deployed on Firebase Hosting and Render."
      ],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "PWA", "Firebase Auth", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Gemini", "Gmail API", "Docker", "Render", "Firebase Hosting"],
      live: "https://talentorbit-24c5b.web.app/"
    },
    {
      id: "managemart",
      title: "ManageMart",
      subtitle: "Inventory and Sales Management Application",
      categories: ["Android"],
      summary:
        "An Android app for managing inventory, suppliers, purchases and sales, with a dashboard for stock and business performance.",
      points: [
        "Built inventory add/edit workflows with supplier-linked records for quantity, unit, category, purchase price, transport cost and MRP; new stock entries automatically populate purchase history.",
        "Created a dashboard with low-stock indicators, top-supplier and most-ordered-item insights, category summaries and visual sales charts.",
        "Implemented supplier and transaction search, purchase and sales tracking, monthly income/expense summaries and year-wise analysis, with automatic profit recalculation when records change.",
        "Added Firebase email and Google sign-in, password recovery and persistent sessions, along with Excel import/export and PDF reports for purchase history and supplier records."
      ],
      stack: ["XML", "Java", "Android Studio", "Firebase Authentication", "Cloud Firestore", "Realtime Database", "Excel/PDF Import-Export"],
      live: ""
    }
  ],

  education: [
    { period: "2025", title: "B.Tech, Computer Science & Engineering", place: "Indus University, Ahmedabad", detail: "CGPA 9.33 / 10", type: "Degree" },
    { period: "2021", title: "HSC, Science (Group A)", place: "Swastik Shishuvihar Higher Secondary School, Ahmedabad", detail: "75.07%", type: "School" },
    { period: "2019", title: "SSC", place: "Swastik English Secondary School, Ahmedabad", detail: "80.33%", type: "School" }
  ],

  training: [
    { period: "Dec 2026", title: "Data Science and AI", place: "TOPS Technologies, Ahmedabad", detail: "Professional training — completed", type: "Training" },
    { period: "Coursework", title: "AWS Academy Cloud Foundations", place: "AWS Academy", detail: "Completed coursework", type: "Course" },
    { period: "Coursework", title: "AWS Academy Machine Learning Foundations", place: "AWS Academy", detail: "Completed coursework", type: "Course" },
    { period: "Coursework", title: "Introduction to C & C++", place: "Coursera", detail: "Completed coursework", type: "Course" }
  ]
};
