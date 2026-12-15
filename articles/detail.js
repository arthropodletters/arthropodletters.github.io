
async function loadArticleDetail() {

  const slug = document.body.dataset.articleSlug;

  const container = document.getElementById("article-content");


  if (!slug || !container) {
    return;
  }


  try {

    const response = await fetch("../articles.json");

    if (!response.ok) {
      throw new Error("Could not load article metadata");
    }

    const data = await response.json();

    const article = (data.articles || []).find(item => {
      return item.slug === slug;
    });


    if (!article) {

      container.innerHTML = `

        <div class="article-not-found">

          <h1>Article not found</h1>

          <p>
            The requested article could not be found.
          </p>

          <a class="article-back" href="./">
            ← Back to all articles
          </a>

        </div>

      `;

      return;

    }


    document.title =
      `${article.title || "Article"} | Arthropod Letters`;


    const authors = (article.authors || []).map(author => {
      return escapeHTML(author);
    }).join(", ");


    const affiliations = (article.affiliations || []).map(item => {

      return `<p>${escapeHTML(item)}</p>`;

    }).join("");


    const keywords = (article.keywords || []).map(keyword => {

      return `<span>${escapeHTML(keyword)}</span>`;

    }).join("");


    const doiURL = safeURL(article.doi_url);

    const zenodoURL = safeURL(article.zenodo_url);


    const recordNumber = escapeHTML(
      article.article_number || ""
    );


    container.innerHTML = `

      <div class="article-breadcrumb">

        <a href="./">Articles</a>

        <span> / </span>

        <span>${recordNumber}</span>

      </div>


      <header class="article-header">

        <p class="article-type">
          ${escapeHTML(article.article_type || "Research Article")}
        </p>


        <h1>
          ${escapeHTML(article.title || "Untitled")}
        </h1>


        <p class="article-authors">
          ${authors}
        </p>


        <div class="article-affiliations">

          ${affiliations}

        </div>


        <div class="article-dates">

          <div class="article-date-item">

            <span class="article-date-label">
              Received
            </span>

            <span class="article-date-value">
              ${formatDate(article.received)}
            </span>

          </div>


          <div class="article-date-item">

            <span class="article-date-label">
              Accepted
            </span>

            <span class="article-date-value">
              ${formatDate(article.accepted)}
            </span>

          </div>


          <div class="article-date-item">

            <span class="article-date-label">
              Published online
            </span>

            <span class="article-date-value">
              ${formatDate(article.online)}
            </span>

          </div>

        </div>

      </header>



      <section class="article-record">

        <p>
          <strong>Article:</strong>
          ${recordNumber}
        </p>


        ${article.doi ? `

          <p>
            <strong>DOI:</strong>

            ${doiURL
              ? `<a href="${doiURL}" target="_blank" rel="noopener">
                   ${escapeHTML(article.doi)}
                 </a>`
              : escapeHTML(article.doi)
            }

          </p>

        ` : ""}


        ${zenodoURL ? `

          <a class="zenodo-link"
             href="${zenodoURL}"
             target="_blank"
             rel="noopener">

            View article on Zenodo ↗

          </a>

        ` : ""}

      </section>



      <section class="article-section">

        <h2>Abstract</h2>

        <p class="article-abstract">
          ${escapeHTML(article.abstract || "Abstract not available.")}
        </p>

      </section>



      <section class="article-section">

        <h2>Keywords</h2>

        <div class="article-keywords">

          ${keywords || "<span>Not available</span>"}

        </div>

      </section>



      ${article.pdf_url && safeURL(article.pdf_url) ? `

        <section class="article-section">

          <h2>Full text</h2>

          <p>
            <a href="${safeURL(article.pdf_url)}"
               target="_blank"
               rel="noopener">

              Download PDF from Zenodo ↗

            </a>
          </p>

        </section>

      ` : ""}



      <a class="article-back" href="./">

        ← Back to all articles

      </a>

    `;


  } catch (error) {

    container.innerHTML = `

      <div class="article-not-found">

        <h1>Unable to load article</h1>

        <p>
          Please try again later.
        </p>

      </div>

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



function safeURL(value) {

  if (!value) return "";

  try {

    const url = new URL(value);

    if (url.protocol !== "https:") {
      return "";
    }

    return url.href;

  } catch {

    return "";

  }

}



loadArticleDetail();
