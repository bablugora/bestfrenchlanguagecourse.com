const WHATSAPP_NUMBER = "917082814430";

const waFloat = document.getElementById("waFloat");
if (waFloat) {
  waFloat.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Namaste, mujhe French demo class ki detail chahiye.")}`;
}

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
}
const coursesDropdown = document.getElementById("coursesDropdown");
const coursesDropBtn = document.getElementById("coursesDropBtn");

if (coursesDropdown && coursesDropBtn) {
  coursesDropBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = coursesDropdown.classList.toggle("open");
    coursesDropBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!coursesDropdown.contains(e.target)) {
      coursesDropdown.classList.remove("open");
      coursesDropBtn.setAttribute("aria-expanded", "false");
    }
  });
}
const phrases = [
  { fr: "Bonjour ! Je m'appelle Camille.", en: "Hello! My name is Camille." },
  { fr: "Je voudrais un café, s'il vous plaît.", en: "I would like a coffee, please." },
  { fr: "À mon avis, c'est une bonne idée.", en: "In my opinion, that's a good idea." }
];
let phraseIdx = 0;
const heroFr = document.getElementById("heroFr");
const heroEn = document.getElementById("heroEn");
const listenBtn = document.getElementById("listenBtn");
const nextPhraseBtn = document.getElementById("nextPhraseBtn");

function renderPhrase() {
  if (!heroFr || !heroEn) return;
  heroFr.textContent = phrases[phraseIdx].fr;
  heroEn.textContent = phrases[phraseIdx].en;
}

if (listenBtn) {
  listenBtn.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(phrases[phraseIdx].fr);
    utter.lang = "fr-FR";
    window.speechSynthesis.speak(utter);
  });
}

if (nextPhraseBtn) {
  nextPhraseBtn.addEventListener("click", () => {
    phraseIdx = (phraseIdx + 1) % phrases.length;
    renderPhrase();
  });
}

const previews = {
  A1: "Introduce yourself, order food, and read basic signs.",
  A2: "Talk about past events, travel smoothly, and handle daily emails.",
  B1: "Express opinions, handle interviews, and write structured essays.",
  B2: "Debate complex topics, understand native media, and prepare for DALF."
};
const previewTitle = document.getElementById("previewTitle");
const previewText = document.getElementById("previewText");
document.querySelectorAll("[data-preview]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-preview]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const lvl = btn.dataset.preview;
    if (previewTitle) previewTitle.textContent = `${lvl} Milestone:`;
    if (previewText) previewText.textContent = previews[lvl];
  });
});

const batches = [
  { level: "A1", focus: "Foundation & Pronunciation", mode: "Online", time: "Mon–Fri • Morning" },
  { level: "A1", focus: "Beginner Classroom Batch", mode: "Offline", time: "Mon–Fri • Evening" },
  { level: "A2", focus: "Conversation & Past Tenses", mode: "Online", time: "Mon–Fri • Evening" },
  { level: "B1", focus: "DELF B1 Exam Prep", mode: "Online", time: "Weekend + Practice" }
];

const tbody = document.getElementById("batchRows");
const chips = document.querySelectorAll("#batchFilters .chip");

function renderBatches(filter) {
  if (!tbody) return;
  const list = filter === "ALL"
    ? batches
    : batches.filter(b => b.level === filter || b.mode === filter);

  tbody.innerHTML = list.map(b => `
    <tr>
      <td><strong>${b.level}</strong></td>
      <td>${b.focus}</td>
      <td>${b.mode}</td>
      <td>${b.time}</td>
    </tr>
  `).join("");
}

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    renderBatches(chip.dataset.filter);
  });
});

const demoForm = document.getElementById("demoForm");
if (demoForm) {
  demoForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const level = document.getElementById("level").value;
    const mode = document.getElementById("mode").value;
    const note = document.getElementById("note").value.trim();

    const msg = `Namaste, mujhe French demo class chahiye.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ALevel: ${encodeURIComponent(level)}%0AMode: ${encodeURIComponent(mode)}%0ANote: ${encodeURIComponent(note)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
    const status = document.getElementById("status");
    if (status) status.textContent = "WhatsApp inquiry tab open ho gaya hai.";
  });
}

renderBatches("ALL"); 