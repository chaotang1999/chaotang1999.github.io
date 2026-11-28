(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    github: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>`,
    link: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      onDone();
    }
  }

  /* 1. Render Masthead Hero */
  function renderProfile() {
    const p = data.profile;
    document.getElementById("heroKicker").textContent = p.university;
    document.getElementById("profileName").textContent = p.name;
    document.getElementById("profileNativeName").textContent = p.nativeName;
    document.getElementById("profileRole").textContent = p.role;
    document.getElementById("profileDepartment").textContent = p.affiliation;
    document.getElementById("profileLocation").textContent = p.location;

    const avatarImg = document.getElementById("profileAvatar");
    const avatarWrap = document.getElementById("avatarWrap");
    avatarImg.src = p.avatar;
    avatarImg.onerror = function () {
      avatarWrap.classList.add("fallback");
    };

    // Advisors
    const advisorsEl = document.getElementById("advisorsContainer");
    const advisorHtml = p.advisors
      .map(
        (a) =>
          `<a class="advisor-link" href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(a.name)} (${escapeHtml(a.nativeName)})</a>`
      )
      .join(" &amp; ");
    advisorsEl.innerHTML = `Supervised by ${advisorHtml}`;

    // Contact & Academic Links
    const linksEl = document.getElementById("profileLinks");
    const parts = [];
    if (p.links.email) {
      parts.push(
        `<a class="contact-pill" href="mailto:${escapeHtml(p.links.email)}">${ICONS.mail}<span>${escapeHtml(p.links.email)}</span></a>`
      );
      parts.push(
        `<button type="button" class="copy-email-btn" id="copyEmailBtn" data-email="${escapeHtml(p.links.email)}">Copy Email</button>`
      );
    }
    if (p.links.github) {
      parts.push(
        `<a class="contact-pill" href="${escapeHtml(p.links.github)}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>GitHub</span></a>`
      );
    }
    if (p.links.googleScholar) {
      parts.push(
        `<a class="contact-pill" href="${escapeHtml(p.links.googleScholar)}" target="_blank" rel="noopener noreferrer">${ICONS.scholar}<span>Google Scholar</span></a>`
      );
    }
    if (p.links.orcid) {
      parts.push(
        `<a class="contact-pill" href="${escapeHtml(p.links.orcid)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>ORCID</span></a>`
      );
    }
    if (p.links.researchGate) {
      parts.push(
        `<a class="contact-pill" href="${escapeHtml(p.links.researchGate)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>ResearchGate</span></a>`
      );
    }
    if (p.links.cv) {
      parts.push(
        `<a class="contact-pill" href="${escapeHtml(p.links.cv)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>CV (PDF)</span></a>`
      );
    }
    linksEl.innerHTML = parts.join("");

    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(copyBtn.dataset.email, () => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy Email";
          }, 1600);
        });
      });
    }

    // Bio
    document.getElementById("bioContainer").innerHTML = p.bio
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join("");

    // Metrics Bar
    document.getElementById("profileStats").innerHTML = p.stats
      .map(
        (s) =>
          `<div class="metric-cell"><span class="metric-val">${escapeHtml(s.value)}</span><span class="metric-lbl">${escapeHtml(s.label)}</span></div>`
      )
      .join("");

    // Key Appointments Strip
    const chips = data.serviceAndFellowships.map(
      (item) => `<span class="highlight-chip">★ ${escapeHtml(item.title)} (${escapeHtml(item.period)})</span>`
    );
    chips.push(
      `<span class="highlight-chip">★ Reviewer: JRMGE · Fuel · JFR · ECM:X</span>`
    );
    document.getElementById("fellowshipStrip").innerHTML = chips.join("");
  }

  /* 2. Render Research Interests with Custom Scientific Illustrations */
  function renderResearch() {
    document.getElementById("researchGrid").innerHTML = data.researchInterests
      .map(
        (item) => `
      <article class="research-card">
        <div class="research-figure">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <span class="research-num">${escapeHtml(item.num)}</span>
        </div>
        <div class="research-body">
          <h3 class="research-title">${escapeHtml(item.title)}</h3>
          <span class="research-subtitle">${escapeHtml(item.subtitle)}</span>
          <p class="research-desc">${escapeHtml(item.description)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  /* 3. Render News */
  function renderNews() {
    document.getElementById("newsList").innerHTML = data.news
      .map(
        (item) => `
      <li class="news-item">
        <span class="news-date">${escapeHtml(item.date)}</span>
        <span class="news-tag" data-tag="${escapeHtml(item.tag)}">${escapeHtml(item.tag)}</span>
        <span class="news-text">${item.text}</span>
      </li>`
      )
      .join("");
  }

  /* 4. Render Publications with Filtering, Search, and BibTeX */
  let currentFilter = "all";
  let currentQuery = "";

  function formatAuthors(authors) {
    return authors
      .map((name) =>
        name.toLowerCase() === "chao tang"
          ? `<strong>${escapeHtml(name)}</strong>`
          : escapeHtml(name)
      )
      .join(", ");
  }

  function renderPublications() {
    const listEl = document.getElementById("pubList");
    const counterEl = document.getElementById("pubCounter");
    const q = currentQuery.trim().toLowerCase();

    const filtered = data.publications.filter((pub) => {
      const matchesFilter =
        currentFilter === "all" ||
        pub.role === currentFilter ||
        (pub.topics && pub.topics.includes(currentFilter));

      if (!matchesFilter) return false;
      if (!q) return true;

      const haystack = [
        pub.title,
        pub.nativeTitle || "",
        pub.venue,
        String(pub.year),
        pub.authors.join(" "),
        pub.summary || ""
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });

    counterEl.textContent = `Showing ${filtered.length} of ${data.publications.length}`;

    if (filtered.length === 0) {
      listEl.innerHTML = `<li class="empty-state">No publications match the current filter.</li>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((pub) => {
        const badgesHtml = pub.badges
          .map((b) => `<span class="badge badge-${escapeHtml(b.type)}">${escapeHtml(b.text)}</span>`)
          .join("");

        const doiHref = pub.doi
          ? `https://doi.org/${encodeURIComponent(pub.doi).replace(/%2F/g, "/")}`
          : `https://scholar.google.com/scholar?q=${encodeURIComponent(pub.nativeTitle || pub.title)}`;

        const linkLabel = pub.doi ? `DOI: ${pub.doi}` : "Google Scholar";

        return `
        <li class="pub-item" data-pub-id="${escapeHtml(pub.id)}">
          <div class="pub-year-col">${escapeHtml(pub.year)}</div>
          <div class="pub-main">
            <div class="pub-badges">${badgesHtml}</div>
            <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
            ${pub.nativeTitle ? `<p class="pub-native-title">${escapeHtml(pub.nativeTitle)}</p>` : ""}
            <p class="pub-authors">${formatAuthors(pub.authors)}</p>
            <p class="pub-venue"><em>${escapeHtml(pub.venue)}</em> &middot; ${escapeHtml(pub.details)}</p>
            ${pub.summary ? `<p class="pub-summary">${escapeHtml(pub.summary)}</p>` : ""}
            <div class="pub-actions">
              <a class="pub-btn" href="${escapeHtml(doiHref)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.link}<span>${escapeHtml(linkLabel)}</span>
              </a>
              <button type="button" class="pub-btn bibtex-toggle" data-target="bib-${escapeHtml(pub.id)}">
                BibTeX
              </button>
            </div>
            <div class="bibtex-drawer" id="bib-${escapeHtml(pub.id)}">
              <div class="bibtex-head">
                <span>BibTeX Citation</span>
                <button type="button" class="pub-btn bibtex-copy" data-bib-id="${escapeHtml(pub.id)}">Copy</button>
              </div>
              <pre class="bibtex-pre">${escapeHtml(pub.bibtex)}</pre>
            </div>
          </div>
        </li>`;
      })
      .join("");
  }

  function setupPublicationEvents() {
    const filters = document.getElementById("pubFilters");
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      filters.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderPublications();
    });

    document.getElementById("pubSearch").addEventListener("input", (e) => {
      currentQuery = e.target.value;
      renderPublications();
    });

    document.getElementById("pubList").addEventListener("click", (e) => {
      const toggleBtn = e.target.closest(".bibtex-toggle");
      if (toggleBtn) {
        const drawer = document.getElementById(toggleBtn.dataset.target);
        if (drawer) drawer.classList.toggle("open");
        return;
      }

      const copyBtn = e.target.closest(".bibtex-copy");
      if (copyBtn) {
        const pub = data.publications.find((p) => p.id === copyBtn.dataset.bibId);
        if (!pub) return;
        copyText(pub.bibtex, () => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1600);
        });
      }
    });
  }

  /* 5. Render Patent, Peer Review, Service, Awards & Education */
  function renderServiceHonorsEducation() {
    document.getElementById("patentList").innerHTML = data.patents
      .map(
        (pt) => `
      <div class="patent-row">
        <div>
          <h4 class="patent-title">${escapeHtml(pt.title)}</h4>
          <p class="patent-native">${escapeHtml(pt.nativeTitle)}</p>
        </div>
        <span class="badge badge-q2">${escapeHtml(pt.status)}</span>
      </div>`
      )
      .join("");

    document.getElementById("reviewerList").innerHTML = data.reviewerJournals
      .map(
        (j) => `
      <div class="reviewer-item">
        <span class="reviewer-journal">${escapeHtml(j.name)}</span>
        <span class="reviewer-note">${escapeHtml(j.note)}</span>
      </div>`
      )
      .join("");

    document.getElementById("serviceList").innerHTML = data.serviceAndFellowships
      .map(
        (item) => `
      <li class="clean-list-item">
        <span class="item-year">${escapeHtml(item.period)}</span>
        <h4 class="item-title">${escapeHtml(item.title)}</h4>
        <p class="item-detail">${escapeHtml(item.nativeTitle)} &middot; ${escapeHtml(item.org)}</p>
      </li>`
      )
      .join("");

    document.getElementById("awardsList").innerHTML = data.awards
      .map(
        (item) => `
      <li class="clean-list-item">
        <span class="item-year">${escapeHtml(item.year)}</span>
        <h4 class="item-title">${escapeHtml(item.title)}</h4>
        <p class="item-detail">${escapeHtml(item.detail)}</p>
      </li>`
      )
      .join("");

    document.getElementById("educationList").innerHTML = data.education
      .map(
        (ed) => `
      <article class="edu-row">
        <div class="edu-period">${escapeHtml(ed.period)}</div>
        <div>
          <h3 class="edu-degree">${escapeHtml(ed.degree)}</h3>
          <p class="edu-school">${escapeHtml(ed.school)}</p>
          <p class="edu-dept">${escapeHtml(ed.department)}</p>
          <p class="edu-detail">${escapeHtml(ed.detail)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  /* 6. Theme, Print, Scroll-Spy & Reveal */
  function setupUiControls() {
    document.getElementById("themeToggle").addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });

    document.getElementById("printBtn").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("footerYear").textContent = String(new Date().getFullYear());

    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06 }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".site-nav .nav-link");
    if ("IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-25% 0px -65% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  renderProfile();
  renderResearch();
  renderNews();
  renderPublications();
  setupPublicationEvents();
  renderServiceHonorsEducation();
  setupUiControls();
})();
