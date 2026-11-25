// Static search (Pagefind). The index is built by `pagefind --site public` after `hugo build`.
addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("search");
  if (!el) return;
  if (window.PagefindUI) new window.PagefindUI({ element: "#search", showImages: false, showSubResults: true, resetStyles: false });
  else el.textContent = el.dataset.fallback;
});
