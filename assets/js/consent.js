// Consent manager. Before opt-in: only the kc_consent cookie, no third-party requests.
// Categories: analytics (Google Analytics), embeds (iframes of third parties).
import Collapse from "bootstrap/js/dist/collapse";

const box = document.getElementById("consent");
if (box) {
  const GA = box.dataset.ga || "", DAYS = Number(box.dataset.days) || 365, KEY = "kc_consent", V = 1;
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
    const val = encodeURIComponent(JSON.stringify({ v: V, analytics: !!c.analytics, embeds: !!c.embeds, d: c.d ? 1 : 0, t: new Date().toISOString().slice(0, 10) }));
    document.cookie = `${KEY}=${val}; max-age=${DAYS * 86400}; path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  };

  const loadGA = () => {
    if (!GA) return;
    window["ga-disable-" + GA] = false;
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA);
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA);
    document.head.append(s);
  };
  const purgeGA = () => {
    if (!GA) return;
    window["ga-disable-" + GA] = true;
    const p = location.hostname.split(".");
    const domains = ["", location.hostname, "." + p.slice(-2).join(".")];
    document.cookie.split("; ").map((c) => c.split("=")[0])
      .filter((n) => n === "_ga" || n.startsWith("_ga_"))
      .forEach((n) => domains.forEach((d) => {
        document.cookie = `${n}=; max-age=0; path=/${d ? "; domain=" + d : ""}`;
      }));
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

  const apply = (c) => {
    c.analytics ? loadGA() : purgeGA();
    setEmbeds(c.embeds);
    const a = $("#consent-analytics");
    if (a) a.checked = !!c.analytics;
    $("#consent-embeds").checked = !!c.embeds;
  };
  const show = (withSettings) => {
    box.classList.remove("d-none");
    if (withSettings) Collapse.getOrCreateInstance($("#consent-settings"), { toggle: false }).show();
  };

  let state = read() || { analytics: false, embeds: false, d: 0 };
  $$("[data-consent-embeds]").forEach((b) => b.classList.remove("d-none")); // buttons need JS
  apply(state);
  if (!state.d) show(false);

  const commit = (c) => { state = { ...c, d: 1 }; write(state); apply(state); box.classList.add("d-none"); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-consent],[data-consent-embeds],[data-consent-open]");
    if (!t) return;
    if (t.matches("[data-consent-open]")) return show(true);
    if (t.matches("[data-consent-embeds]")) { state = { ...state, embeds: true }; write(state); return apply(state); }
    const k = t.dataset.consent;
    if (k === "all") commit({ analytics: !!GA, embeds: true });
    else if (k === "none") commit({ analytics: false, embeds: false });
    else commit({ analytics: !!$("#consent-analytics")?.checked, embeds: $("#consent-embeds").checked });
  });
}
