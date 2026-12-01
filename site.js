"use strict";
const gallery = document.querySelector(".gallery-tiles");
if (gallery) {
 const tiles = [...gallery.querySelectorAll("li[data-category]")];
 const controls = [...document.querySelectorAll("[data-filter]")];
 const status = document.getElementById("gallery-status");
 for (const control of controls) {
  control.addEventListener("click", () => {
   const category = control.dataset.filter;
   for (const p of controls) p.setAttribute("aria-pressed", String(p === control));
   for (const tile of tiles) tile.hidden = category !== "all" && tile.dataset.category !== category;
   const total = tiles.filter(tile => !tile.hidden).length;
   status.textContent = total + (total === 1 ? " artwork" : " artworks");
  });
 }
 const modal = document.getElementById("art-view");
 const zoom = document.getElementById("art-zoom");
 let opener = null;
 for (const button of gallery.querySelectorAll("[data-zoom]")) {
  button.addEventListener("click", () => {
   const artwork = button.querySelector("img, svg").cloneNode(true);
   opener = button;
   zoom.replaceChildren(artwork);
   document.getElementById("art-caption").textContent = button.querySelector("strong").textContent;
   modal.showModal();
  });
 }
 modal.querySelector("[data-close]").addEventListener("click", () => modal.close());
 modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });
 modal.addEventListener("close", () => { zoom.replaceChildren(); opener?.focus(); });
}
