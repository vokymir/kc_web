// Poster overlay on a native <dialog>: Esc, click outside and the X button close it,
// focus is trapped while open and returns to the thumbnail afterwards (all built into <dialog>).
const dlg = document.getElementById("lightbox");
if (dlg) {
  const img = dlg.querySelector("img");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-lightbox]");
    if (!a) return;
    e.preventDefault();
    img.src = a.href;
    img.alt = a.dataset.alt || "";
    dlg.showModal();
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // click-away
  dlg.addEventListener("close", () => img.removeAttribute("src"));
}
