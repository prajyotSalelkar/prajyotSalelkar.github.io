(() => {
  const D = window.DISPATCH_DATA;
  if (!D) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const state = {
    tab: "all",
    projectId: D.projects[0]?.id || "cyberlab",
    cmdHistory: [],
    cmdIndex: -1
  };

  /* ---------- Dateline & Resume Links ---------- */
  function initMeta() {
    const now = new Date();
    const formatted = now.toLocaleDateString("en-IN", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "2-digit"
    });
    const dateEl = $("#edition-date");
    if (dateEl) dateEl.textContent = formatted.toUpperCase();

    $$(".js-resume-link").forEach((el) => {
      el.setAttribute("href", D.config.resumePath);
      el.setAttribute("download", "Prajyot_Salelkar_Resume.pdf");
    });
  }

  /* ---------- Tab Routing ---------- */
  const VALID_TABS = new Set(["all", "overview", "projects", "academics", "contact"]);

  function setTab(tab, scrollTop = false) {
    if (!VALID_TABS.has(tab)) tab = "all";
    state.tab = tab;

    $$(".tabs button[data-tab]").forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle("on", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    $$(".section-block[data-section]").forEach((sec) => {
      const secName = sec.dataset.section;
      const show = tab === "all" || secName === tab;
      sec.hidden = !show;
    });

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ---------- Skills Matrix ---------- */
  function renderSkills() {
    const host = $("#skills-grid");
    if (!host) return;
    host.innerHTML = D.skills
      .map(
        (group) => `
      <article class="skill-card">
        <h3>${esc(group.category)}</h3>
        <div class="tag-cloud">
          ${group.items.map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  /* ---------- Split-Pane Project Dossier ---------- */
  function renderProjectList() {
    const list = $("#project-list");
    if (!list) return;

    list.innerHTML = D.projects
      .map(
        (p, idx) => `
      <button type="button"
              data-project-id="${esc(p.id)}"
              class="${p.id === state.projectId ? "on" : ""}"
              aria-pressed="${p.id === state.projectId ? "true" : "false"}">
        <span class="side-proj-num">${esc(p.code)} · ${esc(p.year)}</span>
        <span class="side-proj-title">${esc(p.title)}</span>
        <span class="side-proj-sub">${esc(p.category)}</span>
      </button>`
      )
      .join("");
  }

  function renderProjectDossier(id) {
    const p = D.projects.find((item) => item.id === id) || D.projects[0];
    if (!p) return;
    state.projectId = p.id;

    $$("#project-list button[data-project-id]").forEach((btn) => {
      const on = btn.dataset.projectId === p.id;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    const host = $("#project-detail");
    if (!host) return;

    const repoBtn = p.repoUrl
      ? `<a class="btn pri sm" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">View GitHub Repo ↗</a>`
      : `<span class="tag">Private / Academic Repo</span>`;

    host.innerHTML = `
      <div class="dossier-header">
        <div>
          <div class="mono" style="font-size:11.5px;color:var(--mute);">
            ${esc(p.code)} · ${esc(p.category.toUpperCase())} · ${esc(p.year)}
          </div>
          <h3 class="dossier-title">${esc(p.title)}</h3>
          <div class="mono" style="font-size:12.5px;color:var(--mute);">${esc(p.subtitle)}</div>
        </div>
        <div>${repoBtn}</div>
      </div>

      <div class="dossier-columns">
        <div>
          <p style="margin-top:0;">${esc(p.summary)}</p>
          <div class="mono" style="font-size:11.5px;text-transform:uppercase;color:var(--mute);margin-top:14px;">
            Key Engineering Highlights
          </div>
          <ul class="dossier-bullets">
            ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
          </ul>
        </div>

        <aside>
          <div class="spec-box">
            <h4>Tech Stack</h4>
            <div class="tag-cloud">
              ${p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>
            ${
              Array.isArray(p.flow) && p.flow.length
                ? `<h4 style="margin-top:14px;">Architecture Blueprint</h4>
                   <div class="arch-flow">
                     ${p.flow
                       .map(
                         (step, i) => `
                       <div class="arch-node">
                         <div class="arch-node-title">${esc(step.node)}</div>
                         <div class="arch-node-meta">${esc(step.meta)}</div>
                       </div>${i < p.flow.length - 1 ? '<div class="arch-arrow" aria-hidden="true">↓</div>' : ""}`
                       )
                       .join("")}
                   </div>`
                : ""
            }
          </div>
        </aside>
      </div>
    `;
  }

  function openProject(id) {
    renderProjectDossier(id);
    if (state.tab !== "all" && state.tab !== "projects") {
      setTab("projects");
    }
    const sec = $("#sec-projects");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Academics, Certs & Extra-Curriculars ---------- */
  function renderAcademicsAndCerts() {
    const eduHost = $("#education-list");
    if (eduHost) {
      eduHost.innerHTML = D.education
        .map(
          (e) => `
        <li>
          <div class="timeline-year">${esc(e.period)}</div>
          <div class="timeline-title">${esc(e.degree)}</div>
          <div class="timeline-inst">${esc(e.institution)}</div>
          ${e.note ? `<div class="mono" style="font-size:11.5px;color:var(--ink);margin-top:4px;">${esc(e.note)}</div>` : ""}
        </li>`
        )
        .join("");
    }

    const certHost = $("#cert-list");
    if (certHost) {
      certHost.innerHTML = D.certifications
        .map(
          (c) => `
        <div class="cert-item">
          <strong>${esc(c.title)}</strong>
          <span>${esc(c.issuer)} · ${esc(c.year)}</span>
        </div>`
        )
        .join("");
    }

    const achHost = $("#achievement-list");
    if (achHost) {
      achHost.innerHTML = D.achievements
        .map(
          (a) => `
        <div class="cert-item">
          <strong>${esc(a.title)}</strong>
          <span style="font-family:var(--font-sans);font-size:13.5px;">${esc(a.detail)}</span>
        </div>`
        )
        .join("");
    }

    const langHost = $("#languages-list");
    if (langHost) {
      langHost.innerHTML = D.profile.languages
        .map((l) => `<span class="tag">${esc(l)}</span>`)
        .join("");
    }

    const intHost = $("#interests-list");
    if (intHost) {
      intHost.innerHTML = D.profile.interests
        .map((i) => `<span class="tag">${esc(i)}</span>`)
        .join("");
    }
  }

  /* ---------- Copy Bars (.ip) ---------- */
  function initCopyButtons() {
    document.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1400);
      } catch {
        window.prompt("Copy to clipboard:", val);
      }
    });
  }

  /* ---------- Interactive Dispatch Terminal ---------- */
  function appendTerm(text, cls = "") {
    const out = $("#term-output");
    if (!out) return;
    const div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    state.cmdHistory.unshift(cmd);
    state.cmdIndex = -1;

    appendTerm(`prajyot@dispatch:~$ ${cmd}`, "term-line-cmd");
    const lower = cmd.toLowerCase();

    if (lower === "clear" || lower === "cls") {
      const out = $("#term-output");
      if (out) out.innerHTML = "";
      return;
    }

    if (lower === "help" || lower === "?") {
      appendTerm(
        [
          "Available commands:",
          "  whoami           -> Profile & current academic status",
          "  ls projects      -> List featured engineering dossiers",
          "  cat <project>    -> Inspect project (cyberlab | localserve | zoion | parkking)",
          "  skills           -> Print technical stack summary",
          "  education        -> Print academic timeline",
          "  contact          -> Show direct channels & jump to form",
          "  resume           -> Download resume PDF",
          "  clear            -> Clear terminal buffer"
        ].join("\n"),
        "term-line-muted"
      );
      return;
    }

    if (lower === "whoami") {
      appendTerm(
        `${D.profile.name} — ${D.profile.role} (${D.profile.location})\n${D.profile.dek}`,
        "term-line-muted"
      );
      return;
    }

    if (lower === "ls projects" || lower === "ls" || lower === "projects") {
      appendTerm(
        D.projects
          .map((p) => `[${p.code}] ${p.id.padEnd(11, " ")} :: ${p.title} — ${p.subtitle}`)
          .join("\n") + '\nTip: run "cat cyberlab" or "cat zoion" to open a dossier.',
        "term-line-muted"
      );
      return;
    }

    if (lower.startsWith("cat ") || lower.startsWith("open ")) {
      const target = lower.replace(/^(cat|open)\s+/, "").trim();
      const match = D.projects.find(
        (p) =>
          p.id === target ||
          p.title.toLowerCase().includes(target) ||
          p.code.toLowerCase() === target
      );
      if (match) {
        appendTerm(
          `Opening ${match.code}: ${match.title} (${match.subtitle})\nStack: ${match.stack.join(", ")}`,
          "term-line-muted"
        );
        openProject(match.id);
      } else {
        appendTerm(`Dossier "${target}" not found. Try: cyberlab, localserve, zoion, parkking.`, "term-line-warn");
      }
      return;
    }

    if (lower === "skills") {
      appendTerm(
        D.skills.map((s) => `${s.category}: ${s.items.join(", ")}`).join("\n"),
        "term-line-muted"
      );
      return;
    }

    if (lower === "education" || lower === "academics") {
      appendTerm(
        D.education.map((e) => `[${e.period}] ${e.degree} — ${e.institution}`).join("\n"),
        "term-line-muted"
      );
      setTab("all");
      $("#sec-academics")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (lower === "contact") {
      appendTerm(
        `Email: ${D.profile.email}\nPhone: ${D.profile.phone}\nGitHub: ${D.profile.github}`,
        "term-line-muted"
      );
      if (state.tab !== "all" && state.tab !== "contact") setTab("contact");
      $("#sec-contact")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (lower === "resume") {
      appendTerm(`Triggering download: ${D.config.resumePath}`, "term-line-muted");
      const link = document.createElement("a");
      link.href = D.config.resumePath;
      link.download = "Prajyot_Salelkar_Resume.pdf";
      link.click();
      return;
    }

    appendTerm(`Command not recognized: "${cmd}". Type "help" for available commands.`, "term-line-warn");
  }

  function initTerminal() {
    appendTerm(
      'SALELKAR DISPATCH TERMINAL v1.0 — Type "help" or click a command chip above.',
      "term-line-muted"
    );

    const input = $("#term-input");
    if (input) {
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const val = input.value;
          input.value = "";
          runCommand(val);
        } else if (e.key === "ArrowUp") {
          if (state.cmdIndex + 1 < state.cmdHistory.length) {
            state.cmdIndex += 1;
            input.value = state.cmdHistory[state.cmdIndex];
            e.preventDefault();
          }
        } else if (e.key === "ArrowDown") {
          if (state.cmdIndex > 0) {
            state.cmdIndex -= 1;
            input.value = state.cmdHistory[state.cmdIndex];
          } else {
            state.cmdIndex = -1;
            input.value = "";
          }
          e.preventDefault();
        }
      });
    }

    $$(".term-chip[data-cmd]").forEach((chip) => {
      chip.addEventListener("click", () => runCommand(chip.dataset.cmd));
    });

    $(".terminal-wrap")?.addEventListener("click", (e) => {
      if (e.target.closest("button, a, input")) return;
      if (window.getSelection && window.getSelection().toString()) return;
      input?.focus();
    });
  }

  /* ---------- Contact Form (Web3Forms) ---------- */
  function initContactForm() {
    const form = $("#contact-form");
    const status = $("#form-status");
    if (!form || !status) return;

    const showStatus = (msg, kind) => {
      status.textContent = msg;
      status.className = `form-status show ${kind}`;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const key = (D.config.web3formsKey || "").trim();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        showStatus("[WARN] Please fill in your name, email, and message.", "warn");
        return;
      }

      if (!key || key === "YOUR_WEB3FORMS_ACCESS_KEY") {
        const mailto = `mailto:${D.profile.email}?subject=${encodeURIComponent(
          subject || `Portfolio Inquiry from ${name}`
        )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
        showStatus(
          "[INFO] Web3Forms key not configured yet — opening your email client as fallback...",
          "warn"
        );
        window.location.href = mailto;
        return;
      }

      const submitBtn = $("#contact-submit");
      if (submitBtn) submitBtn.disabled = true;
      showStatus("[...] Transmitting dispatch...", "");

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: key,
            name,
            email,
            subject: subject || `Salelkar Dispatch Inquiry from ${name}`,
            message,
            from_name: "The Salelkar Dispatch Portfolio"
          })
        });
        const data = await res.json();
        if (data.success) {
          showStatus("[OK] Dispatch transmitted! Prajyot will respond soon.", "ok");
          form.reset();
        } else {
          showStatus(`[WARN] ${data.message || "Transmission failed. Please email directly."}`, "warn");
        }
      } catch {
        showStatus("[WARN] Network error. Please use the email copy button directly.", "warn");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ---------- Event Wiring ---------- */
  function initEvents() {
    $$(".tabs button[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.tab, true));
    });

    $("#project-list")?.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-project-id]");
      if (btn) renderProjectDossier(btn.dataset.projectId);
    });

    document.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-open-project]");
      if (jump) {
        e.preventDefault();
        openProject(jump.dataset.openProject);
      }
      const tabJump = e.target.closest("[data-jump-tab]");
      if (tabJump) {
        e.preventDefault();
        setTab(tabJump.dataset.jumpTab, true);
      }
    });

    // Keyboard shortcuts: 1-5 switch tabs, / focuses terminal
    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      const map = { "1": "all", "2": "overview", "3": "projects", "4": "academics", "5": "contact" };
      if (map[e.key]) {
        setTab(map[e.key], true);
      } else if (e.key === "/") {
        e.preventDefault();
        setTab("all");
        $("#term-input")?.focus();
      }
    });
  }

  /* ---------- Boot ---------- */
  initMeta();
  renderSkills();
  renderProjectList();
  renderProjectDossier(state.projectId);
  renderAcademicsAndCerts();
  initCopyButtons();
  initTerminal();
  initContactForm();
  initEvents();
  setTab("all");
})();
