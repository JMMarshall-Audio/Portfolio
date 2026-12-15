/* ============================================================
   motion.js — small helper for the 2026-12-15 additive motion layer.
   Plain vanilla JavaScript, no dependencies, no network.
   - Marks the desktop nav link for the section currently in view.
   CSS handles every visual effect; this file only adds state.
   ============================================================ */
(function () {
    "use strict";

    var navLinks = Array.prototype.slice.call(
        document.querySelectorAll(".site-nav-desktop a[href^='#']")
    );
    if (!navLinks.length) return;

    var pairs = navLinks.map(function (link) {
        var id = link.getAttribute("href").slice(1);
        return { link: link, section: document.getElementById(id) };
    }).filter(function (pair) {
        return pair.section;
    });
    if (!pairs.length) return;

    var ticking = false;

    function updateCurrent() {
        ticking = false;
        var navOffset = 140; /* sits just below the fixed nav bar */
        var current = pairs[0];

        for (var i = 0; i < pairs.length; i++) {
            if (pairs[i].section.getBoundingClientRect().top <= navOffset) {
                current = pairs[i];
            }
        }

        /* At the very bottom, keep the last section active even if it is short. */
        var atBottom = (window.innerHeight + window.pageYOffset) >=
            (document.documentElement.scrollHeight - 2);
        if (atBottom) current = pairs[pairs.length - 1];

        pairs.forEach(function (pair) {
            var on = pair === current;
            pair.link.classList.toggle("is-current", on);
            if (on) {
                pair.link.setAttribute("aria-current", "location");
            } else {
                pair.link.removeAttribute("aria-current");
            }
        });
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateCurrent);
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("load", updateCurrent);
    updateCurrent();
})();
