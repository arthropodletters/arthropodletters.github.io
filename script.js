
async function loadArticles() {

  const container = document.getElementById("article-list");
  const count = document.getElementById("article-count");

  try {

    const response = await fetch("articles.json");

    if (!response.ok) {
      throw new Error("Could not load articles.json");
    }

    const data = await response.json();

    const articles = (data.articles || []).sort((a, b) => {
      return (b.online || "").localeCompare(a.online || "");
    });

    count.textContent =
      `${articles.length} article${articles.length === 1 ? "" : "s"}`;

    if (articles.length === 0) {

      container.innerHTML =
        '<p class="muted">No articles have been published yet. Please check back later.</p>';

      return;

    }

    container.innerHTML = articles.map(article => {

      const articleURL =
        `articles/${encodeURIComponent(article.slug)}.html`;

      const authors = (article.authors || []).join(", ");

      return `

        <article class="article-card">

          <div class="article-meta">
            ${escapeHTML(article.article_number || "")}
          </div>

          <h3>
            <a class="homepage-article-link"
               href="${articleURL}">
              ${escapeHTML(article.title || "Untitled")}
            </a>
          </h3>

          <p class="authors">
            ${escapeHTML(authors)}
          </p>

          <div class="article-meta">

            Received: ${formatDate(article.received)}

            &nbsp; · &nbsp;

            Accepted: ${formatDate(article.accepted)}

            &nbsp; · &nbsp;

            Published online: ${formatDate(article.online)}

          </div>

        </article>

      `;

    }).join("");

  } catch (error) {

    container.innerHTML =
      '<p class="muted">Article list is temporarily unavailable.</p>';

    console.error(error);

  }

}


function formatDate(date) {

  if (!date) return "—";

  const parsed = new Date(date + "T00:00:00");

  if (Number.isNaN(parsed.getTime())) {
    return escapeHTML(date);
  }

  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

}


function escapeHTML(value) {

  return String(value).replace(/[&<>"']/g, char => ({

    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"

  })[char]);

}


document.getElementById("year").textContent =
  new Date().getFullYear();

loadArticles();
