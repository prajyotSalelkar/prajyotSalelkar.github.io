/**
 * Portfolio Content & Configuration for "The Salelkar Dispatch"
 * Edit this file to update projects, skills, academics, or your Web3Forms key.
 */
window.DISPATCH_DATA = {
  config: {
    // Get a free public access key at https://web3forms.com/ for prajyotsalelkar08@gmail.com
    // Paste your key below to enable direct form delivery on GitHub Pages.
    web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    resumePath: "assets/Prajyot_Salelkar_Resume.pdf"
  },

  profile: {
    name: "Prajyot Salelkar",
    masthead: "The Salelkar Dispatch",
    kicker: "Systems · Cloud · Security · Full-Stack",
    role: "MCA Candidate · Goa University",
    location: "Goa, India",
    status: "Open to Internships & Roles",
    email: "prajyotsalelkar08@gmail.com",
    altEmail: "salelkarprajyot@gmail.com",
    phone: "(+91) 8010312553",
    github: "https://github.com/prajyotSalelkar",
    linkedin: "https://www.linkedin.com/in/prajyot-salelkar-b39215398",
    headline: "Engineering Isolated Cloud Labs, Encrypted Web Platforms & Edge IoT Systems.",
    dek: "Computer Science graduate pursuing an MCA at Goa University — building practical infrastructure, full-stack web apps, and applied computer-vision systems.",
    bio: "From provisioning private VPC cybersecurity training labs on Google Cloud with Terraform and noVNC, to shipping real-time local service marketplaces with AES-256-GCM encrypted chat and training EfficientNet-B0 wildlife classifiers — I enjoy taking software from architecture diagrams to working systems.",
    languages: ["English", "Hindi", "Konkani", "Marathi"],
    interests: [
      "Badminton & Football",
      "Photography",
      "Cooking",
      "Travelling & Nature Exploration"
    ]
  },

  skills: [
    {
      category: "Languages",
      items: ["Java", "C", "Python", "JavaScript", "HTML", "CSS"]
    },
    {
      category: "Frameworks & Web",
      items: ["Node.js", "Express.js", "Next.js", "React", "Flask"]
    },
    {
      category: "Cloud & Infrastructure",
      items: ["Google Cloud Platform", "Cloud Run", "Compute Engine", "VPC & Firewall Rules", "Cloud Scheduler", "Terraform", "Docker", "noVNC"]
    },
    {
      category: "Databases & Caching",
      items: ["MySQL", "Supabase (PostgreSQL + PostGIS)", "Firebase (Auth / Firestore / RTDB)", "Redis (Upstash)"]
    },
    {
      category: "ML / AI & Vision",
      items: ["EfficientNet-B0", "PyTorch", "Transfer Learning", "Model Evaluation & Fine-Tuning", "Pillow", "Flask Inference API"]
    },
    {
      category: "Tools, Shell & OS",
      items: ["Git", "GitHub", "Android Studio", "Eclipse", "Jupyter Notebook", "Google Colab", "OpenStreetMap / Leaflet", "Bash", "PowerShell", "Git Bash", "Linux (Kali, Ubuntu, Parrot OS)", "Windows"]
    }
  ],

  projects: [
    {
      id: "cyberlab",
      code: "DOSSIER-01",
      title: "CyberLab",
      subtitle: "Cloud-Based Cybersecurity Training Platform",
      category: "Cloud & Security",
      year: "2026",
      repoUrl: "",
      summary: "An on-demand cloud cybersecurity laboratory platform where students spin up an isolated Parrot OS attacker VM and a Metasploitable 3 target VM pair, streaming the attacker desktop straight into the browser via noVNC.",
      highlights: [
        "Engineered per-student network isolation inside a private GCP VPC with zero public IPs and dynamic tag-based firewall rules (ls-<sessionId>).",
        "Streamed interactive Parrot OS desktops over HTTPS/WSS using a Node.js Cloud Run orchestrator and a noVNC WebSocket reverse proxy.",
        "Automated idle-lab cleanup (15-minute timeout) using Cloud Scheduler and Cloud Run, provisioning base infrastructure with Terraform.",
        "Built the admin dashboard (user control, system switches, force-stop labs), profile page, lab lifecycle logic, and golden VM templates."
      ],
      stack: ["Google Cloud", "Cloud Run", "Compute Engine", "VPC", "Terraform", "Node.js", "Docker", "Firebase Auth", "Firestore", "noVNC"],
      diagram:
`[ Student Browser ] --HTTPS/WSS--> [ Firebase SPA + Cloud Run ]
                                                |
                                    Direct VPC Egress (10.10.0.0/24)
                                                v
                       +----------------------------------------+
                       |  GCP Private VPC (Zero Public IPs)     |
                       |  [Parrot OS :6080] <--> [Target VM]    |
                       |     Dynamic Tag: ls-<sessionId>        |
                       +----------------------------------------+`
    },
    {
      id: "localserve",
      code: "DOSSIER-02",
      title: "LocalServe",
      subtitle: "Full-Stack Local Services Marketplace",
      category: "Full-Stack Web",
      year: "2025",
      repoUrl: "https://github.com/prajyotSalelkar/LocalServe",
      summary: "A full-stack web platform connecting customers with verified local service providers (plumbing, electrical, and home maintenance) with geospatial discovery, encrypted messaging, and integrated payments.",
      highlights: [
        "Built frontend interfaces and server-side API routes using Next.js App Router with Supabase (PostgreSQL + PostGIS) for auth, data storage, and real-time updates.",
        "Implemented two-tier KYC verification, real-time calendar booking, and AES-256-GCM encrypted in-app chat backed by Upstash Redis caching.",
        "Integrated Razorpay for secure payments, Cloudinary for document and media storage, and Leaflet with OpenStreetMap for nearby provider discovery."
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "PostGIS", "Upstash Redis", "Razorpay", "Cloudinary", "Leaflet", "OpenStreetMap"],
      diagram:
`[ Next.js App Router ] ---> [ Supabase (Auth + PostgreSQL/PostGIS) ]
        |---> [ Upstash Redis Cache ] + [ AES-256-GCM Chat ]
        |---> [ Razorpay Checkout ]   + [ Cloudinary Media ]
        +---> [ Leaflet + OpenStreetMap Geolocation ]`
    },
    {
      id: "zoion",
      code: "DOSSIER-03",
      title: "Zoion-Flashlight",
      subtitle: "AI Animal Image Classifier",
      category: "ML / Computer Vision",
      year: "2025",
      repoUrl: "https://github.com/prajyotSalelkar/Zoion-Flashlight",
      summary: "An AI image identification system trained via transfer learning to classify photos into 15 animal species with calibrated confidence gating — explicitly flagging low-confidence inputs as unidentified.",
      highlights: [
        "Fine-tuned an EfficientNet-B0 PyTorch model across 15 animal classes using class-aware augmentation and sampling on an imbalanced 5,999-image dataset.",
        "Built a data preparation, training, and evaluation pipeline generating dataset distribution diagnostics and confusion matrices.",
        "Created a Flask inference server (/predict, /classes) with automatic EXIF rotation handling, top-5 probability breakdown, and a configurable confidence threshold (default 55%)."
      ],
      stack: ["Python", "PyTorch", "EfficientNet-B0", "Transfer Learning", "Flask", "Pillow", "HTML"],
      diagram:
`[ Image Upload ] --> [ EXIF Fix + Resize ] --> [ EfficientNet-B0 ]
                                                      |
                        +-----------------------------+
                        v                             v
             Conf >= 55%: Animal + Top-5    Conf < 55%: Unidentified`
    },
    {
      id: "parkking",
      code: "DOSSIER-04",
      title: "Park-King",
      subtitle: "Smart Parking System (IoT)",
      category: "IoT & Mobile",
      year: "2024",
      repoUrl: "",
      summary: "An end-to-end IoT smart parking solution pairing physical infrared slot sensors and ESP32 WROOM microcontrollers with real-time Firebase telemetry and an Android mobile application.",
      highlights: [
        "Detected live parking slot occupancy using IR sensors wired to an ESP32 WROOM controller relaying real-time state updates to Firebase.",
        "Equipped each slot with a unique QR code for user check-in authentication and historical session tracking.",
        "Implemented admin controls to flag out-of-service slots, inspect user issue reports, and audit complete parking logs using an incremental Waterfall workflow."
      ],
      stack: ["ESP32 WROOM", "IR Sensors", "Firebase Realtime DB", "Cloud Firestore", "Android", "QR Auth"],
      diagram:
`[ IR Sensors ] --> [ ESP32 WROOM (Wi-Fi) ] --> [ Firebase RTDB & Firestore ]
                                                        |
                                                        v
                     [ Android App: Live Slots · QR Check-In · Admin Logs ]`
    }
  ],

  education: [
    {
      period: "2025 – 2027",
      degree: "MCA — Master of Computer Applications",
      institution: "Goa University",
      note: "Pursuing · Completed First Year"
    },
    {
      period: "2022 – 2025",
      degree: "B.Sc. Computer Science",
      institution: "Govt. College of Arts, Science & Commerce, Sanquelim",
      note: "Undergraduate Degree in Computer Science"
    },
    {
      period: "2020 – 2022",
      degree: "HSSC (12th Grade)",
      institution: "Siddharth Bandodkar Higher Secondary School, Velguem",
      note: "Goa Board"
    },
    {
      period: "2015 – 2020",
      degree: "SSC (10th Grade)",
      institution: "Progress High School, Sanquelim",
      note: "Goa Board"
    }
  ],

  certifications: [
    {
      title: "10-Day Hands-On Workshop — \"Introduction to Python\"",
      issuer: "IBM India",
      year: "2025"
    },
    {
      title: "Google DevFest Goa 2025 — AI & Intelligent Agents",
      issuer: "GDG Goa",
      year: "2025"
    },
    {
      title: "Hackathon — ConquerIt",
      issuer: "Putzmeister Concrete Machine Pvt. Ltd.",
      year: "2024"
    },
    {
      title: "NextGen Scholar Program — 30-Hour Workshop",
      issuer: "Lenovo Leap",
      year: "Workshop"
    }
  ],

  achievements: [
    {
      title: "Tech Team Member — InfoFest, Goa University",
      detail: "Contributed to technical operations for one of the largest annual technology festivals in Goa."
    },
    {
      title: "Event Organiser — Taluka-Level Badminton Doubles Tournament",
      detail: "Co-organised a 16-team tournament, managing team coordination, scheduling, and on-ground event operations."
    }
  ]
};
