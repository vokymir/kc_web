// Cookie consent + Google Analytics. GA is loaded ONLY after explicit consent.
(() => {
  const box = document.getElementById("consent");
  if (!box) return;
  const gaId = box.dataset.ga, KEY = "kc_consent";
  const read = () => (document.cookie.match(new RegExp("(?:^|; )" + KEY + "=([^;]*)")) || [])[1];
  const write = (v) => {
    document.cookie = `${KEY}=${v}; max-age=31536000; path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  };
  const loadGA = () => {
    if (window.gtag) { window["ga-disable-" + gaId] = false; return; }
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", gaId);
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
    document.head.append(s);
  };
  const purgeGA = () => {
    window["ga-disable-" + gaId] = true;
    const parts = location.hostname.split(".");
    const domains = ["", location.hostname, "." + parts.slice(-2).join(".")];
    document.cookie.split("; ").map((c) => c.split("=")[0])
      .filter((n) => n === "_ga" || n.startsWith("_ga_"))
      .forEach((n) => domains.forEach((d) => {
        document.cookie = `${n}=; max-age=0; path=/${d ? "; domain=" + d : ""}`;
      }));
  };
  const apply = (v) => (v === "granted" ? loadGA() : purgeGA());

  const saved = read();
  if (saved === "granted" || saved === "denied") apply(saved); else box.hidden = false;

  document.addEventListener("click", (e) => {
    const choice = e.target.closest("[data-consent]");
    if (choice) {
      const v = choice.dataset.consent;
      write(v); apply(v); box.hidden = true;
    } else if (e.target.closest("[data-consent-open]")) {
      box.hidden = false;
    }
  });
})();
