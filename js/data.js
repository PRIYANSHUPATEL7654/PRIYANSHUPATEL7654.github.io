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
    "I build AI-enabled web and mobile applications — from document intelligence and RAG pipelines to machine learning models and agent workflows.",
  about: [
    "Computer Science and Engineering graduate (B.Tech, Indus University, CGPA 9.33/10) with hands-on experience building mobile and AI-enabled applications.",
    "I work mainly with Python, Java, FastAPI, SQL and Firebase, and my project work spans document intelligence, machine learning and agentic workflows — taken all the way from data and models to deployed, production-style apps."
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
    { group: "Data Science & ML", icon: "chart", items: ["pandas", "NumPy", "scikit-learn", "Matplotlib", "Seaborn", "EDA", "NLP", "Classification", "Regression"] },
    { group: "Model Development", icon: "flask", items: ["Data preprocessing", "Feature scaling", "Cross-validation", "Hyperparameter tuning"] },
    { group: "AI & Backend", icon: "spark", items: ["FastAPI", "LangChain", "LangGraph", "CrewAI", "RAG", "MCP", "LLM integration & orchestration", "Prompt engineering", "Agentic AI"] },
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
        "Built Knowledge features for document uploads, summaries, search and retrieval-augmented answers, and Learn features for quizzes and study guidance.",
        "Implemented shared accounts and data across Knowledge, Learn, Money, Work and Intelligence, with financial analysis and task management features.",
        "Developed a FastAPI and PostgreSQL backend with SQLAlchemy, Alembic migrations and JWT authentication; deployed the frontend and backend using Cloudflare Pages, Neon and Render."
      ],
      stack: ["React", "Vite", "Python", "FastAPI", "Uvicorn", "Pydantic", "PostgreSQL", "SQLAlchemy", "Alembic", "psycopg", "JWT", "Argon2", "RAG", "Neon", "Render", "Cloudflare Pages"],
      live: "https://129cfcbb.nexus-ai-dv9.pages.dev/"
    },
    {
      id: "store",
      title: "Electronics Chatbot Store",
      subtitle: "Product Q&A and Order System",
      categories: ["AI / LLM", "Full-Stack"],
      summary:
        "An online electronics catalog and shopping assistant for product discovery, catalog-grounded questions and order placement.",
      points: [
        "Created a seeded catalog of 50 electronics products with category and search filters, product details and catalog-grounded answers; connected Gemini responses with a catalog-search fallback.",
        "Implemented admin product create, update and delete operations, order creation and PostgreSQL-backed order records that persist after refresh.",
        "Exposed store capabilities through MCP server tools for product and order operations."
      ],
      stack: ["React", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Gemini API", "MCP", "Render"],
      live: "https://electronics-chatbot-store-frontend.onrender.com/"
    },
    {
      id: "fasal",
      title: "FasalScope",
      subtitle: "AI Crop Planning and Leaf Screening",
      categories: ["Machine Learning", "Full-Stack"],
      summary:
        "A crop advisory app combining data-driven yield planning with image-based leaf screening.",
      points: [
        "Built a yield planner from 6,974 Gujarat records across 27 districts, 28 crops and 14 years, with dataset-driven district, crop and season dropdowns and multi-unit conversion.",
        "Preprocessed tabular data with one-hot encoding and compared Ridge, Random Forest and Extra Trees models using scikit-learn pipelines.",
        "Added leaf screening with a pretrained ONNX MobileNetV3 classifier and visual focus map; delivered it as an installable PWA and deployed the Dockerized app on Render."
      ],
      stack: ["React", "Vite", "Recharts", "PWA", "Python", "FastAPI", "pandas", "NumPy", "scikit-learn", "ONNX Runtime", "Pillow", "Docker", "Render"],
      live: "https://fasalscope.onrender.com/"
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
        "Implemented supplier and transaction search, purchase and sales tracking, monthly income/expense summaries and year-wise analysis; recalculated profit totals when records changed.",
        "Added Firebase email and Google sign-in, password recovery and persistent sessions, plus Excel import/export and PDF reports."
      ],
      stack: ["Java", "XML", "Android Studio", "Firebase Auth", "Cloud Firestore", "Realtime Database", "Excel / PDF export"],
      live: ""
    }
  ],

  education: [
    { period: "2025", title: "B.Tech, Computer Science & Engineering", place: "Indus University, Ahmedabad", detail: "CGPA 9.33 / 10", type: "Degree" },
    { period: "2021", title: "HSC, Science (Group A)", place: "Swastik Shishuvihar Higher Secondary School, Ahmedabad", detail: "75.07%", type: "School" },
    { period: "2019", title: "SSC", place: "Swastik English Secondary School, Ahmedabad", detail: "80.33%", type: "School" }
  ],

  training: [
    { period: "Ongoing", title: "Data Science and AI", place: "TOPS Technologies, Ahmedabad", detail: "Professional training — currently pursuing", type: "Training" },
    { period: "Coursework", title: "AWS Academy Cloud Foundations", place: "AWS Academy", detail: "Completed coursework", type: "Course" },
    { period: "Coursework", title: "AWS Academy Machine Learning Foundations", place: "AWS Academy", detail: "Completed coursework", type: "Course" },
    { period: "Coursework", title: "Introduction to C & C++", place: "Coursera", detail: "Completed coursework", type: "Course" }
  ]
};
