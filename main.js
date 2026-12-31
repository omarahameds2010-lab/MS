import "./style.css";
import "./mostafa.css";
import Experience from "./Experience/Experience.js";
import Facts from "./Facts.js";
import { shuffleArray, factTittles, docTitles } from "./Facts.js";
import { publicPath } from "./Experience/Utils/publicPath.js";

const experience = new Experience(document.querySelector(".experience-canvas"));

// Resolve gallery image paths against the configured base (works under /MS/).
document.querySelectorAll("img[data-mp-src]").forEach((img) => {
    const rel = img.getAttribute("data-mp-src");
    if (rel) img.src = publicPath(rel);
});

// Expose the ASScroll instance so overlays/lightbox can lock page scrolling
window.__mpGetAScroll = () => {
    try {
        return (experience.controls && experience.controls.asscroll) || null;
    } catch (e) {
        return null;
    }
};

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Preloader random facts ---------- */
    const factPlaceholder = document.getElementById("fact");
    const facttitle = document.getElementById("fact-title");
    if (factPlaceholder && facttitle) {
        shuffleArray(factTittles);
        facttitle.innerText = factTittles[Math.floor(Math.random() * factTittles.length)];
        let factNumber = Math.floor(Math.random() * Facts.length);
        shuffleArray(Facts);
        factPlaceholder.textContent = Facts[factNumber];
    }

    let docTitle = document.title;
    window.addEventListener("blur", () => {
        const docTitleNumber = Math.floor(Math.random() * docTitles.length);
        document.title = docTitles[docTitleNumber];
    });
    window.addEventListener("focus", () => {
        document.title = docTitle;
    });

    /* ---------- Smooth scroll to the gallery hub ---------- */
    function scrollToElement(el) {
        if (!el) return;
        const asscroll = window.__mpGetAScroll();
        if (asscroll && typeof asscroll.scrollTo === "function") {
            try { asscroll.scrollTo(el, { ease: 0.8 }); return; } catch (e) { /* fall through */ }
        }
        try { el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) { el.scrollIntoView(); }
    }

    document.addEventListener("click", (e) => {
        const jump = e.target.closest(".mp-jump-gallery");
        if (jump) {
            e.preventDefault();
            scrollToElement(document.getElementById("mp-gallery"));
        }
    });

    /* ---------- Certificate gallery: filters + lightbox ---------- */
    const grid = document.getElementById("mpGalleryGrid");
    if (grid) {
        const cards = Array.from(grid.querySelectorAll(".mp-cert"));
        const filterBar = document.getElementById("mpFilters");

        if (filterBar) {
            filterBar.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-filter]");
                if (!btn) return;
                filterBar.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
                const filter = btn.dataset.filter;
                cards.forEach((card) => {
                    const show = filter === "all" || card.dataset.cat === filter;
                    card.classList.toggle("mp-hide", !show);
                });
            });
        }

        // Build lightbox once, appended to <body> so position:fixed escapes the ASScroll transform
        const lb = document.createElement("div");
        lb.className = "mp-lightbox";
        lb.setAttribute("role", "dialog");
        lb.setAttribute("aria-modal", "true");
        lb.innerHTML = `
            <button class="mp-lb-close" aria-label="Close">&times;</button>
            <button class="mp-lb-nav mp-lb-prev" aria-label="Previous">&#10094;</button>
            <figure class="mp-lb-figure">
                <img class="mp-lb-img" src="" alt="">
                <figcaption class="mp-lb-caption"></figcaption>
            </figure>
            <button class="mp-lb-nav mp-lb-next" aria-label="Next">&#10095;</button>
        `;
        document.body.appendChild(lb);

        const lbImg = lb.querySelector(".mp-lb-img");
        const lbCaption = lb.querySelector(".mp-lb-caption");
        const btnClose = lb.querySelector(".mp-lb-close");
        const btnPrev = lb.querySelector(".mp-lb-prev");
        const btnNext = lb.querySelector(".mp-lb-next");
        let currentList = cards;
        let currentIndex = 0;

        function visibleCards() {
            return cards.filter((c) => !c.classList.contains("mp-hide"));
        }

        function lockBackground(lock) {
            const asscroll = window.__mpGetAScroll();
            if (asscroll) {
                try { lock ? asscroll.disable() : asscroll.enable(); } catch (err) { /* noop */ }
            }
            document.documentElement.classList.toggle("mp-lb-open", lock);
        }

        function render() {
            const card = currentList[currentIndex];
            if (!card) return;
            const img = card.querySelector("img");
            const cap = card.querySelector("figcaption");
            lbImg.src = img ? img.src : "";
            lbImg.alt = img ? img.alt : "";
            lbCaption.textContent = cap ? cap.textContent : "";
        }

        function open(card) {
            currentList = visibleCards();
            currentIndex = Math.max(0, currentList.indexOf(card));
            render();
            lb.classList.add("is-open");
            lockBackground(true);
        }

        function close() {
            lb.classList.remove("is-open");
            lockBackground(false);
        }

        function step(dir) {
            if (!currentList.length) return;
            currentIndex = (currentIndex + dir + currentList.length) % currentList.length;
            render();
        }

        grid.addEventListener("click", (e) => {
            const card = e.target.closest(".mp-cert");
            if (card && !card.classList.contains("mp-hide")) open(card);
        });
        btnClose.addEventListener("click", close);
        btnPrev.addEventListener("click", (e) => { e.stopPropagation(); step(-1); });
        btnNext.addEventListener("click", (e) => { e.stopPropagation(); step(1); });
        lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
        // Stop wheel/touch scrolling from reaching ASScroll behind the lightbox
        ["wheel", "touchmove"].forEach((evt) =>
            lb.addEventListener(evt, (e) => e.stopPropagation(), { passive: true })
        );
        document.addEventListener("keydown", (e) => {
            if (!lb.classList.contains("is-open")) return;
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
        });
    }
});
