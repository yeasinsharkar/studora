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
    `<article class="card"><div class="icon">${m[0]}</div><h3>${m[1]}</h3><p>${m[2]}</p><span class="tag">${m[3]} · Live</span></article>`).join("");
  filters.innerHTML = cats.map(c =>
    `<button class="${c === cat ? "on" : ""}" data-cat="${c}">${c}</button>`).join("");
  filters.querySelectorAll("button").forEach(b =>
    b.addEventListener("click", () => render(b.dataset.cat)));
}
render("All");
