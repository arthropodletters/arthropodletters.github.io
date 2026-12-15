
async function loadPublicationList() {

  const container = document.getElementById("article-list");

  const count = document.getElementById("article-count");


  try {

    const response = await fetch("../articles.json");

    if (!response.ok) {
      throw new Error("Could not load articles.json");
    }

    const data = await response.json();

    const articles = (data.articles || []).sort((a, b) => {
      return (b.online || "").localeCompare(a.online || "");
    });


    count.textContent =
      `${articles.length} published article${articles.length === 1 ? "" : "s"}`;


    if (articles.length === 0) {

      container.innerHTML = `
        <div class="empty-publications">
          <h2>No articles published yet</h2>
          <p>
            Articles will appear here after their publication
            on Arthropod Letters.
          </p>
        </div>
      `;

      return;

    }


    container.innerHTML = articles.map(article => {

      const articleURL =
        `${encodeURIComponent(article.slug)}.html`;

      const authors =
        (article.authors || []).join(", ");


      return `

        <article class="publication-item">

          <div class="publication-number">
            ${escapeHTML(article.article_number || "")}
          </div>


          <h2 class="publication-title">

            <a href="${articleURL}">
              ${escapeHTML(article.title || "Untitled")}
            </a>

          </h2>


          <p class="publication-authors">
            ${escapeHTML(authors)}
          </p>


          <div class="publication-dates">

            <span>
              Received: ${formatDate(article.received)}
            </span>

            <span>
              Accepted: ${formatDate(article.accepted)}
            </span>

            <span>
              Published online: ${formatDate(article.online)}
            </span>

          </div>

        </article>

      `;

    }).join("");


  } catch (error) {

    container.innerHTML = `
      <p class="muted">
        The article list is temporarily unavailable.
      </p>
    `;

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


loadPublicationList();
