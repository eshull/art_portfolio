const pad = n => String(n).padStart(2, "0");

function renderList() {
  const el = document.getElementById("work-list");
  if (!el) return;
  el.innerHTML = WORKS.map((w, i) => `
    <div class="col-6 col-md-4 col-lg-3">
      <a class="work" href="work.html?id=${w.id}">
        <div class="frame"><img src="${w.image}" alt="${w.title}" loading="lazy"></div>
        <div class="meta">
          <div><h3>${w.title}</h3><div class="sub">${w.medium}</div></div>
          <span class="num">${pad(i + 1)}</span>
        </div>
      </a>
    </div>`).join("");
  document.getElementById("work-count").textContent = `${WORKS.length} pieces`;
  const featured = WORKS[0];
  const hero = document.getElementById("hero-art");
  hero.innerHTML = `<a href="work.html?id=${featured.id}"><img src="${featured.image}" alt="${featured.title}">
    <figcaption>${featured.title}, ${featured.year} — ${featured.medium}</figcaption></a>`;
}

function renderDetail() {
  const el = document.getElementById("detail");
  if (!el) return;
  const i = Math.max(0, WORKS.findIndex(w => w.id === new URLSearchParams(location.search).get("id")));
  const w = WORKS[i], prev = WORKS[(i - 1 + WORKS.length) % WORKS.length], next = WORKS[(i + 1) % WORKS.length];
  document.title = `${w.title} — Eric Shull`;
  el.innerHTML = `
    <div class="row g-5 align-items-start">
      <div class="col-lg-7"><div class="art fade-in"><img src="${w.image}" alt="${w.title}"></div></div>
      <div class="col-lg-5 fade-in" style="animation-delay:.15s">
        <div class="eyebrow">No. ${pad(i + 1)} &middot; ${w.year}</div>
        <h1>${w.title}</h1>
        <p class="serif fs-4 fst-italic mb-0">${w.blurb}</p>
        <dl><dt>Medium</dt><dd>${w.medium}</dd><dt>Size</dt><dd>${w.size}</dd><dt>Year</dt><dd>${w.year}</dd></dl>
        <div class="body">${w.text.map(p => `<p>${p}</p>`).join("")}</div>
        <a href="mailto:hello@eric.shull.art?subject=Inquiry: ${encodeURIComponent(w.title)}" class="btn btn-ink mt-3">Inquire</a>
      </div>
    </div>
    <div class="pager">
      <a href="work.html?id=${prev.id}"><small>&larr; Previous</small>${prev.title}</a>
      <a href="work.html?id=${next.id}" class="text-end"><small>Next &rarr;</small>${next.title}</a>
    </div>`;
}
renderList();
renderDetail();
