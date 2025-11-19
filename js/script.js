// Toggle dark / light
const toggleBtn = document.getElementById("themeToggle");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
}

// Navegação do mapa mental (index.html)
const nodeCards = document.querySelectorAll(".node-card");

// Mapeamento dos tópicos para suas páginas
const topicPages = {
  "HTML": "pages/mapa-html.html",
  "CSS": "pages/css.html",
  "JavaScript": "pages/javascript.html",
  "Git & GitHub": "pages/git-github.html",
  "Carreira": "pages/carreira.html",
  "Organização & Estudos": "pages/organizacao-estudos.html",
  "Projetos": "pages/projetos.html"
};

nodeCards.forEach((card) => {
  const header = card.querySelector(".node-header");
  const label = card.querySelector(".node-label").textContent;
  
  header.addEventListener("click", () => {
    // Se existe uma página para este tópico, navega para ela
    if (topicPages[label]) {
      window.location.href = topicPages[label];
    } else {
      // Comportamento de acordeão como fallback
      const isOpen = card.classList.contains("open");
      nodeCards.forEach((c) => c.classList.remove("open"));
      if (!isOpen) card.classList.add("open");
    }
  });
});
