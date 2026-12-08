const state = {
  articles: [],
  category: "Toutes",
  query: "",
  currentId: null,
};

const filtersEl = document.getElementById("filters");
const listEl = document.getElementById("list");
const detailEl = document.getElementById("detail");
const messageEl = document.getElementById("message");
const searchEl = document.getElementById("search");
const countEl = document.getElementById("count");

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

function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function getFilteredArticles() {
  const query = normalize(state.query.trim());

  return state.articles.filter((article) => {
    const matchCategory =
      state.category === "Toutes" || article.categorie === state.category;
    if (!matchCategory) return false;

    if (query === "") return true;

    const searchableText = normalize(
      [
        article.titre,
        article.introduction,
        article.categorie,
        ...article.ingredients,
      ].join(" ")
    );
    return searchableText.includes(query);
  });
}

function createList(tag, items) {
  const list = document.createElement(tag);
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  return list;
}

function createSection(titleText, content) {
  const section = document.createElement("section");
  section.className = "recipe-section";
  const heading = document.createElement("h3");
  heading.textContent = titleText;
  section.append(heading, content);
  return section;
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

searchEl.addEventListener("input", (event) => {
  state.query = event.target.value;
  showList();
});

function showList() {
  detailEl.hidden = true;
  listEl.hidden = false;
  listEl.innerHTML = "";

  const articles = getFilteredArticles();

  const plural = articles.length > 1 ? "s" : "";
  countEl.textContent = `${articles.length} recette${plural}`;

  if (articles.length === 0) {
    const query = state.query.trim();
    messageEl.textContent = query
      ? `Aucune recette ne correspond à « ${query} ».`
      : "Aucune recette dans cette catégorie.";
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
    excerpt.textContent = article.introduction.slice(0, 90) + "...";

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
  countEl.textContent = "";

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

  const intro = document.createElement("p");
  intro.className = "detail-intro";
  intro.textContent = article.introduction;

  const info = document.createElement("div");
  info.className = "recipe-info";
  const timeInfo = document.createElement("span");
  timeInfo.textContent = "⏱ " + article.temps;
  const servingsInfo = document.createElement("span");
  servingsInfo.textContent = "🍽 Pour " + article.portions;
  info.append(timeInfo, servingsInfo);

  const ingredientsSection = createSection(
    "🧺 Ingrédients",
    createList("ul", article.ingredients)
  );

  const stepsSection = createSection(
    "👩‍🍳 Préparation",
    createList("ol", article.etapes)
  );

  const tip = document.createElement("p");
  tip.className = "recipe-tip";
  tip.textContent = "💡 Astuce : " + article.astuce;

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
  detailEl.append(
    back,
    img,
    tag,
    title,
    date,
    intro,
    info,
    ingredientsSection,
    stepsSection,
    tip,
    nav
  );
  window.scrollTo({ top: 0, behavior: "smooth" });
}

loadArticles();
