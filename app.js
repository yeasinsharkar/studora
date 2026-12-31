/* STUDORA showcase — module explorer */
"use strict";
const MODULES = [
  ["🪪","Student ID Card","Unique Student ID, own photo, real scannable QR verification, lost/reissue/revoke, recovery codes.","Identity"],
  ["🤖","AI Tutor + Local AI","Subject tutoring, step-by-step help, quizzes and flashcards. Built-in tutor plus configurable Ollama local models — no paid API required.","Learn"],
  ["🎓","CSE Subjects","63 subjects across 8 semesters with credits, key topics, progress tracking and one-click LMS enroll.","Learn"],
  ["🔬","Research Center","Live academic search with real papers and DOIs, saved references, proposal and literature-review workspace.","Research"],
  ["📝","Notes & Writing Studio","Subject notes, assignment drafts, templates, citations and export — with version history.","Create"],
  ["📄","PDF Center","Upload, view, extract text, merge, split, rotate and convert PDFs in a private library.","Create"],
  ["🗂️","Office Studio","Word, Excel and PowerPoint studios: documents, formulas and charts, slide decks with present mode.","Create"],
  ["💻","Coding Lab","Code editor with sandboxed JavaScript/HTML run, projects, exercises and AI explanation.","Build"],
  ["👥","Collaboration","Study groups with invite codes, discussion, shared notes, team board and privacy controls.","Together"],
  ["🎬","Media Studio","Script, subtitle (SRT/VTT) and thumbnail studios, content planner and media library.","Create"],
  ["💼","Career Center","Resume/CV and cover-letter builders, skill roadmaps, job tracker and interview practice.","Grow"],
  ["🏛️","University Explorer","60 Bangladesh and international universities — search, bookmark and compare, official links only.","Grow"],
  ["📚","LMS","Course workspaces, lessons, MCQ quizzes with spaced repetition, progress and study streaks.","Learn"],
  ["🗓️","Planner & GPA","Tasks, deadlines, Pomodoro, attendance, GPA/CGPA tracking and study goals.","Organise"],
  ["⚡","Automation Center","Trigger → action rules, templates, approval inbox and execution history.","Organise"],
  ["☁️","Personal Cloud","Folders, upload, search, sharing, version history and full backup export/restore.","Organise"],
];
const grid = document.getElementById("moduleGrid");
const filters = document.getElementById("filters");
const cats = ["All", ...new Set(MODULES.map(m => m[3]))];
function render(cat) {
  grid.innerHTML = MODULES.filter(m => cat === "All" || m[3] === cat).map(m =>
    `<button class="card" data-module="${m[1]}"><div class="icon">${m[0]}</div><h3>${m[1]}</h3><p>${m[2]}</p><span class="tag">${m[3]} · Live</span><span class="open-hint">Click to see details →</span></button>`).join("");
  filters.innerHTML = cats.map(c =>
    `<button class="${c === cat ? "on" : ""}" data-cat="${c}">${c}</button>`).join("");
  filters.querySelectorAll("button").forEach(b =>
    b.addEventListener("click", () => render(b.dataset.cat)));
}
render("All");

/* Clickable cards -> detail modal */
const FEATURES = {
  "Student ID Card": ["Register and get your Student ID instantly", "Upload your own photo with crop/zoom", "Download PNG / print — QR scans to verification", "Lost, reissue and revoke controls"],
  "AI Tutor + Local AI": ["Ask any subject question, step-by-step answers", "Generate MCQ quizzes and flashcards", "Connect your own Ollama local model", "Conversation history saved per student"],
  "CSE Subjects": ["Search 63 subjects by semester and category", "Credits, descriptions and key topics", "Mark enrolled / completed", "Ask AI Tutor or create a note from any subject"],
  "Research Center": ["Live search with real papers and DOIs", "Save references to your library", "Proposal and literature-review workspace", "No invented papers — ever"],
  "Notes & Writing Studio": ["Subject notes with search and tags", "Assignment templates and drafts", "Version history with restore", "Export your writing"],
  "PDF Center": ["Upload PDFs to a private library", "Viewer with page navigation and zoom", "Merge, split, rotate, extract pages", "Text extraction, AI summary and Q&A"],
  "Office Studio": ["Word: rich editor, table of contents, PDF export", "Excel: formulas, CSV, GPA/attendance templates, charts", "PowerPoint: slide editor, speaker notes, present mode"],
  "Coding Lab": ["Write and run JavaScript/HTML in a sandbox", "Save coding projects", "AI code explanation"],
  "Collaboration": ["Create study groups, invite by code or Student ID", "Discussion with pin, reply, report and block", "Shared notes and team board (To do / Doing / Done)"],
  "Media Studio": ["Script studio with speaking-time estimate", "Subtitle studio: SRT/VTT import and export", "1280×720 thumbnail maker, content planner"],
  "Career Center": ["Resume/CV builder with 3 templates and PDF export", "Cover letter and portfolio builders", "Skill roadmaps and job application tracker", "Interview practice with AI feedback"],
  "University Explorer": ["60 universities: Bangladesh public/private + international", "Search, filter, bookmark, compare up to 3", "Official website links — no invented fees or rankings"],
  "LMS": ["Enroll CSE subjects in one click", "Reading, video, note, quiz and assignment lessons", "Spaced-repetition revision dates", "Progress bars and study streak"],
  "Planner & GPA": ["Tasks, assignments, exams and class schedule", "Pomodoro focus timer", "Semester GPA and CGPA calculator"],
  "Automation Center": ["Install templates: Exam Countdown, Revision Reminder…", "Build trigger → action rules", "Approval inbox and execution history"],
  "Personal Cloud": ["Folders, categories and tags", "Upload, search, preview, download, share", "Version history and full backup export/restore"],
};
const backdrop = document.getElementById("modalBackdrop");
function openModal(m) {
  document.getElementById("modalIcon").textContent = m[0];
  document.getElementById("modalTitle").textContent = m[1];
  document.getElementById("modalBody").textContent = m[2];
  document.getElementById("modalFeatures").innerHTML =
    (FEATURES[m[1]] || []).map(f => `<li>${f}</li>`).join("");
  backdrop.hidden = false;
}
function closeModal() { backdrop.hidden = true; }
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOk").addEventListener("click", closeModal);
backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
grid.addEventListener("click", e => {
  const card = e.target.closest("[data-module]");
  if (!card) return;
  const m = MODULES.find(x => x[1] === card.dataset.module);
  if (m) openModal(m);
});
