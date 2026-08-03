const timelineTabs = [...document.querySelectorAll("[data-timeline]")];
const timelinePanels = [...document.querySelectorAll("[data-panel]")];
const lensTabs = [...document.querySelectorAll("[data-lens]")];
const lensPanels = [...document.querySelectorAll("[data-lens-panel]")];

function activateTab(tabs, panels, key, tabAttribute, panelAttribute) {
  tabs.forEach((tab) => {
    const active = tab.dataset[tabAttribute] === key;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset[panelAttribute] !== key;
  });
}

function configureTabs(tabs, panels, tabAttribute, panelAttribute) {
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      activateTab(tabs, panels, tab.dataset[tabAttribute], tabAttribute, panelAttribute);
    });

    tab.addEventListener("keydown", (event) => {
      const vertical = tab.closest("[aria-orientation='vertical']");
      const previousKey = vertical ? "ArrowUp" : "ArrowLeft";
      const nextKey = vertical ? "ArrowDown" : "ArrowRight";
      let nextIndex;

      if (event.key === previousKey) nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === nextKey) nextIndex = (index + 1) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex === undefined) return;

      event.preventDefault();
      const nextTab = tabs[nextIndex];
      activateTab(tabs, panels, nextTab.dataset[tabAttribute], tabAttribute, panelAttribute);
      nextTab.focus();
    });
  });
}

configureTabs(timelineTabs, timelinePanels, "timeline", "panel");
configureTabs(lensTabs, lensPanels, "lens", "lensPanel");

const heroMilestones = [...document.querySelectorAll("[data-hero-hito]")];
heroMilestones.forEach((milestone) => {
  milestone.addEventListener("click", () => {
    const key = milestone.dataset.heroHito;
    if (key === "panini" || key === "royal") {
      activateTab(timelineTabs, timelinePanels, key, "timeline", "panel");
    }
    heroMilestones.forEach((item) => item.removeAttribute("aria-current"));
    milestone.setAttribute("aria-current", "true");
  });
});

const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector(".sr-only").textContent = "Abrir menú";
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
}

function syncTimelineOrientation() {
  const tabList = timelineTabs[0]?.closest("[role='tablist']");
  if (tabList) tabList.setAttribute("aria-orientation", window.innerWidth <= 760 ? "horizontal" : "vertical");
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  if (open) {
    closeMenu();
    return;
  }
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.querySelector(".sr-only").textContent = "Cerrar menú";
  nav.classList.add("open");
  document.body.classList.add("menu-open");
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
  syncTimelineOrientation();
});
syncTimelineOrientation();

document.addEventListener("keydown", (event) => {
  if (menuToggle.getAttribute("aria-expanded") !== "true") return;
  if (event.key === "Escape") {
    closeMenu();
    menuToggle.focus();
    return;
  }

  if (event.key !== "Tab") return;
  const focusable = [menuToggle, ...nav.querySelectorAll("a")];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const progress = document.querySelector("[data-progress]");
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const value = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
  progress.style.width = `${value * 100}%`;
}
document.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const soundTrigger = document.querySelector("[data-sound-trigger]");
const soundDemo = document.querySelector("[data-sound-demo]");
const resultLetter = document.querySelector("[data-result-letter]");
const resultName = document.querySelector("[data-result-name]");
const cognates = document.querySelector("[data-cognates]");

soundTrigger.addEventListener("click", () => {
  const active = soundTrigger.getAttribute("aria-pressed") === "true";
  soundTrigger.setAttribute("aria-pressed", String(!active));
  soundTrigger.querySelector("span").textContent = active ? "Aplicar cambio" : "Reiniciar cambio";
  soundDemo.classList.toggle("active", !active);
  resultLetter.textContent = active ? "?" : "f";
  resultName.textContent = active ? "activa el cambio" : "fricativa sorda";
  cognates.hidden = active;
});

const classificationButtons = [...document.querySelectorAll("[data-classification]")];
const classificationViews = [...document.querySelectorAll("[data-view]")];
classificationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.classification;
    classificationButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    classificationViews.forEach((view) => {
      view.hidden = view.dataset.view !== selected;
    });
  });
});

const balance = document.querySelector("[data-balance]");
const balanceButtons = [...document.querySelectorAll("[data-balance-button]")];
balanceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.balanceButton;
    balance.dataset.active = selected;
    balanceButtons.forEach((item) => item.setAttribute("aria-expanded", String(item === button)));
  });
});

const quiz = document.querySelector("[data-quiz]");
const score = document.querySelector("[data-score]");
const questions = [...quiz.querySelectorAll("[data-question]")];

quiz.addEventListener("submit", (event) => {
  event.preventDefault();
  let correctAnswers = 0;

  questions.forEach((question) => {
    const selected = question.querySelector("input:checked");
    const feedback = question.querySelector(".question-feedback");
    const isCorrect = selected?.hasAttribute("data-correct") ?? false;
    question.classList.toggle("correct", isCorrect);
    question.classList.toggle("incorrect", !isCorrect);

    if (!selected) {
      feedback.textContent = "Selecciona una respuesta antes de comprobar.";
    } else if (isCorrect) {
      correctAnswers += 1;
      feedback.textContent = "Conexión correcta.";
    } else {
      const correctLabel = question.querySelector("[data-correct]").parentElement.textContent.trim();
      feedback.textContent = `Revisa esta relación. Respuesta: ${correctLabel}`;
    }
  });

  score.textContent = correctAnswers;
  const firstIncorrect = quiz.querySelector("fieldset.incorrect");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  (firstIncorrect || quiz).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
});

quiz.addEventListener("reset", () => {
  window.setTimeout(() => {
    questions.forEach((question) => {
      question.classList.remove("correct", "incorrect");
      question.querySelector(".question-feedback").textContent = "";
    });
    score.textContent = "0";
  }, 0);
});

const terms = {
  analogia: {
    title: "Analogía",
    definition: "Proceso de cambio lingüístico por el que se crean o modifican formas a semejanza de patrones morfológicos más productivos."
  },
  diacronia: {
    title: "Diacronía",
    definition: "Perspectiva de estudio de la lengua a lo largo de su evolución histórica. Se opone a la sincronía, que observa un estado de lengua en un momento determinado."
  },
  ley: {
    title: "Ley fonética",
    definition: "Formulación de un cambio fonético regular que ocurre en una lengua, en un tiempo y espacio definidos, y bajo condiciones fonéticas específicas."
  },
  metodo: {
    title: "Método comparativo",
    definition: "Procedimiento sistemático para demostrar el parentesco genético entre lenguas y reconstruir su ancestro común o protolengua."
  },
  prescriptivismo: {
    title: "Prescriptivismo",
    definition: "Enfoque del estudio lingüístico que establece normas sobre el uso considerado correcto de una lengua y emite juicios de valor."
  },
  racionalismo: {
    title: "Racionalismo",
    definition: "Corriente filosófica que acentúa el papel de la razón en la adquisición del conocimiento. Aplicada a la lingüística, busca una gramática universal basada en la lógica."
  }
};

const termDialog = document.querySelector("[data-term-dialog]");
const termTitle = document.querySelector("[data-term-title]");
const termDefinition = document.querySelector("[data-term-definition]");
const closeDialog = document.querySelector("[data-dialog-close]");

document.querySelectorAll("[data-term]").forEach((button) => {
  button.addEventListener("click", () => {
    const term = terms[button.dataset.term];
    termTitle.textContent = term.title;
    termDefinition.textContent = term.definition;
    termDialog.showModal();
  });
});

closeDialog.addEventListener("click", () => termDialog.close());
termDialog.addEventListener("click", (event) => {
  const bounds = termDialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) termDialog.close();
});
