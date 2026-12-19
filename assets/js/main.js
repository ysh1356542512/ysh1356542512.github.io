(function () {
  "use strict";

  let activeLeadFilter = "all";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(textarea);
      }
    });
  }

  function initEmailCopy() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const email = btn.getAttribute("data-email") || "ssh0321y@gmail.com";
      copyToClipboard(email).then(function () {
        btn.classList.add("copied");
        btn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i>';
        btn.setAttribute("title", "Copied!");
        setTimeout(function () {
          btn.classList.remove("copied");
          btn.innerHTML = '<i class="far fa-copy" aria-hidden="true"></i>';
          btn.setAttribute("title", "Copy email");
        }, 1500);
      });
    });
  }

  function getPrimaryUrl(links) {
    if (!links) return null;
    return links.Paper || links.arXiv || links.PDF || links.DBLP || links.Scholar || null;
  }

  function renderBracketLinks(pub) {
    const parts = [];
    const links = pub.links || {};
    Object.keys(links).forEach(function (label) {
      const url = links[label];
      if (url) {
        parts.push(
          '<a class="bracket-link" href="' + escapeHtml(url) + '" target="_blank" rel="noopener">[' + escapeHtml(label) + "]</a>"
        );
      }
    });
    if (pub.bibtex) {
      parts.push(
        '<button type="button" class="bracket-link bibtex-toggle" data-target="bib-' +
          escapeHtml(pub.id) +
          '" aria-expanded="false">[BibTeX]</button>'
      );
    }
    return parts.join("");
  }

  function renderLeadItem(pub) {
    const primaryUrl = getPrimaryUrl(pub.links);
    const titleHtml = primaryUrl
      ? '<a href="' + escapeHtml(primaryUrl) + '" target="_blank" rel="noopener">' + escapeHtml(pub.title) + "</a>"
      : escapeHtml(pub.title);

    const roleClass = pub.role === "first" ? "role-first" : "role-cofirst";
    const awardHtml = pub.award
      ? ' <span class="meta-sep">&middot;</span> <span class="award-badge-inline"><i class="fas fa-trophy award-trophy" aria-hidden="true"></i>' + escapeHtml(pub.award) + "</span>"
      : "";
    const highlightHtml = pub.highlight
      ? ' <span class="meta-sep">&middot;</span> <span class="highlight-inline">' + escapeHtml(pub.highlight) + "</span>"
      : "";
    const statusHtml = pub.status
      ? '<span class="pub-status-inline">' + escapeHtml(pub.status) + "</span>"
      : "";

    const linksStr = renderBracketLinks(pub);
    const linksHtml = '<div class="pub-links">' + linksStr + "</div>";

    const bibtexHtml = pub.bibtex
      ? '<div class="bibtex-box" id="bib-' + escapeHtml(pub.id) + '">' +
          '<div class="bibtex-toolbar">' +
            "<span>BibTeX</span>" +
            '<button type="button" class="bibtex-copy" data-bib-id="' + escapeHtml(pub.id) + '">copy</button>' +
          "</div>" +
          "<pre>" + escapeHtml(pub.bibtex) + "</pre>" +
        "</div>"
      : "";

    const zoomClass = pub.zoomable ? " zoomable" : "";
    const zoomAttrs = pub.zoomable
      ? ' data-zoom-src="' + escapeHtml(pub.figure) + '" data-zoom-title="' + escapeHtml(pub.title) + '" title="Click to enlarge figure"'
      : "";

    return (
      '<li class="pub-item">' +
        '<div class="pub-row">' +
          '<div class="pub-thumb-wrap' + zoomClass + '"' + zoomAttrs + ">" +
            '<img class="pub-thumb" src="' + escapeHtml(pub.figure) + '" alt="' + escapeHtml(pub.title) + ' overview figure" loading="lazy">' +
          "</div>" +
          '<div class="pub-details">' +
            '<div class="pub-top">' +
              '<div class="pub-title">' + titleHtml + "</div>" +
              '<div class="pub-meta">' +
                '<span class="role-tag ' + roleClass + '">' + escapeHtml(pub.roleLabel) + "</span>" +
                awardHtml +
                highlightHtml +
                statusHtml +
              "</div>" +
            "</div>" +
            '<div class="pub-bottom-row">' +
              linksHtml +
              '<span class="pub-venue-corner">' + escapeHtml(pub.venue) + "</span>" +
            "</div>" +
          "</div>" +
        "</div>" +
        bibtexHtml +
      "</li>"
    );
  }

  function renderCoauthorItem(pub) {
    const primaryUrl = getPrimaryUrl(pub.links);
    const titleHtml = primaryUrl
      ? '<a href="' + escapeHtml(primaryUrl) + '" target="_blank" rel="noopener">' + escapeHtml(pub.title) + "</a>"
      : escapeHtml(pub.title);

    const linksStr = renderBracketLinks(pub);
    const linksInline = linksStr
      ? '<span class="meta-sep">&middot;</span><span class="pub-links inline">' + linksStr + "</span>"
      : "";

    return (
      '<li class="pub-item compact">' +
        '<div class="pub-title">' + titleHtml + "</div>" +
        '<div class="pub-meta">' +
          '<span class="role-tag role-coauthor">' + escapeHtml(pub.roleLabel) + "</span>" +
          '<span class="meta-sep">&middot;</span>' +
          '<span class="venue-text">' + escapeHtml(pub.venue) + "</span>" +
          linksInline +
        "</div>" +
      "</li>"
    );
  }

  function renderLeadList() {
    const leadRoot = document.getElementById("lead-publications-list");
    const leadPapers = (window.PUBLICATIONS && window.PUBLICATIONS.lead) || [];
    if (!leadRoot) return;

    const filtered = leadPapers.filter(function (p) {
      if (activeLeadFilter === "first") return p.role === "first";
      if (activeLeadFilter === "cofirst") return p.role === "cofirst";
      return true;
    });

    leadRoot.innerHTML = filtered.map(renderLeadItem).join("");
  }

  function initLightbox() {
    const modal = document.getElementById("figure-lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    if (!modal || !imgEl || !captionEl) return;

    function openLightbox(src, title) {
      imgEl.src = src;
      imgEl.alt = title;
      captionEl.textContent = title;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      imgEl.src = "";
    }

    document.addEventListener("click", function (event) {
      const thumb = event.target.closest(".pub-thumb-wrap.zoomable");
      if (thumb) {
        openLightbox(thumb.getAttribute("data-zoom-src"), thumb.getAttribute("data-zoom-title") || "");
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  function initPublications() {
    const leadPapers = (window.PUBLICATIONS && window.PUBLICATIONS.lead) || [];
    const coauthorPapers = (window.PUBLICATIONS && window.PUBLICATIONS.coauthor) || [];

    const counts = {
      all: leadPapers.length,
      first: leadPapers.filter(function (p) { return p.role === "first"; }).length,
      cofirst: leadPapers.filter(function (p) { return p.role === "cofirst"; }).length
    };

    document.querySelectorAll(".filter-link[data-filter]").forEach(function (btn) {
      const key = btn.getAttribute("data-filter");
      const countEl = btn.querySelector(".f-count");
      if (countEl && typeof counts[key] === "number") {
        countEl.textContent = "(" + counts[key] + ")";
      }
      btn.addEventListener("click", function () {
        activeLeadFilter = key;
        document.querySelectorAll(".filter-link[data-filter]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderLeadList();
      });
    });

    renderLeadList();

    const coRoot = document.getElementById("coauthor-publications-list");
    const coCount = document.getElementById("coauthor-count");
    if (coCount) coCount.textContent = "(" + coauthorPapers.length + ")";
    if (coRoot) {
      coRoot.innerHTML = coauthorPapers.map(renderCoauthorItem).join("");
    }

    const leadRoot = document.getElementById("lead-publications-list");
    if (leadRoot) {
      leadRoot.addEventListener("click", function (event) {
        const toggleBtn = event.target.closest(".bibtex-toggle");
        if (toggleBtn) {
          const box = document.getElementById(toggleBtn.getAttribute("data-target"));
          if (box) {
            const isOpen = box.classList.toggle("open");
            toggleBtn.setAttribute("aria-expanded", String(isOpen));
          }
          return;
        }

        const copyBtn = event.target.closest(".bibtex-copy");
        if (copyBtn) {
          const bibId = copyBtn.getAttribute("data-bib-id");
          const pub = leadPapers.find(function (p) { return p.id === bibId; });
          if (pub && pub.bibtex) {
            copyToClipboard(pub.bibtex).then(function () {
              copyBtn.textContent = "copied!";
              setTimeout(function () {
                copyBtn.textContent = "copy";
              }, 1400);
            });
          }
        }
      });
    }
  }

  function initVisitorSync() {
    const pvEl = document.getElementById("busuanzi_value_site_pv");
    const uvEl = document.getElementById("busuanzi_value_site_uv");
    const mobileStats = document.getElementById("visitor-stats-mobile");
    if (!pvEl || !uvEl || !mobileStats || !("MutationObserver" in window)) return;

    function syncMobile() {
      const pv = pvEl.textContent.trim();
      const uv = uvEl.textContent.trim();
      if (pv) {
        mobileStats.style.display = "block";
        mobileStats.innerHTML =
          '<i class="far fa-eye" aria-hidden="true"></i>' +
          '<span class="stat-num">' + escapeHtml(pv) + "</span> visits" +
          (uv ? '<span class="stat-sep">&middot;</span><span class="stat-num">' + escapeHtml(uv) + "</span> visitors" : "");
      }
    }

    const observer = new MutationObserver(syncMobile);
    observer.observe(pvEl, { childList: true, characterData: true, subtree: true });
    observer.observe(uvEl, { childList: true, characterData: true, subtree: true });
    syncMobile();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initEmailCopy();
    initPublications();
    initLightbox();
    initVisitorSync();
  });
})();
