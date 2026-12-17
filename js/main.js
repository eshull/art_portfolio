const pad = n => String(n).padStart(2, "0");

function allImages(w) {
  const extras = Array.isArray(w.images) ? w.images : [];
  const seen = new Set();
  const out = [];
  for (const src of [w.image, ...extras]) {
    if (!src || seen.has(src)) continue;
    seen.add(src);
    out.push(src);
  }
  return out;
}

function mainImage(w) {
  return allImages(w)[0] || "";
}

function thumbImage(src) {
  return src.replace("/large/", "/thumbs/");
}

function renderList() {
  const el = document.getElementById("work-list");
  if (!el) return;
  el.innerHTML = WORKS.map((w, i) => `
    <div class="col-6 col-md-4 col-lg-3">
      <a class="work" href="work.html?id=${w.id}">
        <div class="frame"><img src="${thumbImage(mainImage(w))}" alt="${w.title}" loading="lazy"></div>
        <div class="meta">
          <div><h3>${w.title}</h3><div class="sub">${w.medium}</div></div>
          <span class="num">${pad(i + 1)}</span>
        </div>
      </a>
    </div>`).join("");
  document.getElementById("work-count").textContent = `${WORKS.length} pieces`;
}

function renderDetail() {
  const el = document.getElementById("detail");
  if (!el) return;
  const i = Math.max(0, WORKS.findIndex(w => w.id === new URLSearchParams(location.search).get("id")));
  const w = WORKS[i], prev = WORKS[(i - 1 + WORKS.length) % WORKS.length], next = WORKS[(i + 1) % WORKS.length];
  const imgs = allImages(w);
  const gallery = imgs.length > 1 ? `
    <div class="gallery">
      ${imgs.map((src, n) => `
        <button type="button" class="thumb${n === 0 ? " is-active" : ""}" data-src="${src}" aria-label="View image ${n + 1} of ${imgs.length}" aria-pressed="${n === 0}">
          <img src="${thumbImage(src)}" alt="">
        </button>`).join("")}
    </div>` : "";
  document.title = `${w.title} — Eric Shull`;
  el.innerHTML = `
    <div class="row g-5 align-items-start">
      <div class="col-lg-7">
        <div class="art fade-in"><img id="detail-image" src="${mainImage(w)}" alt="${w.title}"></div>
        ${gallery}
      </div>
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
  const picture = document.getElementById("detail-image");
  el.querySelectorAll(".thumb").forEach(btn => {
    btn.addEventListener("click", () => {
      picture.src = btn.dataset.src;
      el.querySelectorAll(".thumb").forEach(other => {
        const on = other === btn;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", String(on));
      });
    });
  });
}
renderList();
renderDetail();
