/* ==========================================================
   PORTFOLIO SCRIPT
   PART 1 (top): YOUR CONTENT. Edit the lists below.
   PART 2: the code that makes the page work. Edit only if curious.
   ========================================================== */

/* ---------- PART 1: YOUR CONTENT ---------- */

// Words shown by the typing animation in the hero section
const typingWords = ["Learning every day", "Building projects", "Solving problems", "Exploring computer science"];

// Education timeline. Newest first.
const education = [
  { date: "2026 – 2028 (expected)", title: "M.Tech in Computer Science (edit branch)", text: "Cochin University of Science and Technology. Currently in the first year." },
  { date: "[Add years]", title: "Bachelor of Computer Applications (BCA)", text: "[Add your college and university.]" },
  { date: "[Add year]", title: "Higher Secondary / Plus Two", text: "[Add your school and stream.]" }
];

// Skills. level is 0 to 100. Be honest: a low bar is fine for something you are still learning.
const skills = {
  "Programming Languages": [["C", 50], ["Python", 45], ["Java", 40], ["JavaScript", 35]],
  "Web Development": [["HTML", 60], ["CSS", 50], ["JavaScript (web)", 35]],
  "Computer Science Fundamentals": [["Data Structures and Algorithms", 35], ["Object-Oriented Programming", 40], ["Database Management Systems", 40], ["Computer Networks", 30], ["Operating Systems", 30]],
  "Tools and Platforms": [["Git and GitHub", 35], ["VS Code", 60], ["MySQL", 40], ["Linux basics", 30]]
};

// Achievements. Every item here is a SAMPLE. Replace with real ones or delete.
// proof: put an image in assets/certificates/ and write its path, e.g. "assets/certificates/hackerrank.jpg"
const achievements = [
  { category: "Academic", title: "[Sample] Good semester result", text: "Describe your result, rank or recognition here.", date: "Add year", proof: "", link: "" },
  { category: "Academic", title: "[Sample] Subject topper", text: "Name the subject and what you did well.", date: "Add year", proof: "", link: "" },
  { category: "Programming", title: "[Sample] HackerRank problems solved", text: "Say how many problems you solved and in which language.", date: "Add year", proof: "", link: "https://www.hackerrank.com/" },
  { category: "Programming", title: "[Sample] Coding competition", text: "Add the event name and what you took part in.", date: "Add year", proof: "", link: "" },
  { category: "Project", title: "[Sample] Built a personal portfolio website", text: "This website could be your first entry.", date: "Add year", proof: "", link: "" },
  { category: "Project", title: "[Sample] Database-driven application", text: "Describe what it does and what you learned.", date: "Add year", proof: "", link: "" },
  { category: "Technical Event", title: "[Sample] Hackathon participation", text: "Add the hackathon, your team and what you built.", date: "Add year", proof: "", link: "" },
  { category: "Technical Event", title: "[Sample] Technical workshop attended", text: "Add the topic and the main thing you learned.", date: "Add year", proof: "", link: "" },
  { category: "Learning", title: "[Sample] NPTEL or online course completed", text: "Add the course name and your result, if any.", date: "Add year", proof: "", link: "" },
  { category: "Learning", title: "[Sample] Learned a new programming language", text: "Say which one and what you made with it.", date: "Add year", proof: "", link: "" },
  { category: "Leadership", title: "[Sample] Volunteered at a college tech event", text: "Describe your role and the event.", date: "Add year", proof: "", link: "" },
  { category: "Leadership", title: "[Sample] Peer-learning session", text: "Add the topic you taught or helped with.", date: "Add year", proof: "", link: "" }
];

// Projects. Replace github and demo with your real links (leave "" if you have none yet).
const projects = [
  { title: "Personal Portfolio Website", text: "A responsive site that presents my skills, projects and achievements.", tech: ["HTML", "CSS", "JavaScript"], github: "", demo: "" },
  { title: "Simple Calculator", text: "A calculator for basic arithmetic with a clear, clickable keypad.", tech: ["HTML", "CSS", "JavaScript"], github: "", demo: "" },
  { title: "Student Record Management System", text: "Add, search, update and delete student records from the command line.", tech: ["Python"], github: "", demo: "" },
  { title: "To-Do List Application", text: "Add, tick off and remove daily tasks right in the browser.", tech: ["JavaScript"], github: "", demo: "" },
  { title: "Library Management System", text: "Tracks books, members and issue dates using a MySQL database.", tech: ["Python", "MySQL"], github: "", demo: "" },
  { title: "Number Guessing Game", text: "Guess a hidden number with hints after every attempt.", tech: ["Python"], github: "", demo: "" },
  { title: "Tic-Tac-Toe Game", text: "A two-player game on a 3×3 grid that detects wins and draws.", tech: ["HTML", "CSS", "JavaScript"], github: "", demo: "" }
];

// Certifications. All are placeholders. image: path inside assets/certificates/
const certificates = [
  { title: "[Sample] Programming Fundamentals", org: "Add issuing organisation", date: "Add date", image: "" },
  { title: "[Sample] Python Certification", org: "Add issuing organisation", date: "Add date", image: "" },
  { title: "[Sample] Web Development Course", org: "Add issuing organisation", date: "Add date", image: "" },
  { title: "[Sample] Database Certification", org: "Add issuing organisation", date: "Add date", image: "" },
  { title: "[Sample] Technical Workshop Certificate", org: "Add issuing organisation", date: "Add date", image: "" },
  { title: "[Sample] Online Course Completion", org: "Add issuing organisation", date: "Add date", image: "" }
];

// Activities timeline. Newest first. All are placeholders.
const activities = [
  { date: "Add date", title: "[Sample] College workshop", text: "Add the topic and what you learned." },
  { date: "Add date", title: "[Sample] Technical seminar", text: "Add the speaker or topic." },
  { date: "Add date", title: "[Sample] Hackathon or coding bootcamp", text: "Add the event and your role." },
  { date: "Add date", title: "[Sample] Department activity or tech fest", text: "Add what you took part in." },
  { date: "Add date", title: "[Sample] Volunteering or peer-learning session", text: "Add how you helped." }
];

/* ---------- PART 2: HOW THE PAGE WORKS ---------- */

// Short helpers
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Safely turn text into HTML-safe text (so special characters never break the page)
function safe(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Small popup message at the bottom of the screen
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

// Remembering things in the browser (wrapped in try/catch in case the browser blocks it)
function loadSaved(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}

/* ----- Education and activities timelines ----- */
function timelineHTML(items) {
  return items.map((item) => `
    <div class="t-item">
      <span class="t-date">${safe(item.date)}</span>
      <h3>${safe(item.title)}</h3>
      <p>${safe(item.text)}</p>
    </div>`).join("");
}
$("#educationTimeline").innerHTML = timelineHTML(education);
$("#activityTimeline").innerHTML = timelineHTML(activities);

/* ----- Skills (cards can be removed, and are remembered) ----- */
function levelName(n) { return n >= 60 ? "Comfortable" : n >= 40 ? "Practising" : "Beginner"; }

function renderSkills() {
  const hidden = loadSaved("hiddenSkills", []);
  let html = "";
  for (const group in skills) {
    const cards = skills[group].map(([name, level]) => {
      const id = group + "|" + name;
      if (hidden.includes(id)) return "";
      return `
        <div class="skill-card">
          <button class="skill-remove" data-id="${safe(id)}" aria-label="Hide ${safe(name)}">×</button>
          <div class="row"><span>${safe(name)}</span><span class="level">${levelName(level)}</span></div>
          <div class="bar"><i data-level="${level}"></i></div>
        </div>`;
    }).join("");
    if (cards) html += `<div class="skill-group"><h3>${safe(group)}</h3><div class="skill-list">${cards}</div></div>`;
  }
  $("#skillsContainer").innerHTML = html || "<p>All skills are hidden. Use the button below to bring them back.</p>";
  // Fill the bars (small delay so the animation is visible)
  setTimeout(() => $$(".bar i").forEach((bar) => (bar.style.width = bar.dataset.level + "%")), 100);
}
$("#skillsContainer").addEventListener("click", (event) => {
  const button = event.target.closest(".skill-remove");
  if (!button) return;
  const hidden = loadSaved("hiddenSkills", []);
  hidden.push(button.dataset.id);
  save("hiddenSkills", hidden);
  renderSkills();
});
$("#resetSkills").addEventListener("click", () => { save("hiddenSkills", []); renderSkills(); });
renderSkills();

/* ----- Achievements with category filter ----- */
const categories = ["All", ...new Set(achievements.map((a) => a.category))];

function proofHTML(imagePath, label) {
  return imagePath
    ? `<img class="proof" src="${safe(imagePath)}" alt="Proof for ${safe(label)}" data-preview>`
    : `<div class="placeholder-img" data-preview>Proof image placeholder<br>(click to preview)</div>`;
}

function renderAchievements(filter) {
  const list = filter === "All" ? achievements : achievements.filter((a) => a.category === filter);
  $("#achGrid").innerHTML = list.map((a) => `
    <article class="card" data-title="${safe(a.title)}" data-image="${safe(a.proof)}" data-text="${safe(a.text)}">
      ${proofHTML(a.proof, a.title)}
      <div class="card-body">
        <span class="tag">${safe(a.category)}</span>
        <h3>${safe(a.title)}</h3>
        <p>${safe(a.text)}</p>
        <div class="card-meta"><span>${safe(a.date)}</span></div>
        <div class="card-actions">
          <a class="btn btn-outline" href="${a.link ? safe(a.link) : "#"}" ${a.link ? 'target="_blank" rel="noopener"' : 'data-nolink'}>View link</a>
        </div>
      </div>
    </article>`).join("");
}
$("#achFilters").innerHTML = categories.map((c, i) =>
  `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${safe(c)}">${safe(c)}</button>`).join("");
$("#achFilters").addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  $$(".filter-btn").forEach((b) => b.classList.remove("active"));
  button.classList.add("active");
  renderAchievements(button.dataset.filter);
});
renderAchievements("All");

/* ----- Projects ----- */
$("#projectGrid").innerHTML = projects.map((p) => `
  <article class="card" data-title="${safe(p.title)}" data-text="${safe(p.text)}" data-tech="${safe(p.tech.join(", "))}">
    <div class="placeholder-img" data-preview>Project preview placeholder<br>(click for details)</div>
    <div class="card-body">
      <h3>${safe(p.title)}</h3>
      <p>${safe(p.text)}</p>
      <div class="tags">${p.tech.map((t) => `<span class="tag">${safe(t)}</span>`).join("")}</div>
      <div class="card-actions">
        <a class="btn btn-outline" href="${p.github ? safe(p.github) : "#"}" ${p.github ? 'target="_blank" rel="noopener"' : 'data-nolink'}>GitHub</a>
        <a class="btn btn-primary" href="${p.demo ? safe(p.demo) : "#"}" ${p.demo ? 'target="_blank" rel="noopener"' : 'data-nolink'}>Live Demo</a>
      </div>
    </div>
  </article>`).join("");

/* ----- Certificates ----- */
$("#certGrid").innerHTML = certificates.map((c) => `
  <article class="card" data-title="${safe(c.title)}" data-image="${safe(c.image)}" data-text="${safe(c.org)} · ${safe(c.date)}">
    ${proofHTML(c.image, c.title)}
    <div class="card-body">
      <h3>${safe(c.title)}</h3>
      <p>${safe(c.org)}</p>
      <div class="card-meta"><span>${safe(c.date)}</span></div>
      <div class="card-actions"><button class="btn btn-outline" data-view>View Certificate</button></div>
    </div>
  </article>`).join("");

/* ----- Preview popup (certificates, proofs and project details) ----- */
function openModal(title, bodyHTML) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = bodyHTML;
  $("#modal").hidden = false;
  $("#modalClose").focus();
}
function closeModal() { $("#modal").hidden = true; }

document.addEventListener("click", (event) => {
  // Links that still point to "#" tell the student what to edit
  const emptyLink = event.target.closest("a[data-nolink]");
  if (emptyLink) {
    event.preventDefault();
    showToast("No link yet. Add one in js/script.js.");
    return;
  }
  // Clicking an image, a placeholder or the "View Certificate" button opens the popup
  const trigger = event.target.closest("[data-preview], [data-view]");
  if (!trigger) return;
  const card = trigger.closest(".card");
  const { title, image, text, tech } = card.dataset;
  let body = image
    ? `<img src="${image}" alt="${title}">`
    : `<div class="placeholder-img">${tech ? "Project preview placeholder" : "Certificate image placeholder"}</div>`;
  body += `<p style="margin-top:14px">${text}</p>`;
  if (tech) body += `<p><strong>Built with:</strong> ${tech}</p>`;
  openModal(title, body);
});
$("#modalClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (event) => { if (event.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });

/* ----- Mobile menu ----- */
const menuBtn = $("#menuBtn");
const navMenu = $("#navMenu");
menuBtn.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
});
// Close the menu after choosing a link
$$(".nav-links a").forEach((link) => link.addEventListener("click", () => {
  navMenu.classList.remove("open");
  menuBtn.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

/* ----- Highlight the nav link of the section on screen ----- */
const sections = $$("main section");
const navLinks = $$(".nav-links a");
const sectionWatcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((section) => sectionWatcher.observe(section));

/* ----- Reveal sections as they scroll into view ----- */
const revealWatcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("show"); revealWatcher.unobserve(entry.target); }
  });
}, { threshold: 0.08 });
$$(".reveal").forEach((el) => revealWatcher.observe(el));

/* ----- Typing animation ----- */
let wordIndex = 0, charIndex = 0, deleting = false;
function type() {
  const word = typingWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  $("#typing").textContent = word.slice(0, charIndex);
  let delay = deleting ? 45 : 90;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % typingWords.length; delay = 400; }
  setTimeout(type, delay);
}
type();

/* ----- Floating code symbols in the hero background ----- */
const symbols = ["{ }", "</>", "( )", "[ ]", "01", "=>", "#", "&&", "++", ";"];
$(".floaters").innerHTML = Array.from({ length: 14 }, (_, i) => {
  const left = Math.round(Math.random() * 95);
  const size = 16 + Math.round(Math.random() * 22);
  const time = 12 + Math.round(Math.random() * 14);
  const delay = -Math.round(Math.random() * 20);
  return `<span style="left:${left}%;font-size:${size}px;animation-duration:${time}s;animation-delay:${delay}s">${symbols[i % symbols.length]}</span>`;
}).join("");

/* ----- Dark / light mode (remembered) ----- */
const themeBtn = $("#themeBtn");
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀" : "☾";
  save("theme", theme);
}
setTheme(loadSaved("theme", "dark"));
themeBtn.addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

/* ----- Back-to-top button ----- */
const toTop = $("#toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("visible", window.scrollY > 500));
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ----- Contact form validation ----- */
const form = $("#contactForm");
function setError(id, message) {
  $("#" + id + "Error").textContent = message;
  $("#" + id).classList.toggle("invalid", Boolean(message));
  return !message;
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const subject = $("#subject").value.trim();
  const message = $("#message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Run every check (the & keeps all error messages updating together)
  const ok =
    setError("name", name.length < 2 ? "Enter your name (at least 2 letters)." : "") &
    setError("email", !emailPattern.test(email) ? "Enter a valid email, like name@example.com." : "") &
    setError("subject", subject.length < 3 ? "Enter a subject (at least 3 letters)." : "") &
    setError("message", message.length < 10 ? "Write a message of at least 10 characters." : "");
  if (!ok) { showToast("Please fix the highlighted fields."); return; }

  // No server here, so open the visitor's email app with the message filled in.
  // EDIT: use your real email address below.
  const body = `${message}\n\nFrom: ${name} (${email})`;
  window.location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  showToast("Opening your email app…");
  form.reset();
});

/* ----- Footer year ----- */
$("#year").textContent = new Date().getFullYear();
