async function loadArticles(){
  const container=document.getElementById('article-list');
  try{
    const response=await fetch('articles.json');
    if(!response.ok) throw new Error('Could not load article metadata');
    const data=await response.json();
    const articles=(data.articles||[]).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
    document.getElementById('article-count').textContent=`${articles.length} article${articles.length===1?'':'s'}`;
    if(!articles.length){container.innerHTML='<p class="muted">No articles have been published yet. Please check back later.</p>';return;}
    container.innerHTML=articles.map(a=>`
      <article class="article-card">
        <div class="article-meta">${escapeHTML(a.article_number||'')} ${a.date?'· '+escapeHTML(a.date):''}</div>
        <h3>${escapeHTML(a.title||'Untitled')}</h3>
        <p class="authors">${escapeHTML((a.authors||[]).join(', '))}</p>
        <p class="abstract">${escapeHTML(a.abstract||'')}</p>
        <div class="tags">${(a.keywords||[]).map(k=>`<span>${escapeHTML(k)}</span>`).join('')}</div>
        <div class="article-links">${a.doi_url?`<a href="${safeURL(a.doi_url)}" target="_blank" rel="noopener">DOI / Record ↗</a>`:''}${a.pdf_url?`<a class="button small primary" href="${safeURL(a.pdf_url)}" target="_blank" rel="noopener">View PDF ↓</a>`:''}</div>
      </article>`).join('');
  }catch(e){container.innerHTML='<p class="muted">Article list is temporarily unavailable.</p>';console.error(e);}
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function safeURL(s){try{const u=new URL(s,location.href);return ['https:'].includes(u.protocol)?u.href:'#';}catch{return '#';}}
document.getElementById('year').textContent=new Date().getFullYear();
loadArticles();