/* =========================================================
   Beier Chen — personal site
   Small interactions only: active nav, scroll reveal, copy email
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 1. Highlight the current section in the nav ---------- */

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav nav a")
  );

  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      // Only treat a section as "current" when it crosses the middle band
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- 2. Fade sections in as they enter the viewport ---------- */

  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- 3. Copy the email address to the clipboard ---------- */

  var copyBtn = document.getElementById("copy-email");

  if (copyBtn) {
    var originalLabel = copyBtn.textContent;
    var resetTimer = null;

    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email");

      function feedback(text) {
        copyBtn.textContent = text;
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          copyBtn.textContent = originalLabel;
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            feedback("Copied");
          },
          function () {
            feedback("Press Ctrl+C to copy");
          }
        );
      } else {
        feedback("Press Ctrl+C to copy");
      }
    });
  }

  /* ---------- 4. Keep the footer year current ---------- */

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();