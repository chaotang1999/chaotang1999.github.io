(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    subsidence: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-5 4 4 9-9"/><path d="M3 21h18"/><path d="M17 7h4v4"/></svg>`,
    pinn: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.2 7.4l2.8 3.2M7.2 16.6l2.8-3.2M14.2 10.6l2.8-3.2M14.2 13.4l2.8 3.2"/></svg>`,
    remoteSensing: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18"/></svg>`,
    engineeringAi: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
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

  /* 1. Render Profile Sidebar */
  function renderProfile() {
    const p = data.profile;
    document.getElementById("profileName").textContent = p.name;
    document.getElementById("profileNativeName").textContent = p.nativeName;
    document.getElementById("profileRole").textContent = p.role;
    document.getElementById("profileDepartment").textContent = p.affiliation;
    document.getElementById("profileUniversity").textContent = p.university;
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
    advisorsEl.innerHTML = `<span class="advisor-label">Supervisors</span><div class="advisor-links">${advisorHtml}</div>`;

    // Social / Academic Links
    const linksEl = document.getElementById("profileLinks");
    const linkDefs = [
      { key: "github", label: "GitHub", icon: ICONS.github, href: p.links.github },
      {
        key: "email",
        label: "Email",
        icon: ICONS.mail,
        href: p.links.email ? `mailto:${p.links.email}` : ""
      },
      { key: "googleScholar", label: "Google Scholar", icon: ICONS.scholar, href: p.links.googleScholar },
      { key: "orcid", label: "ORCID", icon: ICONS.link, href: p.links.orcid },
      { key: "researchGate", label: "ResearchGate", icon: ICONS.link, href: p.links.researchGate },
      { key: "cv", label: "CV (PDF)", icon: ICONS.link, href: p.links.cv }
    ];

    linksEl.innerHTML = linkDefs
      .filter((item) => item.href)
      .map(
        (item) =>
          `<a class="social-pill" href="${escapeHtml(item.href)}" ${
            item.key === "email" ? "" : 'target="_blank" rel="noopener noreferrer"'
          }>${item.icon}<span>${escapeHtml(item.label)}</span></a>`
      )
      .join("");

    // Stats
    const statsEl = document.getElementById("profileStats");
    statsEl.innerHTML = p.stats
      .map(
        (s) =>
          `<div class="stat-item"><span class="stat-value">${escapeHtml(s.value)}</span><span class="stat-label">${escapeHtml(s.label)}</span></div>`
      )
      .join("");

    // Bio
    const bioEl = document.getElementById("bioContainer");
    bioEl.innerHTML = p.bio.map((para) => `<p>${escapeHtml(para)}</p>`).join("");

    // Highlight chips under Bio
    const stripEl = document.getElementById("fellowshipStrip");
    stripEl.innerHTML = data.serviceAndFellowships
      .map(
        (item) =>
          `<span class="highlight-chip">★ ${escapeHtml(item.title)} (${escapeHtml(item.period)})</span>`
      )
      .join("");
  }

  /* 2. Render Research Interests */
  function renderResearch() {
    const grid = document.getElementById("researchGrid");
    grid.innerHTML = data.researchInterests
      .map(
        (item) => `
      <article class="research-card">
        <div class="research-card-top">
          <div class="research-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.engineeringAi}</div>
          <div>
            <h3 class="research-title">${escapeHtml(item.title)}</h3>
            <span class="research-subtitle">${escapeHtml(item.subtitle)}</span>
          </div>
        </div>
        <p class="research-desc">${escapeHtml(item.description)}</p>
      </article>`
      )
      .join("");
  }

  /* 3. Render News */
  function renderNews() {
    const list = document.getElementById("newsList");
    list.innerHTML = data.news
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
        <li class="pub-card" data-pub-id="${escapeHtml(pub.id)}">
          <div class="pub-meta-top">
            <div class="pub-badges">${badgesHtml}</div>
            <span class="pub-year">${escapeHtml(pub.year)}</span>
          </div>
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

    const searchInput = document.getElementById("pubSearch");
    searchInput.addEventListener("input", (e) => {
      currentQuery = e.target.value;
      renderPublications();
    });

    const pubList = document.getElementById("pubList");
    pubList.addEventListener("click", (e) => {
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
        const onCopied = () => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pub.bibtex).then(onCopied).catch(() => {});
        } else {
          const ta = document.createElement("textarea");
          ta.value = pub.bibtex;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          onCopied();
        }
      }
    });
  }

  /* 5. Render Patents, Honors & Education */
  function renderPatentsHonorsEducation() {
    document.getElementById("patentList").innerHTML = data.patents
      .map(
        (pt) => `
      <div class="patent-card">
        <div>
          <h4 class="patent-title">${escapeHtml(pt.title)}</h4>
          <p class="patent-native">${escapeHtml(pt.nativeTitle)}</p>
        </div>
        <span class="badge badge-q2">${escapeHtml(pt.status)}</span>
      </div>`
      )
      .join("");

    document.getElementById("serviceList").innerHTML = data.serviceAndFellowships
      .map(
        (item) => `
      <li class="honor-item">
        <span class="honor-year">${escapeHtml(item.period)}</span>
        <h4 class="honor-title">${escapeHtml(item.title)}</h4>
        <p class="honor-detail">${escapeHtml(item.nativeTitle)} &middot; ${escapeHtml(item.org)}</p>
      </li>`
      )
      .join("");

    document.getElementById("awardsList").innerHTML = data.awards
      .map(
        (item) => `
      <li class="honor-item">
        <span class="honor-year">${escapeHtml(item.year)}</span>
        <h4 class="honor-title">${escapeHtml(item.title)}</h4>
        <p class="honor-detail">${escapeHtml(item.detail)}</p>
      </li>`
      )
      .join("");

    document.getElementById("educationList").innerHTML = data.education
      .map(
        (ed) => `
      <article class="edu-item">
        <div class="edu-top">
          <h3 class="edu-degree">${escapeHtml(ed.degree)}</h3>
          <span class="edu-period">${escapeHtml(ed.period)}</span>
        </div>
        <p class="edu-school">${escapeHtml(ed.school)}</p>
        <p class="edu-dept">${escapeHtml(ed.department)}</p>
        <p class="edu-detail">${escapeHtml(ed.detail)}</p>
      </article>`
      )
      .join("");
  }

  /* 6. Theme, Print, Scroll-Spy & Reveal */
  function setupUiControls() {
    const themeToggle = document.getElementById("themeToggle");
    themeToggle.addEventListener("click", () => {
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

    // Scroll reveal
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
        { threshold: 0.08 }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }

    // Active nav scroll spy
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
  renderPatentsHonorsEducation();
  setupUiControls();
})();
