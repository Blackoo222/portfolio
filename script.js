/* ==================================================
   DRIFA IBRAHIM OUALI — PORTFOLIO INTERACTIONS
================================================== */

const projectData = {
  payroll: {
    category: "01 — DATA & AUTOMATION · EXPÉRIENCE EN ENTREPRISE",
    title: "Gestion et exploitation des données de paie",
    description: "Un travail de préparation, de fiabilisation et d'exploitation de données de paie réalisé chez SARL Cyshield.",
    details: "Nettoyage et normalisation de 200 fichiers Excel représentant environ 200 000 lignes, intégration des barèmes de rémunération, modélisation et requêtes SQL sous SQLite, contrôles de qualité et de cohérence. Développement d'un outil Python / PySide6 pour consulter et filtrer les données de 70 employés, automatiser le reporting et générer des documents PDF. Le processus a permis un gain estimé à 83 heures par mois.",
    tools: ["Python", "openpyxl", "SQL", "SQLite", "PySide6", "ReportLab", "Excel"]
  },
  ai: {
    category: "02 — RECHERCHE & BUSINESS INTELLIGENCE · MASTER 2",
    title: "Analyse des usages de l'IA dans l'enseignement supérieur",
    description: "Projet de Master 2 à l'Université Paris 8 consacré à l'exploration d'un corpus de publications sur les usages de l'intelligence artificielle dans l'enseignement supérieur.",
    details: "Collecte et analyse exploratoire d'un corpus de publications à partir d'OpenAlex et d'Inoreader, exploration textuelle avec CorTexT et conception d'un dashboard Power BI de trois pages intégrant des KPI, des graphiques et des filtres interactifs. Le tableau de bord sert à présenter et interpréter les résultats. Les captures et détails visuels seront ajoutés ultérieurement.",
    tools: ["Power BI", "OpenAlex", "Inoreader", "CorTexT", "Data visualisation", "Data storytelling"]
  },
  dental: {
    category: "03 — DÉVELOPPEMENT LOGICIEL · PROJET INDÉPENDANT",
    title: "Logiciel de gestion pour deux cabinets dentaires",
    description: "Conception d'une solution de gestion à partir des besoins métier de deux dentistes.",
    details: "Recueil et analyse des besoins, conception d'une application de gestion des données patients, des dossiers et des historiques. Mise en place de fonctions de recherche et d'export PDF. Application développée en Python avec Tkinter et stockage des données dans SQLite.",
    tools: ["Python", "Tkinter", "SQLite", "SQL", "Export PDF", "Analyse des besoins"]
  },
  medoc: {
    category: "04 — APPLICATION MOBILE · PROJET DE FIN D'ÉTUDES",
    title: "Application mobile de partage de médicaments — SOS Medoc",
    description: "Projet de fin d'études visant à faciliter la recherche de médicaments et la mise en relation avec des pharmacies.",
    details: "Collecte, nettoyage et structuration des données de six pharmacies avec Python et Pandas. Modélisation des médicaments, pharmacies et disponibilités dans Firebase / Firestore, puis développement de l'application mobile avec Flutter et Dart.",
    tools: ["Python", "Pandas", "Firebase", "Firestore", "Flutter", "Dart", "Android Studio"]
  }
};

// Année automatique
document.getElementById("year").textContent = new Date().getFullYear();

// Barre de progression du défilement
const progressBar = document.querySelector(".scroll-progress");
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// Menu mobile
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("is-open");
}
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("is-open", !isOpen);
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

// Apparition progressive des éléments
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

// Fenêtres détaillées des projets
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");
const modalDetails = document.getElementById("modal-details");
const modalTools = document.getElementById("modal-tools");
let lastFocusedElement = null;

function openProject(projectKey, trigger) {
  const project = projectData[projectKey];
  if (!project) return;

  lastFocusedElement = trigger;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalDetails.textContent = project.details;
  modalTools.replaceChildren();

  project.tools.forEach(tool => {
    const tag = document.createElement("span");
    tag.textContent = tool;
    modalTools.appendChild(tag);
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeProject() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("[data-project]").forEach(card => {
  card.addEventListener("click", () => openProject(card.dataset.project, card));
});
document.querySelectorAll("[data-close-modal]").forEach(element => {
  element.addEventListener("click", closeProject);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeProject();
});
