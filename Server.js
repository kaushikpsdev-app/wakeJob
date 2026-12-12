const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, "database.json");

app.use(express.json());
app.use(express.static(__dirname));

const initialData = {
  candidates: [
    {
      id: "CAND-101",
      category: "College Student / Fresher",
      name: "Kaushik Kothandaraman",
      city: "Chennai",
      organization: "Velammal Engineering College",
      details: "B.E. CSE • Final Year",
      purpose: "Fresher Full-Time Job",
      availDate: "Immediate",
      skills: "Full-Stack Web Dev, Node.js, Python, SQL",
      recommended: true,
      resumeSummary: "Built NextStep India job & internship portal with UPI integration and REST APIs."
    },
    {
      id: "CAND-102",
      category: "College Student / Fresher",
      name: "Suman",
      city: "Chennai",
      organization: "Velammal Engineering College",
      details: "B.Tech IT • Final Year",
      purpose: "College Internship",
      availDate: "2026-12-20",
      skills: "React.js, HTML5, CSS3, JavaScript",
      recommended: true,
      resumeSummary: "Designed responsive web dashboards and frontend interfaces. Seeking paid internship."
    },
    {
      id: "CAND-103",
      category: "College Student / Fresher",
      name: "Aravindhan K.",
      city: "Chennai",
      organization: "Anna University, Chennai",
      details: "B.E. CSE • 2026 Batch (8.6 CGPA)",
      purpose: "Fresher Full-Time Job",
      availDate: "Immediate",
      skills: "Python, Django, MySQL, Git",
      recommended: true,
      resumeSummary: "Built a full-stack college attendance system & e-commerce REST API."
    },
    {
      id: "CAND-104",
      category: "College Student / Fresher",
      name: "Priyadharshini M.",
      city: "Chennai",
      organization: "Loyola-ICAM College of Engineering",
      details: "B.E. CSE • 3rd Year",
      purpose: "College Internship",
      availDate: "2027-01-05",
      skills: "Java, Spring Boot, PostgreSQL",
      recommended: false,
      resumeSummary: "Strong OOP fundamentals and database design experience (300+ LeetCode)."
    },
    {
      id: "CAND-105",
      category: "College Student / Fresher",
      name: "Keerthana R.",
      city: "Chennai",
      organization: "St. Joseph's College of Engineering",
      details: "B.Tech AI & DS • Final Year",
      purpose: "College Internship",
      availDate: "2026-12-18",
      skills: "Machine Learning, Pandas, TensorFlow",
      recommended: true,
      resumeSummary: "Built Tamil-English OCR document scanner and sentiment analysis web app."
    },
    {
      id: "CAND-106",
      category: "College Student / Fresher",
      name: "Ananya Narayanan",
      city: "Chennai",
      organization: "SSN College of Engineering",
      details: "B.Tech IT • 3rd Year",
      purpose: "College Internship",
      availDate: "2027-01-10",
      skills: "Node.js, Express, MongoDB, AWS",
      recommended: false,
      resumeSummary: "Hackathon finalist. Built real-time chat and payment-integrated web apps."
    },
    {
      id: "CAND-107",
      category: "Experienced Employee",
      name: "Mohammed Farhan R.",
      city: "Chennai / Bengaluru",
      organization: "TechNova Embedded Systems",
      details: "IoT Firmware Engineer • 2 Years Exp",
      purpose: "Experienced Full-Time Role",
      availDate: "15 Days Notice",
      skills: "C, C++, Embedded IoT, Python",
      recommended: true,
      resumeSummary: "Developed smart logistics telemetry firmware using ESP32 and Python cloud APIs."
    },
    {
      id: "CAND-108",
      category: "Experienced Employee",
      name: "Vigneshwaran P.",
      city: "Chennai / Remote",
      organization: "AppCraft Digital Pvt Ltd",
      details: "Mobile App Developer • 1.5 Years Exp",
      purpose: "Experienced Full-Time Role",
      availDate: "Immediate",
      skills: "Flutter, Dart, Firebase, Android",
      recommended: false,
      resumeSummary: "Published 2 production apps on Google Play Store with push notifications."
    }
  ]
};

function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.get("/api/candidates", (req, res) => {
  res.json(readDB().candidates);
});

app.post("/api/candidates", (req, res) => {
  const db = readDB();
  const newProfile = {
    id: "CAND-" + (101 + db.candidates.length),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  db.candidates.unshift(newProfile);
  writeDB(db);
  res.status(201).json(newProfile);
});

app.listen(PORT, () => {
  readDB();
  console.log("NextStep India Server & Database running at http://localhost:" + PORT);
});
