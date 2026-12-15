// 文章数据库：新文章直接添加到数组最上方即可
const articlesData = [
    {
        id: "e2026002",
        type: "Research Letter",
        title: "Complete mitochondrial genome and phylogenetic implications of a rare leaf beetle species (Coleoptera: Chrysomelidae)",
        authors: "Zhang W., Li H., Wang Y.*",
        affiliation: "Institute of Zoology, Chinese Academy of Sciences, Beijing, China",
        received: "10 November 2026",
        accepted: "02 December 2026",
        published: "15 December 2026",
        volume: "Vol. 1, Article e2026002",
        doi: "10.5281/zenodo.17840721", // 替换为实际的 Zenodo DOI
        // 注意：在 Zenodo 链接末尾加上 ?download=1 可让用户点击后直接下载到本地
        pdfUrl: "https://zenodo.org/records/17840721/files/example_article.pdf?download=1",
        zenodoRecordUrl: "https://doi.org/10.5281/zenodo.17840721",
        keywords: ["Mitogenome", "Coleoptera", "Phylogenetics", "Codon usage"],
        abstract: "Here we report the complete circular mitochondrial genome of a representative leaf beetle species, spanning 15,842 bp and encoding the typical set of 37 metazoan mitochondrial genes (13 protein-coding genes, 22 tRNAs, and 2 rRNAs) plus a non-coding control region. Phylogenetic reconstruction based on concatenated protein-coding genes strongly supports the monophyly of the subfamily and clarifies basal evolutionary relationships."
    },
    {
        id: "e2026001",
        type: "Editorial & Inaugural Letter",
        title: "Launching Arthropod Letters: An independent, zero-cost diamond open-access venue for rapid arthropod research",
        authors: "Editorial Office of Arthropod Letters*",
        affiliation: "Arthropod Letters Editorial Board",
        received: "01 November 2026",
        accepted: "05 November 2026",
        published: "10 November 2026",
        volume: "Vol. 1, Article e2026001",
        doi: "10.5281/zenodo.10000001",
        pdfUrl: "https://zenodo.org/records/10000001/files/editorial_2026.pdf?download=1",
        zenodoRecordUrl: "https://doi.org/10.5281/zenodo.10000001",
        keywords: ["Diamond Open Access", "Arthropoda", "Scholar-led Publishing"],
        abstract: "Arthropod Letters is established to provide a barrier-free, high-integrity publication platform for entomologists, arachnologists, and carcinologists worldwide. By leveraging permanent archival infrastructure via Zenodo and transparent editorial standards, we eliminate both author processing charges and reader paywalls while maintaining strict originality requirements."
    }
];

// 渲染文章列表
function renderArticles(articles) {
    const container = document.getElementById('article-list');
    if (!container) return;

    if (articles.length === 0) {
        container.innerHTML = '<p class="no-results">No articles match your search criteria.</p>';
        return;
    }

    container.innerHTML = articles.map((art, index) => `
        <article class="article-card">
            <div class="article-meta-top">
                <span class="badge-type">${art.type}</span>
                <span class="meta-vol">${art.volume}</span>
                <span class="meta-date">Published: ${art.published}</span>
            </div>
            <h3 class="article-title">
                <a href="${art.zenodoRecordUrl}" target="_blank" rel="noopener">${art.title}</a>
            </h3>
            <p class="article-authors">${art.authors}</p>
            <p class="article-doi">
                DOI: <a href="${art.zenodoRecordUrl}" target="_blank" rel="noopener">https://doi.org/${art.doi}</a>
            </p>
            
            <!-- 摘要折叠区 -->
            <div id="abstract-${index}" class="article-abstract" style="display: none;">
                <strong>Abstract:</strong> ${art.abstract}
                <div class="article-dates-detail">
                    <span>Received: ${art.received}</span> · 
                    <span>Accepted: ${art.accepted}</span> · 
                    <span>Keywords: ${art.keywords.join(', ')}</span>
                </div>
            </div>

            <!-- 操作按钮栏 -->
            <div class="article-actions">
                <button class="btn btn-outline btn-sm" onclick="toggleAbstract(${index}, this)">
                    Show Abstract
                </button>
                <a href="${art.pdfUrl}" class="btn btn-primary btn-sm" download>
                    &#11015; View PDF (Zenodo)
                </a>
                <button class="btn btn-ghost btn-sm" onclick="copyCitation('${art.authors}', '${art.published.slice(-4)}', '${art.title.replace(/'/g, "\\'")}', '${art.volume}', '${art.doi}', this)">
                    Cite
                </button>
            </div>
        </article>
    `).join('');
}

// 展开/收起摘要
function toggleAbstract(index, btn) {
    const absDiv = document.getElementById(`abstract-${index}`);
    if (absDiv.style.display === 'none') {
        absDiv.style.display = 'block';
        btn.textContent = 'Hide Abstract';
    } else {
        absDiv.style.display = 'none';
        btn.textContent = 'Show Abstract';
    }
}

// 一键复制标准学术引用格式
function copyCitation(authors, year, title, volume, doi, btn) {
    const citation = `${authors} (${year}). ${title}. Arthropod Letters, ${volume}. https://doi.org/${doi}`;
    navigator.clipboard.writeText(citation).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = originalText, 2000);
    });
}

// 实时搜索过滤
function filterArticles() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = articlesData.filter(art => 
        art.title.toLowerCase().includes(query) ||
        art.authors.toLowerCase().includes(query) ||
        art.abstract.toLowerCase().includes(query) ||
        art.keywords.some(k => k.toLowerCase().includes(query))
    );
    renderArticles(filtered);
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
    renderArticles(articlesData);
});
