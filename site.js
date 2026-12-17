// ---------- Placeholders for images not added yet ----------
function isBroken(img) { return img.complete && img.naturalWidth === 0; }

document.querySelectorAll("img[data-placeholder]").forEach(function (img) {
  function swap() {
    var box = document.createElement("div");
    box.className = "placeholder";
    box.textContent = img.getAttribute("data-placeholder");
    img.replaceWith(box);
  }
  if (isBroken(img)) swap(); else img.addEventListener("error", swap);
});
document.querySelectorAll("img[data-hide-if-missing]").forEach(function (img) {
  if (isBroken(img)) img.style.display = "none";
  else img.addEventListener("error", function () { img.style.display = "none"; });
});

// ---------- Opening title card: once per visit ----------
var intro = document.getElementById("intro");
if (intro) {
  var seen = false;
  try { seen = sessionStorage.getItem("introSeen") === "1"; sessionStorage.setItem("introSeen", "1"); } catch (e) {}
  if (seen) intro.remove();
  else setTimeout(function () { intro.remove(); }, 2500);
}

// ---------- Scroll reveals ----------
var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

// ---------- Project preview that follows the cursor ----------
var preview = document.getElementById("preview");
if (preview && window.matchMedia("(hover: hover)").matches) {
  var pimg = preview.querySelector("img"), x = 0, y = 0, cx = 0, cy = 0;
  document.querySelectorAll("[data-preview]").forEach(function (a) {
    a.addEventListener("mouseenter", function () { pimg.src = a.getAttribute("data-preview"); preview.classList.add("on"); });
    a.addEventListener("mouseleave", function () { preview.classList.remove("on"); });
  });
  document.addEventListener("mousemove", function (e) { x = e.clientX; y = e.clientY; });
  (function loop() {
    cx += (x - cx) * 0.15; cy += (y - cy) * 0.15;
    preview.style.left = cx + 140 + "px"; preview.style.top = cy + "px";
    requestAnimationFrame(loop);
  })();
}

var yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();
