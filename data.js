// ===================== DATA =====================
const PORTFOLIO_DATA = {
  person: {
    name: "Khusnul Fikroh Adillah",
    title: "Portfolio",
    role: "Data Analyst | Business & Systems Analyst",
    intro: "Information Systems graduate who bridges business needs, data, and systems, from BRD, FSD, and UAT documentation to data analysis with Python and Power BI.",
    photo: "",                       // e.g. "me.jpg" (replaces the pixel avatar everywhere)
    location: "Tangerang City, Banten, Indonesia",
    cv: "https://drive.google.com/uc?export=download&id=1vcvSvWimoiqesmYR6Gt76eejKJ9GOMy-"
  },
  // Form kontak: tempel endpoint Formspree kamu di sini (lihat panduan). Email tujuan diatur di dashboard Formspree, tidak ada di file ini.
  contact: { formEndpoint: "https://formspree.io/f/mbgyjpva" },
  links: {
    github: "https://github.com/AdilahKf",
    linkedin: "https://www.linkedin.com/in/adilahkf/",
    portfolio: "https://adilahkf.my.canva.site/"
  },
  about: {
    summary: "Information Systems graduate (GPA 3.68/4.00) bridging business needs, data, and systems. Looking for internships and jobs in data analysis, business analysis, and systems analysis.",
    highlights: [
      "Information Systems graduate, GPA 3.68/4.00",
      "Open to data, business, and systems analysis roles",
      "Indonesian (native), English (intermediate)"
    ],
    details: [
      "Bachelor of Information Systems, Universitas Pamulang (2022 – 2026).",
      "Looking for internships and jobs in data analysis, business analysis, and systems analysis.",
      "Languages: Indonesian (native), English (intermediate, TOEFL Prediction 450).",
      "Published author: two articles in the Journal of Information Systems and Business Technology (2025, 2026) and one co-authored community service article (2025)."
    ]
  },
  skills: {
    summary: "Data analysis with Python and Power BI, business and systems analysis documentation, and web development with PHP and MySQL.",
    highlights: [
      "Python, SQL, Power BI, Excel",
      "BRD, FSD, UAT, UML, ERD, Agile Scrum",
      "PHP, MySQL, Bootstrap, Figma"
    ],
    items: [
      "Python (Pandas, Scikit-learn, Matplotlib)", "SQL (MySQL)", "Power BI", "Excel", "Looker Studio",
      "K-Means Clustering", "BRD", "FSD", "UAT", "UML", "ERD", "Agile Scrum", "Draw.io", "Figma",
      "PHP", "HTML / CSS", "Bootstrap", "VS Code", "GitHub documentation", "Technical and scientific writing",
      "Communication", "Problem solving", "Teamwork", "Indonesian (native)", "English (intermediate)"
    ]
  },
  experience: {
    summary: "Information System Intern at PT Marga Trans Nusantara (Jasa Marga Group), digitizing paper-based asset records and building a contract monitoring dashboard.",
    highlights: [
      "Digitized records of 226 asset types",
      "Designed a 9-table MySQL database",
      "Built a real-time contract dashboard"
    ],
    items: [
      {
        role: "Information System Intern",
        company: "PT Marga Trans Nusantara (Jasa Marga Group), Parigi Baru, South Tangerang",
        period: "April 2025 – July 2025",
        points: [
          "Digitized paper-based asset records into a centralized system with a 3-level classification (13 categories, 54 subcategories, 226 asset types), making recording faster, more consistent, and easier to trace.",
          "Designed a 9-table MySQL database with relations between work units, divisions, and users as the data foundation for two internal systems.",
          "Built a contract monitoring dashboard that brings together contract summaries, job details, and real-time invoice status.",
          "Developed both web apps with PHP, MySQL, Bootstrap, and jQuery DataTables, including Excel/PDF export via PHPSpreadsheet."
        ]
      }
    ]
  },
  education: {
    summary: "Bachelor of Information Systems, Universitas Pamulang, GPA 3.68/4.00. Published author of three academic articles.",
    highlights: [
      "S1 Information Systems, GPA 3.68/4.00",
      "Universitas Pamulang, 2022 – 2026",
      "3 journal and community service articles"
    ],
    items: [
      {
        school: "Universitas Pamulang, South Tangerang",
        degree: "Bachelor of Information Systems (GPA 3.68/4.00)",
        period: "2022 – 2026",
        activities: "Relevant coursework: Systems Analysis & Design (UML, ERD), Business Process Modeling, Database Design, Business Intelligence, Systems Testing & QA. Publications: first author of two articles in the Journal of Information Systems and Business Technology (2025, 2026) and co-author of one community service article (2025)."
      }
    ]
  },
  certification: {
    summary: "Training and certificates in programming, data analytics, English proficiency, and technology seminars.",
    highlights: [
      "Programming Training, LSP Universitas Pamulang",
      "Data Analytics Mini Course (RevoU)",
      "TOEFL Prediction Test, score 450"
    ],
    items: [
      { name: "Programming Training (structured programming and OOP, database access, debugging, unit testing, code documentation)", issuer: "Professional Certification Agency (LSP), Universitas Pamulang", year: "June 2026" },
      { name: "TOEFL Prediction Test (score 450)", issuer: "Language Institute, Universitas Pamulang", year: "June 2025" },
      { name: "Data Analytics Mini Course (data cleaning, Python on Google Colab, Looker Studio dashboards)", issuer: "RevoU", year: "February 2025" },
      { name: "Magenta BUMN Participant Onboarding", issuer: "Magenta Learning Management System", year: "April 2025" },
      { name: "Participant, 2nd International Conference on Emerging Technologies and Sustainability (ICETS 2024)", issuer: "Universitas Pamulang & Universiti Malaysia Terengganu", year: "August 2024" },
      { name: "Participant, National Seminar \"Unlocking the Potential of Big Data Knowledge Towards the Era of Society 5.0\"", issuer: "Universitas Pamulang", year: "November 2022" },
      { name: "Participant, BUMN Startup Day 2022", issuer: "Ministry of State-Owned Enterprises", year: "September 2022" }
    ]
  },
  projects: {
    summary: "Systems analysis documentation, retail analytics with Power BI, and customer segmentation with machine learning.",
    highlights: [
      "Netropolis Gaming Space: BRD, FSD, 65 UAT scenarios",
      "Retail Analytics: 1.07M transactions, Power BI",
      "Customer Segmentation with K-Means"
    ],
    items: [
      {
        name: "Netropolis Gaming Space Management Information System (Thesis), Sept 2025 – Oct 2026",
        tech: ["Agile Scrum", "UML", "Figma", "PHP", "MySQL", "CSS"],
        desc: "Analyzed the manual reservation process through observation, interviews, and questionnaires, then documented it in a BRD (as-is and to-be flows, 6 business requirements, 2 integration requirements). Translated it into an FSD with 15 functional and 9 non-functional requirements, 22 use cases with scenarios and activity diagrams, and UI designs for 4 user roles. Designed 65 UAT scenarios with a traceability matrix from business requirements to testing, and managed development with Agile Scrum (product backlog, 3 sprints, reviews, and retrospectives) until the web system was built.",
        link: "https://github.com/AdilahKf/netropolis-system-analysis-docs"
      },
      {
        name: "Retail Sales & Customer Analytics Dashboard, Sept 2026 – Oct 2026",
        tech: ["Python (pandas)", "Power BI", "Figma"],
        desc: "Cleaned and reconciled 1.07 million transactions with pandas, separating duplicates, returns, and invalid data. Built a 3-page Power BI dashboard and RFM customer segmentation (6 segments). Found that the top 20% of products generate 78% of revenue, and that 709 At Risk customers worth £1.52 million are a strong target for a reactivation campaign.",
        link: "https://github.com/AdilahKf/retail-sales-analysis"
      },
      {
        name: "Customer Segmentation with K-Means Clustering, May 2025 – Aug 2025",
        tech: ["Python", "Scikit-learn", "Matplotlib"],
        desc: "Ran K-Means clustering (k=3) on retail sales data with full preprocessing (scaling, encoding, outlier removal) and PCA visualization. Identified high-value segments and recommended loyalty programs and seasonal promotions.",
        link: "https://github.com/AdilahKf/clustering-project"
      }
    ]
  }
};
// ===================== END OF DATA =====================
