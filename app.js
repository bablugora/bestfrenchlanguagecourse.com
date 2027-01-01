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

// days: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
// hour & minute: 24-hour IST format (apne exact batch timings yahan update karein)
const batches = [
  {
    level: "A1",
    focus: "Foundation & Pronunciation",
    mode: "Online",
    time: "Mon–Fri • 09:00 AM IST",
    days: [1, 2, 3, 4, 5],
    hour: 9,
    minute: 0,
    durationMin: 60
  },
  {
    level: "A1",
    focus: "Beginner Classroom Batch",
    mode: "Offline",
    time: "Mon–Fri • 06:00 PM IST",
    days: [1, 2, 3, 4, 5],
    hour: 18,
    minute: 0,
    durationMin: 60
  },
  {
    level: "A2",
    focus: "Conversation & Past Tenses",
    mode: "Online",
    time: "Mon–Fri • 07:30 PM IST",
    days: [1, 2, 3, 4, 5],
    hour: 19,
    minute: 30,
    durationMin: 60
  },
  {
    level: "B1",
    focus: "DELF B1 Exam Prep",
    mode: "Online",
    time: "Sat–Sun • 10:00 AM IST",
    days: [6, 0],
    hour: 10,
    minute: 0,
    durationMin: 90
  }
];

const IST_OFFSET_MS = 330 * 60 * 1000;
const pad2 = (n) => String(n).padStart(2, "0");

function formatCountdown(diffMs) {
  const totalSec = Math.max(0, Math.floor(diffMs / 1000));
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return d > 0
    ? `${d}d ${pad2(h)}h ${pad2(m)}m ${pad2(s)}s`
    : `${pad2(h)}h ${pad2(m)}m ${pad2(s)}s`;
}

function getNextClassInfo(batch, nowMs) {
  const istNow = new Date(nowMs + IST_OFFSET_MS);
  const durationMs = (batch.durationMin || 60) * 60 * 1000;

  for (let d = 0; d <= 7; d++) {
    const candidateDay = (istNow.getUTCDay() + d) % 7;
    if (!batch.days.includes(candidateDay)) continue;

    const startUtcMs =
      Date.UTC(
        istNow.getUTCFullYear(),
        istNow.getUTCMonth(),
        istNow.getUTCDate() + d,
        batch.hour,
        batch.minute,
        0
      ) - IST_OFFSET_MS;

    const endUtcMs = startUtcMs + durationMs;

    if (nowMs >= startUtcMs && nowMs < endUtcMs) {
      return { live: true, startUtcMs, diffMs: 0 };
    }
    if (startUtcMs > nowMs) {
      return { live: false, startUtcMs, diffMs: startUtcMs - nowMs };
    }
  }
  return null;
}

const tbody = document.getElementById("batchRows");
const chips = document.querySelectorAll("#batchFilters .chip");

function renderBatches(filter) {
  if (!tbody) return;
  const list = batches
    .map((b, idx) => ({ ...b, idx }))
    .filter((b) => filter === "ALL" || b.level === filter || b.mode === filter);

  tbody.innerHTML = list
    .map(
      (b) => `
      <tr>
        <td><strong>${b.level}</strong></td>
        <td>${b.focus}</td>
        <td>${b.mode}</td>
        <td>${b.time}</td>
        <td class="batch-countdown" data-batch-idx="${b.idx}">--:--:--</td>
      </tr>
    `
    )
    .join("");

  updateClocksAndCountdowns();
}

function updateClocksAndCountdowns() {
  const now = new Date();
  const nowMs = now.getTime();

  const istTimeEl = document.getElementById("istClock");
  const istDateEl = document.getElementById("istDate");
  const parisTimeEl = document.getElementById("parisClock");
  const parisDateEl = document.getElementById("parisDate");

  if (istTimeEl && istDateEl) {
    istTimeEl.textContent = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(now);
    istDateEl.textContent = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(now);
  }

  if (parisTimeEl && parisDateEl) {
    parisTimeEl.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Paris",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(now);
    parisDateEl.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Paris",
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(now);
  }

  document.querySelectorAll(".batch-countdown").forEach((cell) => {
    const idx = Number(cell.dataset.batchIdx);
    const batch = batches[idx];
    if (!batch) return;
    const info = getNextClassInfo(batch, nowMs);
    if (!info) return;

    cell.classList.toggle("is-live", info.live);
    cell.textContent = info.live ? "Live Now" : `in ${formatCountdown(info.diffMs)}`;
  });

  const nextCountdownEl = document.getElementById("nextBatchCountdown");
  const nextTitleEl = document.getElementById("nextBatchTitle");
  const nextSlotEl = document.getElementById("nextBatchSlot");

  if (nextCountdownEl && nextTitleEl && nextSlotEl) {
    let soonest = null;
    for (const batch of batches) {
      const info = getNextClassInfo(batch, nowMs);
      if (!info) continue;
      if (!soonest || (info.live && !soonest.info.live) || (!soonest.info.live && info.diffMs < soonest.info.diffMs)) {
        soonest = { batch, info };
      }
    }

    if (soonest) {
      const startDate = new Date(soonest.info.startUtcMs);
      const istLabel = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(startDate);
      const parisLabel = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Paris",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(startDate);

      nextCountdownEl.textContent = soonest.info.live
        ? "Live Now"
        : formatCountdown(soonest.info.diffMs);
      nextCountdownEl.style.color = soonest.info.live ? "#16a34a" : "var(--navy)";
      nextTitleEl.textContent = `${soonest.batch.level} • ${soonest.batch.focus}`;
      nextSlotEl.textContent = `${soonest.batch.mode} · ${istLabel} IST (${parisLabel} Paris)`;
    }
  }
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderBatches(chip.dataset.filter);
  });
});

const demoForm = document.getElementById("demoForm");

if (demoForm) {
  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name")?.value.trim() || "";
    const phone = document.getElementById("phone")?.value.trim() || "";
    const level = document.getElementById("level")?.value || "";
    const mode = document.getElementById("mode")?.value || "";
    const note = document.getElementById("note")?.value.trim() || "";

    const plainMsg = [
      "Namaste, mujhe French demo class chahiye.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Level: ${level}`,
      `Mode: ${mode}`,
      `Note: ${note}`
    ].join("\n");

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "demo_whatsapp_submit",
      demo_level: level,
      demo_mode: mode
    });

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(plainMsg)}`,
      "_blank",
      "noopener"
    );
    const status = document.getElementById("status");
    if (status) status.textContent = "WhatsApp inquiry tab open ho gaya hai.";
  });
}
function initLiveSchedule() {
  if (tbody) {
    renderBatches("ALL");
  } else {
    updateClocksAndCountdowns();
  }
  setInterval(updateClocksAndCountdowns, 1000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLiveSchedule);
} else {
  initLiveSchedule();
}
(() => {
  const modal = document.getElementById("frenchPopup");
  if (!modal) return;

  const STORAGE_KEY = "popup.dismissed";

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function dismissForever() {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {}
    closeModal();
  }

  let shouldShow = true;
  try {
    shouldShow = localStorage.getItem(STORAGE_KEY) !== "true";
  } catch {}

  if (shouldShow) {
    window.addEventListener("DOMContentLoaded", () => {
      setTimeout(openModal, 700);
    });
  }

  modal.querySelectorAll("[data-popup-close]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  modal.querySelector("[data-popup-dismiss]")?.addEventListener("click", dismissForever);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  const waCta = document.getElementById("popupWaCta");
  if (waCta) {
    waCta.addEventListener("click", () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "popup_whatsapp_click",
        popup_source: "batch_modal"
      });
    });
  }
})();