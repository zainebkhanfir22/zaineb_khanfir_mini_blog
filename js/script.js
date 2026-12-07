const state = {
  articles: [],
  category: "Toutes",
  currentId: null,
};

const filtersEl = document.getElementById("filters");
const listEl = document.getElementById("list");
const detailEl = document.getElementById("detail");
const messageEl = document.getElementById("message");

async function loadArticles() {
  try {
    messageEl.textContent = "Chargement des recettes...";
    const response = await fetch("data/articles.json");
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }
    state.articles = await response.json();
    messageEl.textContent = "";
    renderFilters();
    showList();
  } catch (error) {
    console.error(error);
    messageEl.textContent =
      "Impossible de charger les articles. Vérifie que tu utilises Live Server.";
  }
}

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getFilteredArticles() {
  if (state.category === "Toutes") return state.articles;
  return state.articles.filter((a) => a.categorie === state.category);
}

function renderFilters() {
  const categories = [
    "Toutes",
    ...new Set(state.articles.map((a) => a.categorie)),
  ];
  filtersEl.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.className = "filter-btn";
    if (cat === state.category) btn.classList.add("active");
    btn.addEventListener("click", () => {
      state.category = cat;
      renderFilters();
      showList();
    });
    filtersEl.appendChild(btn);
  });
}

function showList() {
  detailEl.hidden = true;
  listEl.hidden = false;
  listEl.innerHTML = "";

  const articles = getFilteredArticles();
  if (articles.length === 0) {
    messageEl.textContent = "Aucun article dans cette catégorie.";
    return;
  }
  messageEl.textContent = "";

  articles.forEach((article, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${index * 80}ms`;

    const img = document.createElement("img");
    img.src = article.image;
    img.alt = article.titre;
    img.loading = "lazy";

    const body = document.createElement("div");
    body.className = "card-body";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = article.categorie;

    const title = document.createElement("h2");
    title.textContent = article.titre;

    const date = document.createElement("time");
    date.dateTime = article.date;
    date.textContent = formatDate(article.date);

    const excerpt = document.createElement("p");
    excerpt.textContent = article.contenu.slice(0, 90) + "...";

    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = "Lire la suite";
    btn.addEventListener("click", () => showDetail(article.id));

    body.append(tag, title, date, excerpt, btn);
    card.append(img, body);
    listEl.appendChild(card);
  });
}

function showDetail(id) {
  const articles = getFilteredArticles();
  const index = articles.findIndex((a) => a.id === id);
  if (index === -1) return;

  const article = articles[index];
  state.currentId = id;

  listEl.hidden = true;
  detailEl.hidden = false;
  detailEl.innerHTML = "";

  detailEl.classList.remove("fade-in");
  void detailEl.offsetWidth;
  detailEl.classList.add("fade-in");

  const back = document.createElement("button");
  back.className = "btn btn-outline";
  back.textContent = "← Retour aux recettes";
  back.addEventListener("click", showList);

  const img = document.createElement("img");
  img.src = article.image;
  img.alt = article.titre;

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = article.categorie;

  const title = document.createElement("h2");
  title.textContent = article.titre;

  const date = document.createElement("time");
  date.dateTime = article.date;
  date.textContent = formatDate(article.date);

  const content = document.createElement("p");
  content.className = "detail-content";
  content.textContent = article.contenu;

  const nav = document.createElement("div");
  nav.className = "detail-nav";

  const prev = document.createElement("button");
  prev.className = "btn";
  prev.textContent = "← Précédent";
  prev.disabled = index === 0;
  prev.addEventListener("click", () => showDetail(articles[index - 1].id));

  const next = document.createElement("button");
  next.className = "btn";
  next.textContent = "Suivant →";
  next.disabled = index === articles.length - 1;
  next.addEventListener("click", () => showDetail(articles[index + 1].id));

  nav.append(prev, next);
  detailEl.append(back, img, tag, title, date, content, nav);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
loadArticles();
