const quizBox = document.getElementById("quiz-box");
const nextBtn = document.getElementById("next-btn");
const progress = document.getElementById("progress");
const resultBox = document.getElementById("result");
const downloadBtn = document.getElementById("download-btn");

let currentQuestion = 0;
let selectedOption = null;
let quizCompleted = false;


// Scores (interest + knowledge)
let scores = { math: 0, bio: 0, commerce: 0, arts: 0 };
// Track total questions answered per subject (for /20 score)
let attempts = { math: 0, bio: 0, commerce: 0, arts: 0 };

//  All Questions (Your Previous + Basic Aptitude)
const quizData = [
  { type: "mcq", q: "Do you enjoy practical experiments?", o: ["Yes", "No"], s: ["math", "arts"], w: 2 },
  { type: "mcq", q: "Do you like analyzing business data?", o: ["Yes", "No"], s: ["commerce", "arts"], w: 3 },
  { type: "mcq", q: "Would you start your own business someday?", o: ["Yes", "No"], s: ["commerce", "arts"], w: 2 },
  { type: "rate", q: "Rate your patience for long medical studies.", s: "bio" },
  { type: "mcq", q: "Which subject excites you the most?", o: ["Math", "Biology", "Business", "Arts"], s: ["math", "bio", "commerce", "arts"], w: 3 },
  { type: "mcq", q: "Who inspires you the most?", o: ["Scientists", "Doctors", "Businessmen", "Artists"], s: ["math", "bio", "commerce", "arts"], w: 2 },
  { type: "rate", q: "Rate how disciplined you are with finances.", s: "commerce" },
  { type: "rate", q: "Rate how curious you are about history, culture & people.", s: "arts" },
  { type: "mcq", q: "Do you enjoy helping people or inventing technology?", o: ["Helping", "Inventing"], s: ["bio", "math"], w: 3 },
  { type: "mcq", q: "Do you prefer teamwork or individual research?", o: ["Teamwork", "Individual"], s: ["commerce", "math"], w: 2 },
  { type: "rate", q: "Rate your creativity level (writing, designing).", s: "arts" },
  { type: "mcq", q: "On weekends, what do you prefer?", o: ["Science magazines", "Health blogs", "Business podcasts", "Art galleries"], s: ["math", "bio", "commerce", "arts"], w: 2 },
  { type: "rate", q: "Rate your interest in coding & programming.", s: "math" },
  { type: "rate", q: "Rate your interest in law, politics & social change.", s: "arts" },
  { type: "mcq", q: "What matters most for you?", o: ["Innovation", "Saving lives", "High Income", "Freedom"], s: ["math", "bio", "commerce", "arts"], w: 2 },
  { type: "rate", q: "Rate how much you like biology diagrams & labs.", s: "bio" },
  { type: "rate", q: "Rate your interest in reading novels, poems & books.", s: "arts" },
  { type: "mcq", q: "Do you want high-salary corporate jobs or creative jobs?", o: ["Corporate", "Creative"], s: ["commerce", "arts"], w: 2 },
  { type: "mcq", q: "What is your dream profession?", o: ["Engineer", "Doctor", "CA/Banker", "Artist/Writer"], s: ["math", "bio", "commerce", "arts"], w: 5 },
  { type: "rate", q: "Rate how curious you are about stock markets & economy.", s: "commerce" },
  { type: "rate", q: "Rate how curious you are about machines/technology.", s: "math" },
  { type: "rate", q: "Rate how curious you are about diseases & treatments.", s: "bio" },
  { type: "rate", q: "Rate your confidence in public speaking.", s: "arts" },
  { type: "mcq", q: "Do you like debating or storytelling?", o: ["Yes", "No"], s: ["arts", "math"], w: 2 },
  { type: "mcq", q: "Do you want to help people medically?", o: ["Yes", "No"], s: ["bio", "arts"], w: 3 },
  { type: "rate", q: "Rate your interest in financial trends & markets.", s: "commerce" },
  { type: "rate", q: "Rate how much you like solving math-based puzzles.", s: "math" },
  { type: "mcq", q: "Which subject are you naturally good at?", o: ["Math", "Biology", "Business", "Arts"], s: ["math", "bio", "commerce", "arts"], w: 3 },
  { type: "rate", q: "Rate how much you enjoy solving logical problems.", s: "math" },
  { type: "rate", q: "Rate how much you enjoy reading about human anatomy.", s: "bio" },

  //  Basic Aptitude (Knowledge Test)
  { type: "mcq", q: "Solve: 15 × 12 = ?", o: ["120", "150", "180", "200"], s: ["math", "math", "math", "arts"], w: 3 },
  { type: "mcq", q: "If 2x + 5 = 15, find x.", o: ["3", "5", "7", "10"], s: ["arts", "math", "math", "arts"], w: 3 },
  { type: "mcq", q: "A car travels 60 km in 1 hr. Distance in 2.5 hrs?", o: ["120 km", "150 km", "180 km", "200 km"], s: ["math", "math", "arts", "arts"], w: 3 },
  { type: "mcq", q: "Which is the next prime number after 29?", o: ["31", "33", "35", "37"], s: ["math", "arts", "arts", "arts"], w: 3 },
  { type: "mcq", q: "Which organ purifies blood in the human body?", o: ["Heart", "Kidney", "Lungs", "Liver"], s: ["bio", "bio", "arts", "arts"], w: 3 },
  { type: "mcq", q: "Which gas is essential for photosynthesis?", o: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], s: ["bio", "bio", "arts", "arts"], w: 3 },
  { type: "mcq", q: "Powerhouse of the cell is?", o: ["Nucleus", "Mitochondria", "Ribosome", "Cytoplasm"], s: ["bio", "bio", "arts", "arts"], w: 3 },
  { type: "mcq", q: "Profit = ?", o: ["Revenue - Cost", "Cost + Loss", "Expense - Revenue", "Revenue + Expense"], s: ["commerce", "arts", "arts", "arts"], w: 3 },
  { type: "mcq", q: "Father of Economics?", o: ["Adam Smith", "Karl Marx", "Newton", "Galileo"], s: ["commerce", "commerce", "arts", "arts"], w: 3 },
  { type: "mcq", q: "Full form of GST in India?", o: ["Goods and Services Tax", "General Sales Tax", "Gross State Tax", "Global Sales Trend"], s: ["commerce", "commerce", "arts", "arts"], w: 3 },
];

//  Load Questions
function loadQuestion() {
  if (currentQuestion < quizData.length) {
    let q = quizData[currentQuestion];
    selectedOption = null;

    if (q.type === "mcq") {
      quizBox.innerHTML = `
        <div class="question"><b>Q${currentQuestion + 1}:</b> ${q.q}</div>
        ${q.o.map((opt, i) =>
        `<div class="option" onclick="selectOption(this, '${q.s[i]}', ${q.w})">${opt}</div>`
      ).join('')}
      `;
    } else {
      quizBox.innerHTML = `
        <div class="question"><b>Q${currentQuestion + 1}:</b> ${q.q}</div>
        <input type="range" min="1" max="5" value="3" class="slider" 
          oninput="selectRating('${q.s}', this.value)">
        <p><b>Selected:</b> <span id="rate-val">3</span>/5</p>
      `;
    }
    progress.style.width = ((currentQuestion / quizData.length) * 100) + "%";
  } else {
    showResult();
  }
}

function selectOption(element, stream, weight) {
  document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
  element.classList.add("selected");
  selectedOption = { stream, score: weight };
}

function selectRating(stream, value) {
  document.getElementById("rate-val").textContent = value;
  selectedOption = { stream, score: parseInt(value) };
}

nextBtn.addEventListener("click", () => {

  if (!selectedOption) {
    alert("⚠️ Please select an option before moving to the next question!");
    return;
  }

  scores[selectedOption.stream] += selectedOption.score;
  attempts[selectedOption.stream]++; // Track attempts per subject
  currentQuestion++;
  loadQuestion();
});

// Show Final Result
function showResult() {
  quizCompleted = true;

  nextBtn.disabled = true;
  nextBtn.style.display = "none";
  quizBox.style.display = "none";
  // optional

  // result logic here


  const total = scores.math + scores.bio + scores.commerce + scores.arts;
  const percentages = {
    math: Math.round((scores.math / total) * 100),
    bio: Math.round((scores.bio / total) * 100),
    commerce: Math.round((scores.commerce / total) * 100),
    arts: Math.round((scores.arts / total) * 100)
  };

  const bestStream = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

  resultBox.innerHTML = `
    <h2>✅ Career Analysis Report</h2>
    <p><b>🎯 Best Fit:</b> ${bestStream.toUpperCase()} (${percentages[bestStream]}%)</p>
    <canvas id="barChart" width="350" height="250"></canvas>
  `;

  downloadBtn.style.display = "block";
  generateBarChart(percentages);
  //   Calculate Knowledge Scores (/20 per subject approx)
  window.knowledgeScores = {
    math: `${scores.math}/${attempts.math * 5 || 0}`,
    bio: `${scores.bio}/${attempts.bio * 5 || 0}`,
    commerce: `${scores.commerce}/${attempts.commerce * 5 || 0}`,
    arts: `${scores.arts}/${attempts.arts * 5 || 0}`
  };

  window.finalPercentages = percentages;
  window.bestStream = bestStream;
  window.attempts = attempts;
  window.scores = scores;
}

// Bar Chart
function generateBarChart(percentages) {
  const canvas = document.getElementById("barChart");
  const ctx = canvas.getContext("2d");
  const streams = ["Math", "Biology", "Commerce", "Arts"];
  const colors = ["#2563eb", "#16a34a", "#f59e0b", "#9333ea"];
  const values = [percentages.math, percentages.bio, percentages.commerce, percentages.arts];

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "14px Arial";
  for (let i = 0; i < values.length; i++) {
    ctx.fillStyle = colors[i];
    ctx.fillRect(60 + i * 70, 200 - values[i] * 1.5, 40, values[i] * 1.5);
    ctx.fillStyle = "#000";
    ctx.fillText(`${values[i]}%`, 60 + i * 70, 190 - values[i] * 1.5);
    ctx.fillText(streams[i], 60 + i * 70, 230);
  }
}


//  PDF Download with Report Card Suggestions
downloadBtn.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");

  const best = window.bestStream.toUpperCase();
  const s = window.finalPercentages;
  const k = window.knowledgeScores;
  const websiteName = "Student Companion";
  const dateTime = new Date().toLocaleString();

  //  Strong & Weak Areas
  const sorted = Object.entries(s).sort((a, b) => b[1] - a[1]);
  const strongAreas = sorted.slice(0, 2).map(a => a[0].toUpperCase()).join(", ");
  const weakAreas = sorted.slice(2).map(a => a[0].toUpperCase()).join(", ");

  //  Personalized Suggestions
  let suggestionText = `✔ You should choose **${best}** as your primary career stream.\n`;
  let secondBest = sorted[1][0].toUpperCase();
  let lowest = sorted[3][0].toUpperCase();

  suggestionText += `✔ **${secondBest}** can also be considered as an alternative option.\n`;
  suggestionText += `❌ We do not recommend **${lowest}** as it doesn’t align with your interests & aptitude.\n\n`;

  suggestionText += `📊 Knowledge Scores:\n`
    + `- Math: ${k.math}\n`
    + `- Biology: ${k.bio}\n`
    + `- Commerce: ${k.commerce}\n`
    + `- Arts: ${k.arts}`;

  // Career Data (same as previous)
  let primaryCareers = "", alternativeCareers = "", subjects = "", routine = "", tips = "", resources = "";
  let detailedProfessions = [];
  let otherStreamsCareers = {
    MATH: ["Engineer", "Scientist", "Data Analyst"],
    BIO: ["Doctor", "Biotechnologist", "Pharmacist"],
    COMMERCE: ["CA", "Investment Banker", "Business Analyst"],
    ARTS: ["Lawyer", "Journalist", "Psychologist"]
  };

  if (window.bestStream === "math") {
    primaryCareers = "Engineer, Scientist, Data Analyst, Software Developer";
    alternativeCareers = "AI Researcher, Statistician, Actuary";
    subjects = "Mathematics, Physics, Computer Science";
    routine = "Daily 2 hrs problem-solving & weekly coding practice.";
    tips = "Focus on logic-building, solve reasoning puzzles, attempt mock tests.";
    resources = "Brilliant.org, Khan Academy, NCERT + HC Verma.";
    detailedProfessions = [
      { name: "Engineer", reqSubjects: ["Mathematics", "Physics", "Computer Science"], futureScope: "Software, electronics & mechanical fields are growing fast.", salary: "₹5-12 LPA starting; senior roles ₹20+ LPA." },
      { name: "Scientist", reqSubjects: ["Physics", "Mathematics"], futureScope: "AI, Space Research, Renewable Energy.", salary: "₹6-10 LPA; PhD & senior roles ₹25+ LPA." },
      { name: "Data Analyst", reqSubjects: ["Statistics", "Mathematics", "Programming"], futureScope: "Huge demand in IT, banking & startups.", salary: "₹6-15 LPA depending on expertise." }
    ];
  } else if (window.bestStream === "bio") {
    primaryCareers = "Doctor, Biotechnologist, Pharmacist, Medical Researcher";
    alternativeCareers = "Physiotherapist, Genetic Engineer, Nutritionist";
    subjects = "Biology, Chemistry, Environmental Science";
    routine = "Revise NCERT daily, diagrams & weekly mock NEET tests.";
    tips = "Focus on NCERT diagrams, understand concepts deeply.";
    resources = "Allen Notes, NEETprep.com, Biology NCERT.";
    detailedProfessions = [
      { name: "Doctor", reqSubjects: ["Biology", "Chemistry"], futureScope: "High demand in hospitals, research & surgeries.", salary: "₹8-12 LPA starting; specialists ₹30+ LPA." },
      { name: "Biotechnologist", reqSubjects: ["Biology", "Biotechnology", "Chemistry"], futureScope: "Vaccines, genetic research, food tech.", salary: "₹5-10 LPA; higher in research labs." },
      { name: "Pharmacist", reqSubjects: ["Biology", "Chemistry"], futureScope: "Pharma companies, hospitals & drug research.", salary: "₹4-8 LPA; senior roles higher." }
    ];
  } else if (window.bestStream === "commerce") {
    primaryCareers = "CA, Business Analyst, Investment Banker, Economist";
    alternativeCareers = "Marketing Manager, Financial Planner, Entrepreneur";
    subjects = "Accountancy, Economics, Business Studies";
    routine = "1 hr daily business news, weekly accountancy practice.";
    tips = "Follow market trends, learn basics of stock markets & taxation.";
    resources = "Unacademy CA Foundation, Investopedia, Business Today.";
    detailedProfessions = [
      { name: "Chartered Accountant", reqSubjects: ["Accountancy", "Economics", "Business Law"], futureScope: "Audit, taxation, consultancy.", salary: "₹6-15 LPA; top CAs ₹30+ LPA." },
      { name: "Investment Banker", reqSubjects: ["Economics", "Finance", "Mathematics"], futureScope: "Stock markets & corporate finance booming.", salary: "₹8-20 LPA; senior bankers crores." },
      { name: "Business Analyst", reqSubjects: ["Statistics", "Business Studies", "Data Analysis"], futureScope: "Startups, IT, finance companies.", salary: "₹6-12 LPA." }
    ];
  } else {
    primaryCareers = "Journalist, Lawyer, Designer, Psychologist, Writer";
    alternativeCareers = "Teacher, Politician, Social Worker, Historian";
    subjects = "Political Science, History, Literature, Sociology";
    routine = "Write 1 article daily, debate practice weekly.";
    tips = "Improve communication, write essays, public speaking events.";
    resources = "The Hindu Editorial, NPTEL Arts Courses.";
    detailedProfessions = [
      { name: "Lawyer", reqSubjects: ["Political Science", "History"], futureScope: "Corporate law, criminal law, advisory.", salary: "₹5-10 LPA; top corporate lawyers ₹20+ LPA." },
      { name: "Psychologist", reqSubjects: ["Psychology", "Sociology"], futureScope: "Hospitals, corporate mental health.", salary: "₹4-8 LPA; senior ₹15+ LPA." },
      { name: "Journalist", reqSubjects: ["Mass Communication", "Political Science"], futureScope: "Media, digital journalism, reporting.", salary: "₹3-6 LPA; editors ₹12+ LPA." }
    ];
  }

  //  PAGE 1 (Professional Layout) 
  // PAGE 1 FIXED SPACING 
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, 210, 25, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(websiteName, 10, 17);
  doc.setFontSize(10);
  doc.text(`Career Analysis Report`, 150, 12);
  doc.text(`Generated: ${dateTime}`, 150, 19);

  let yPos = 40; // Start position

  // Best Stream
  doc.setFillColor(245, 247, 250);
  doc.roundedRect(10, yPos, 190, 20, 3, 3, "FD");
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.text("Best Suggested Stream:", 15, yPos + 12);
  doc.setTextColor(37, 99, 235);
  doc.setFontSize(15);
  doc.text(best, 100, yPos + 12);
  yPos += 30;

  // Strengths & Weakness
  const keySections = [
    { title: "Key Strengths:", text: strongAreas, color: [0, 0, 0] },
    { title: "Areas to Improve:", text: weakAreas, color: [200, 0, 0] }
  ];
  keySections.forEach(sec => {
    doc.setFillColor(250, 250, 250);
    doc.setDrawColor(180, 180, 180);
    let wrappedText = doc.splitTextToSize(sec.text, 170);
    let boxHeight = wrappedText.length * 6 + 12;
    doc.roundedRect(10, yPos, 190, boxHeight, 3, 3, "FD");
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...sec.color);
    doc.setFontSize(13);
    doc.text(sec.title, 15, yPos + 8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.text(wrappedText, 15, yPos + 16);
    yPos += boxHeight + 5;
  });

  // Other Sections (Primary Careers, etc.)
  const sections = [
    { title: "Primary Career Suggestions:", text: primaryCareers, color: [0, 0, 0] },
    { title: "Alternative Career Paths:", text: alternativeCareers, color: [91, 33, 182] },
    { title: "Recommended Subjects to Focus:", text: subjects, color: [0, 0, 0] },
    { title: "Daily / Weekly Study Routine:", text: routine, color: [91, 33, 182] },
    { title: "Study Tips & Resources:", text: `${tips}\nResources: ${resources}`, color: [0, 102, 51] }
  ];

  sections.forEach(sec => {
    let wrappedText = doc.splitTextToSize(sec.text, 180);
    let boxHeight = wrappedText.length * 6 + 12;
    doc.setFillColor(245, 247, 250);
    doc.setDrawColor(180, 180, 180);
    doc.roundedRect(10, yPos, 190, boxHeight, 3, 3, "FD");
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...sec.color);
    doc.setFontSize(13);
    doc.text(sec.title, 15, yPos + 8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.text(wrappedText, 15, yPos + 16);
    yPos += boxHeight + 5;
  });

  // Final Career Suggestion (Fixed Layout)
  //   Final Career Suggestion (Professional & Clean)
  //    Final Career Suggestion + Other Streams Combined (Same Page)
  let suggestionClean = `
Primary Recommended Stream: ${best}
Alternative Option: ${secondBest}
Not Recommended: ${lowest}

Knowledge Scores:
- Math: ${k.math}
- Biology: ${k.bio}
- Commerce: ${k.commerce}
- Arts: ${k.arts}

Why? Based on your interests & aptitude, ${best} aligns best with your strengths, while ${secondBest} can be considered as a backup option.
`;

  let wrappedSuggestion = doc.splitTextToSize(suggestionClean, 180);
  let suggestionHeight = wrappedSuggestion.length * 6 + 12;

  if (yPos + suggestionHeight > 260) {
    doc.addPage();
    yPos = 40;
  }

  // Final Career Suggestion Box
  doc.setFillColor(240, 248, 255);
  doc.setDrawColor(180, 180, 180);
  doc.roundedRect(10, yPos, 190, suggestionHeight, 3, 3, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 102, 204);
  doc.setFontSize(13);
  doc.text("Final Career Suggestion:", 15, yPos + 8);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.text(wrappedSuggestion, 15, yPos + 16);

  yPos += suggestionHeight + 10;

  // Other Streams You Can Explore (Immediately Below)
  let altText = "";
  for (let stream in otherStreamsCareers) {
    if (stream !== best) {
      altText += `${stream}: ${otherStreamsCareers[stream].join(", ")}\n`;
    }
  }

  let wrappedAlt = doc.splitTextToSize(altText.trim(), 180);
  let altHeight = wrappedAlt.length * 6 + 12;

  if (yPos + altHeight > 260) {
    doc.addPage();
    yPos = 40;
  }

  doc.setFillColor(240, 255, 240);
  doc.setDrawColor(180, 180, 180);
  doc.roundedRect(10, yPos, 190, altHeight, 3, 3, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 102, 51);
  doc.setFontSize(13);
  doc.text("Other Streams You Can Explore:", 15, yPos + 8);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.text(wrappedAlt, 15, yPos + 16);

  yPos += altHeight + 10;


  // Footer
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 280, 210, 15, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text(`Generated by ${websiteName} | Helping Students Grow`, 15, 288);

  //  PAGE 2 (Detailed Career Guidance) 
  //  PAGE 2 (Detailed Career Guidance) 
  doc.addPage();
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, 210, 20, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text(`Career Roadmap: ${best}`, 10, 13);

  let y2 = 30;

  // Why Suggested
  let whyText = `This career is suggested because you scored highest in ${best} based on your interest and aptitude analysis. Your strengths align strongly with this stream.`;
  let wrappedWhy = doc.splitTextToSize(whyText, 180);
  let whyHeight = wrappedWhy.length * 6 + 12;
  doc.setFillColor(240, 248, 255);
  doc.roundedRect(10, y2, 190, whyHeight, 3, 3, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 102, 204);
  doc.setFontSize(13);
  doc.text("Why This Career?", 15, y2 + 8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.text(wrappedWhy, 15, y2 + 16);
  y2 += whyHeight + 10;

  // Exams to Prepare (based on stream)
  let examsByStream = {
    MATH: "JEE Main/Advanced, BITSAT, NDA, GATE (for higher studies)",
    BIO: "NEET, AIIMS, JIPMER, CUET Biology",
    COMMERCE: "CA Foundation, CS, CFA, CUET Commerce, MBA Entrance (CAT)",
    ARTS: "CLAT (Law), UPSC (Civil Services), CUET Arts, Mass Communication Entrance"
  };

  let examText = examsByStream[best] || "General Aptitude Exams";
  let wrappedExams = doc.splitTextToSize(examText, 180);
  let examHeight = wrappedExams.length * 6 + 12;
  doc.setFillColor(255, 250, 230);
  doc.roundedRect(10, y2, 190, examHeight, 3, 3, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(204, 102, 0);
  doc.setFontSize(13);
  doc.text("Entrance Exams to Focus:", 15, y2 + 8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.text(wrappedExams, 15, y2 + 16);
  y2 += examHeight + 10;

  //  Top Professions
  doc.setFont("helvetica", "bold");
  doc.setTextColor(37, 99, 235);
  doc.setFontSize(14);
  doc.text("Top Career Options:", 10, y2);
  y2 += 8;

  // Professional Top Career Options Section (Full Page)
  doc.setFont("helvetica", "bold");
  doc.setTextColor(37, 99, 235);
  doc.setFontSize(14);
  doc.text("Top Career Options (Recommended):", 10, y2);
  y2 += 8;

  detailedProfessions.forEach((prof, index) => {
    // Dynamically calculate height based on text wrapping
    let descText = `Subjects: ${prof.reqSubjects.join(", ")}\nFuture Scope: ${prof.futureScope}\nSalary: ${prof.salary}`;
    let wrappedDesc = doc.splitTextToSize(descText, 170);
    let boxHeight = wrappedDesc.length * 6 + 18;

    // Add new page if content goes out of page
    if (y2 + boxHeight > 260) {
      doc.addPage();
      y2 = 30;
    }

    // Alternating background for better look
    if (index % 2 === 0) {
      doc.setFillColor(245, 247, 250); // Light grayish
    } else {
      doc.setFillColor(255, 250, 240); // Soft cream
    }
    doc.setDrawColor(180, 180, 180);
    doc.roundedRect(10, y2, 190, boxHeight, 3, 3, "FD");

    // Career Name (Title)
    doc.setFont("helvetica", "bold");
    doc.setTextColor(37, 99, 235);
    doc.setFontSize(13);
    doc.text(`${index + 1}. ${prof.name}`, 15, y2 + 8);

    // Career Details (Subjects, Scope, Salary)
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.text(wrappedDesc, 15, y2 + 16);

    y2 += boxHeight + 5;
  });


  // ✅ Footer
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 280, 210, 15, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text(`Generated by ${websiteName} | ${dateTime}`, 15, 288);


  doc.save("Career_Report.pdf");
});

loadQuestion();
