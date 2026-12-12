const MERCHANT_UPI = "kaushikpsdev@okhdfcbank";
const MERCHANT_NAME = "Kaushik psdev";
const TOTAL_PAYABLE = "23.60";

const companies = [
  { companyId: "COMP-01", company: "TCS (Tata Consultancy Services)", role: "Graduate Trainee & Software Intern", type: "Fresher Job", location: "Chennai / Pan India", stipend: "₹3.6 LPA", skills: "Java, Python, SQL" },
  { companyId: "COMP-02", company: "Zoho Corporation", role: "Web Development Summer Intern", type: "Internship", location: "Chennai (Estancia)", stipend: "₹15,000 / month", skills: "HTML, CSS, JS, C++" },
  { companyId: "COMP-03", company: "Infosys", role: "Systems Engineer Fresher", type: "Fresher Job", location: "Bengaluru / Chennai", stipend: "₹3.6 LPA", skills: "Python, DBMS, OOPS" },
  { companyId: "COMP-04", company: "Freshworks", role: "Frontend UI/UX Intern", type: "Internship", location: "Chennai", stipend: "₹20,000 / month", skills: "React, Figma, CSS" },
  { companyId: "COMP-05", company: "Wipro", role: "Project Engineer (2026-27 Batch)", type: "Fresher Job", location: "Chennai / Hyderabad", stipend: "₹3.5 LPA", skills: "Java, Cloud Basics" },
  { companyId: "COMP-06", company: "HCLTech", role: "Cloud & Networking Intern", type: "Internship", location: "Chennai (Navalur)", stipend: "₹12,000 / month", skills: "Linux, AWS, Networking" },
  { companyId: "COMP-07", company: "Cognizant", role: "Programmer Analyst Trainee", type: "Fresher Job", location: "Chennai / Coimbatore", stipend: "₹4.0 LPA", skills: "C#, .NET, SQL" },
  { companyId: "COMP-08", company: "Accenture India", role: "Associate Software Engineer", type: "Fresher Job", location: "Bengaluru / Chennai", stipend: "₹4.5 LPA", skills: "Full Stack, Agile" },
  { companyId: "COMP-09", company: "Capgemini", role: "Data Analytics College Intern", type: "Internship", location: "Mumbai / Chennai", stipend: "₹14,000 / month", skills: "Excel, PowerBI, Python" },
  { companyId: "COMP-10", company: "Tech Mahindra", role: "Junior QA & Testing Engineer", type: "Fresher Job", location: "Chennai / Pune", stipend: "₹3.25 LPA", skills: "Selenium, Manual Testing" },
  { companyId: "COMP-11", company: "LTIMindtree", role: "Graduate Engineer Trainee", type: "Fresher Job", location: "Chennai / Mumbai", stipend: "₹4.0 LPA", skills: "Java, Spring Boot" },
  { companyId: "COMP-12", company: "Paytm", role: "Android & FinTech Intern", type: "Internship", location: "Noida / Remote", stipend: "₹18,000 / month", skills: "Kotlin, REST APIs" },
  { companyId: "COMP-13", company: "Razorpay", role: "Backend API Developer Intern", type: "Internship", location: "Bengaluru / Remote", stipend: "₹25,000 / month", skills: "Node.js, Go, SQL" },
  { companyId: "COMP-14", company: "Swiggy", role: "Operations & Data Intern", type: "Internship", location: "Chennai / Bengaluru", stipend: "₹15,000 / month", skills: "SQL, Python, Analytics" },
  { companyId: "COMP-15", company: "Zomato", role: "Product Support & Growth Fresher", type: "Fresher Job", location: "Gurugram / Remote", stipend: "₹4.2 LPA", skills: "Communication, SQL" },
  { companyId: "COMP-16", company: "Flipkart", role: "Supply Chain & Tech Intern", type: "Internship", location: "Bengaluru", stipend: "₹22,000 / month", skills: "Python, Data Structures" },
  { companyId: "COMP-17", company: "Reliance Jio", role: "5G Network & App Dev Trainee", type: "Fresher Job", location: "Navi Mumbai / Chennai", stipend: "₹3.8 LPA", skills: "Android, Networking" },
  { companyId: "COMP-18", company: "Adani Digital Labs", role: "Junior Web Portal Developer", type: "Fresher Job", location: "Ahmedabad / Remote", stipend: "₹4.5 LPA", skills: "React, Node.js" },
  { companyId: "COMP-19", company: "Ashok Leyland", role: "Embedded Systems & IT Intern", type: "Internship", location: "Chennai (Ennore)", stipend: "₹12,500 / month", skills: "C, IoT, Python" },
  { companyId: "COMP-20", company: "TVS Motor Company", role: "Software & EV Diagnostics Intern", type: "Internship", location: "Hosur / Chennai", stipend: "₹14,000 / month", skills: "MATLAB, Python, C++" },
  { companyId: "COMP-21", company: "Larsen & Toubro (L&T)", role: "Digital Engineering Fresher", type: "Fresher Job", location: "Chennai (Manapakkam)", stipend: "₹4.0 LPA", skills: "AutoCAD, Python, SQL" }
];

let candidates = [];

async function loadCandidatesFromDB() {
  try {
    const res = await fetch("/api/candidates");
    candidates = await res.json();
    renderCandidates();
  } catch (err) {
    console.error("Database load error:", err);
  }
}

function toggleProfileFields() {
  const category = document.querySelector('input[name="applicantCategory"]:checked').value;
  const isStudent = category === "College Student / Fresher";

  document.getElementById("studentFields").style.display = isStudent ? "block" : "none";
  document.getElementById("employeeFields").style.display = isStudent ? "none" : "block";
  document.getElementById("eduWorkTitle").innerText = isStudent
    ? "Education & College Details *"
    : "Work Experience & Company Details *";

  document.getElementById("collegeName").required = isStudent;
  document.getElementById("degree").required = isStudent;
  document.getElementById("cgpa").required = isStudent;

  document.getElementById("prevCompany").required = !isStudent;
  document.getElementById("expYears").required = !isStudent;
  document.getElementById("noticePeriod").required = !isStudent;

  document.getElementById("purpose").value = isStudent ? "College Internship" : "Experienced Full-Time Role";
}

function populateCompanyDropdown() {
  const select = document.getElementById("targetCompany");
  companies.forEach(c => {
    const opt = document.createElement("option");
    opt.value = `${c.companyId} - ${c.company}`;
    opt.textContent = `[${c.companyId}] ${c.company} (${c.type})`;
    select.appendChild(opt);
  });
}

function renderJobs(filter = "All") {
  const grid = document.getElementById("companyGrid");
  grid.innerHTML = "";

  const filtered = filter === "All" ? companies : companies.filter(c => c.type === filter);

  filtered.forEach(job => {
    const badgeClass = job.type === "Internship" ? "internship" : "fresher";
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div class="card-top-row">
          <span class="company-id">${job.companyId}</span>
          <span class="badge ${badgeClass}">${job.type}</span>
        </div>
        <h3>${job.role}</h3>
        <div class="company-name">${job.company}</div>
        <div class="meta">
          Location: <strong>${job.location}</strong><br/>
          Pay/Stipend: <strong>${job.stipend}</strong><br/>
          Skills: <strong>${job.skills}</strong>
        </div>
      </div>
      <button class="primary-btn" onclick="applyToJob('${job.companyId}', '${job.company}', '${job.role}', '${job.type}')">
        Apply for ${job.type}
      </button>
    `;
    grid.appendChild(card);
  });
}

function filterCandidates(categoryFilter, btnElement) {
  document.querySelectorAll(".cand-filter").forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  renderCandidates(categoryFilter);
}

function renderCandidates(filter = "All") {
  const grid = document.getElementById("candidateGrid");
  grid.innerHTML = "";

  const list = filter === "All" ? candidates : candidates.filter(c => c.category === filter);
  const sorted = [...list].sort((a, b) => (b.recommended === true) - (a.recommended === true));

  sorted.forEach(cand => {
    const recTag = cand.recommended
      ? `<span class="badge priority">Priority Recommended</span>`
      : `<span class="badge fresher">Verified Biodata</span>`;

    const catTag = cand.category === "Experienced Employee"
      ? `<span class="badge employee">Employee</span>`
      : `<span class="badge internship">Student/Fresher</span>`;

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div class="card-top-row">
          <span class="company-id">${cand.id}</span>
          <div>${catTag} ${recTag}</div>
        </div>
        <h3>${cand.name}</h3>
        <div class="company-name">${cand.organization} (${cand.city})</div>
        <div class="meta">
          Profile: <strong>${cand.details}</strong><br/>
          Purpose: <strong>${cand.purpose}</strong> (Join: ${cand.availDate})<br/>
          Skills: <strong>${cand.skills}</strong><br/>
          Summary: ${cand.resumeSummary}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function switchTab(tab) {
  document.getElementById("jobsSection").style.display = tab === "jobs" ? "block" : "none";
  document.getElementById("candidatesSection").style.display = tab === "candidates" ? "block" : "none";
  document.getElementById("registerSection").style.display = tab === "register" ? "block" : "none";

  document.getElementById("navJobs").classList.toggle("active", tab === "jobs");
  document.getElementById("navCandidates").classList.toggle("active", tab === "candidates");
  document.getElementById("navRegister").classList.toggle("active", tab === "register");
}

function filterJobs(type, btnElement) {
  document.querySelectorAll("#jobsSection .filter-btn").forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  renderJobs(type);
}

function applyToJob(companyId, companyName, role, type) {
  switchTab("register");
  document.getElementById("purpose").value = type === "Internship" ? "College Internship" : "Fresher Full-Time Job";
  document.getElementById("targetCompany").value = `${companyId} - ${companyName}`;
  document.getElementById("whatWant").value = `Applying for ${role} at ${companyName} (${companyId}). `;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTapToPayModal() {
  const studentName = document.getElementById("custName").value.trim() || "Applicant";
  const note = `NextStep Recommendation - ${studentName}`;
  const upiLink = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI)}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${TOTAL_PAYABLE}&cu=INR&tn=${encodeURIComponent(note)}`;
  document.getElementById("gpayTapLink").href = upiLink;
  document.getElementById("dynamicQrImg").src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiLink)}`;
  document.getElementById("paymentModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("paymentModal").style.display = "none";
}

function handleTapClick() {
  setTimeout(() => {
    alert("Complete the ₹23.60 payment in GPay / your UPI app, then tap 'I Have Completed the ₹23.60 Payment' to activate your badge.");
  }, 800);
}

function confirmTapPayment() {
  document.getElementById("recActivated").value = "true";
  document.getElementById("tapPayTriggerBtn").style.display = "none";
  document.getElementById("recActiveStatus").style.display = "block";
  closeModal();
}

async function handleStudentSubmit(e) {
  e.preventDefault();
  const category = document.querySelector('input[name="applicantCategory"]:checked').value;
  const isStudent = category === "College Student / Fresher";
  const name = document.getElementById("custName").value.trim();
  const city = document.getElementById("cityLocation").value.trim();
  const purpose = document.getElementById("purpose").value;
  const availDate = document.getElementById("availDate").value;
  const targetCompany = document.getElementById("targetCompany").value;
  const skillsList = document.getElementById("skillsList").value.trim();
  const summary = document.getElementById("whatWant").value.trim();
  const isRecommended = document.getElementById("recActivated").value === "true";

  const org = isStudent
    ? document.getElementById("collegeName").value.trim()
    : document.getElementById("prevCompany").value.trim();

  const details = isStudent
    ? `${document.getElementById("degree").value.trim()} • ${document.getElementById("cgpa").value.trim()}`
    : `${document.getElementById("expYears").value.trim()} • ${document.getElementById("noticePeriod").value.trim()}`;

  const payload = {
    category,
    name,
    dob: document.getElementById("dob").value,
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    city,
    organization: org,
    details,
    purpose,
    availDate,
    skills: skillsList,
    recommended: isRecommended,
    resumeSummary: `Target: ${targetCompany}. ${summary}`,
    paymentAmount: isRecommended ? "23.60 INR (₹20 + GST)" : "0 INR"
  };

  const res = await fetch("/api/candidates", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    await loadCandidatesFromDB();
    const banner = document.getElementById("formSuccess");
    banner.style.display = "block";
    banner.innerHTML = isRecommended
      ? `Saved to database.json for <strong>${name}</strong> with <strong>Priority Recommendation Activated</strong>!`
      : `Saved to database.json for <strong>${name}</strong>! Your profile is now live.`;

    document.getElementById("studentForm").reset();
    toggleProfileFields();
    document.getElementById("recActivated").value = "false";
    document.getElementById("tapPayTriggerBtn").style.display = "block";
    document.getElementById("recActiveStatus").style.display = "none";
  }
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(err => console.log("SW error:", err));
}

let deferredPrompt;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const installBtn = document.getElementById("installAppBtn");
  installBtn.style.display = "inline-block";
  installBtn.addEventListener("click", () => {
    deferredPrompt.prompt();
    deferredPrompt = null;
    installBtn.style.display = "none";
  });
});

populateCompanyDropdown();
renderJobs();
loadCandidatesFromDB();
app.js
Displaying app.js.