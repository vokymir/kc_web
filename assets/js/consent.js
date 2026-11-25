// Consent for third-party embeds (iframes). Statistics (GoatCounter) are cookie-less and need none.
// Before opt-in only the kc_consent cookie exists and no third-party request is made.
const box = document.getElementById("consent");
if (box) {
  const DAYS = Number(box.dataset.days) || 365, KEY = "kc_consent", V = 2;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const read = () => {
    try {
      const m = document.cookie.match(/(?:^|; )kc_consent=([^;]*)/);
      const o = m && JSON.parse(decodeURIComponent(m[1]));
      return o && o.v === V ? o : null;
    } catch { return null; }
  };
  const write = (c) => {
    const val = encodeURIComponent(JSON.stringify({ v: V, embeds: !!c.embeds, d: c.d ? 1 : 0, t: new Date().toISOString().slice(0, 10) }));
    document.cookie = `${KEY}=${val}; max-age=${DAYS * 86400}; path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  };

  // Embeds may have a "narrow" variant (< 768px), e.g. calendar: month on desktop, agenda on phones.
  const narrow = matchMedia("(max-width: 767.98px)");
  const pick = (w, k) => (narrow.matches && w.dataset[k + "Narrow"]) || w.dataset[k];
  const paint = (w) => {
    const wrap = $(".ratio", w);
    if (!wrap) return;
    const [x, y] = pick(w, "ratio").split("/").map(Number);
    wrap.style.setProperty("--bs-aspect-ratio", (y / x) * 100 + "%");
    const f = $("iframe", wrap), src = pick(w, "src");
    if (f.getAttribute("src") !== src) { wrap.classList.remove("embed-loaded"); f.src = src; }
  };
  const setEmbeds = (on) => $$("[data-embed]").forEach((w) => {
    const gate = $("[data-embed-gate]", w), live = $(".ratio", w);
    if (on && !live) {
      const wrap = document.createElement("div");
      wrap.className = "ratio embed-live";
      wrap.dataset.loading = w.dataset.loading || "";
      const f = document.createElement("iframe");
      Object.assign(f, { title: w.dataset.title, loading: "lazy", allowFullscreen: true, referrerPolicy: "no-referrer-when-downgrade" });
      f.style.border = "0";
      f.addEventListener("load", () => wrap.classList.add("embed-loaded"));
      wrap.append(f); w.append(wrap); paint(w); gate.classList.add("d-none");
    } else if (!on && live) {
      live.remove(); gate.classList.remove("d-none");
    }
  });
  narrow.addEventListener("change", () => $$("[data-embed]").forEach(paint));

  let state = read() || { embeds: false, d: 0 };
  $$("[data-consent-embeds]").forEach((b) => b.classList.remove("d-none")); // buttons need JS
  setEmbeds(state.embeds);
  if (!state.d) box.classList.remove("d-none");

  const commit = (embeds) => { state = { embeds, d: 1 }; write(state); setEmbeds(embeds); box.classList.add("d-none"); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-consent],[data-consent-embeds],[data-consent-open]");
    if (!t) return;
    if (t.matches("[data-consent-open]")) { box.classList.remove("d-none"); box.focus(); }
    else if (t.matches("[data-consent-embeds]")) commit(true);
    else commit(t.dataset.consent === "all");
  });
}
