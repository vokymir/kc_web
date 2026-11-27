import Collapse from "bootstrap/js/dist/collapse"; // navbar + accordion + cookie settings only
import "./consent.js";
import "./lightbox.js";

// close the mobile menu after tapping a link
const nav = document.getElementById("nav");
nav?.addEventListener("click", (e) => {
  if (e.target.closest("a")) Collapse.getInstance(nav)?.hide();
});
