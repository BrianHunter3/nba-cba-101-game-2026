(() => {
  const STORAGE_KEY = "nba_cba_101_mastery_v1";

  const state = {
    view: "map", // "map" | "briefing" | "arena" | "summary"
    activeModuleId: null,
    questionIndex: 0,
    // Per-question transient state during an active session:
    triedIndices: [], // indices clicked so far on current question
    solvedCurrent: false,
    sessionXpEarned: 0,
    sessionFirstTryCount: 0,
    activeRefTab: "thresholds",
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { solvedIds: [], firstTryIds: [], xp: 0, freeExplore: false };
      }
      const parsed = JSON.parse(raw);
      return {
        solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
        firstTryIds: Array.isArray(parsed.firstTryIds) ? parsed.firstTryIds : [],
        xp: typeof parsed.xp === "number" ? parsed.xp : 0,
        freeExplore: Boolean(parsed.freeExplore)
      };
    } catch {
      return { solvedIds: [], firstTryIds: [], xp: 0, freeExplore: false };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getTotalQuestions() {
    return MODULES.reduce((sum, m) => sum + m.questions.length, 0);
  }

  function getRank(xp) {
    let current = RANKS[0].title;
    for (const r of RANKS) {
      if (xp >= r.minXp) current = r.title;
    }
    return current;
  }

  function isModuleCompleted(mod) {
    return mod.questions.every((q) => state.progress.solvedIds.includes(q.id));
  }

  function isModuleUnlocked(modIndex) {
    if (state.progress.freeExplore || modIndex === 0) return true;
    const prevMod = MODULES[modIndex - 1];
    return isModuleCompleted(prevMod);
  }

  function getModuleById(id) {
    return MODULES.find((m) => m.id === id);
  }

  function getModuleSolvedCount(mod) {
    return mod.questions.filter((q) => state.progress.solvedIds.includes(q.id)).length;
  }

  // DOM Elements
  const mainContainer = document.getElementById("mainContainer");
  const rankDisplay = document.getElementById("rankDisplay");
  const xpDisplay = document.getElementById("xpDisplay");
  const solvedDisplay = document.getElementById("solvedDisplay");
  const accuracyDisplay = document.getElementById("accuracyDisplay");
  const freeExploreToggle = document.getElementById("freeExploreToggle");
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const resetProgressBtn = document.getElementById("resetProgressBtn");
  const openRefBtn = document.getElementById("openRefBtn");
  const closeRefBtn = document.getElementById("closeRefBtn");
  const refModal = document.getElementById("refModal");
  const refTabs = document.getElementById("refTabs");
  const refBody = document.getElementById("refBody");

  function updateHeaderStats() {
    const total = getTotalQuestions();
    const solved = state.progress.solvedIds.length;
    const firstTry = state.progress.firstTryIds.length;

    rankDisplay.textContent = getRank(state.progress.xp);
    xpDisplay.textContent = state.progress.xp.toLocaleString();
    solvedDisplay.textContent = `${solved} / ${total}`;
    accuracyDisplay.textContent = solved > 0 ? `${Math.round((firstTry / solved) * 100)}%` : "—";
    freeExploreToggle.checked = state.progress.freeExplore;
  }

  function render() {
    updateHeaderStats();
    if (state.view === "map") {
      renderMap();
    } else if (state.view === "briefing") {
      renderBriefing();
    } else if (state.view === "arena") {
      renderArena();
    } else if (state.view === "summary") {
      renderSummary();
    }
  }

  // 1. CURRICULUM MAP VIEW
  function renderMap() {
    const total = getTotalQuestions();
    const solved = state.progress.solvedIds.length;
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

    let html = `
      <section class="hero-banner">
        <div>
          <div class="hero-kicker">Bobby Marks CBA 101 • Interactive Curriculum</div>
          <h1>Master the NBA Collective Bargaining Agreement from the Ground Up</h1>
          <p>
            Start with foundational revenue &amp; cap mechanics, then work your way up to Apron hard caps,
            Trade Machine math, and advanced Front Office GM scenarios. Wrong answers explain <em>why</em>
            and let you keep trying until you master each rule.
          </p>
        </div>
        <div class="hero-progress-box">
          <div class="progress-row">
            <span>Overall Mastery</span>
            <strong class="mono">${pct}% (${solved}/${total})</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      </section>
    `;

    for (const tier of TIERS) {
      const tierModules = MODULES.filter((m) => m.tierId === tier.id);
      html += `
        <section class="tier-section">
          <div class="tier-header">
            <div class="tier-title-wrap">
              <span class="tier-pill tier-${tier.id}">${tier.badge}</span>
              <h2>${tier.title}</h2>
            </div>
            <span class="tier-desc">${tier.description}</span>
          </div>
          <div class="module-grid">
      `;

      for (const mod of tierModules) {
        const modIndex = MODULES.findIndex((m) => m.id === mod.id);
        const unlocked = isModuleUnlocked(modIndex);
        const modSolved = getModuleSolvedCount(mod);
        const modTotal = mod.questions.length;
        const completed = modSolved === modTotal;

        let badgeClass = "status-locked";
        let badgeText = "Locked";
        if (completed) {
          badgeClass = "status-mastered";
          badgeText = "Mastered";
        } else if (unlocked) {
          badgeClass = "status-progress";
          badgeText = modSolved > 0 ? `${modSolved}/${modTotal} Solved` : "Unlocked";
        }

        html += `
          <article class="module-card ${unlocked ? "unlocked" : "locked"}">
            <div>
              <div class="module-card-top">
                <span class="module-code">${mod.code}</span>
                <span class="status-badge ${badgeClass}">${badgeText}</span>
              </div>
              <h3>${mod.title}</h3>
              <p>${mod.summary}</p>
            </div>
            <div class="module-card-footer">
              <span class="module-meta mono">${modTotal} Qs (Concepts + Scenarios)</span>
              <div class="module-actions">
                <button
                  class="btn btn-secondary btn-sm"
                  data-action="open-briefing"
                  data-mod="${mod.id}"
                  ${unlocked ? "" : "disabled"}
                >
                  Lesson
                </button>
                <button
                  class="btn btn-primary btn-sm"
                  data-action="start-quiz"
                  data-mod="${mod.id}"
                  ${unlocked ? "" : "disabled"}
                >
                  ${completed ? "Replay" : modSolved > 0 ? "Continue" : "Start"}
                </button>
              </div>
            </div>
          </article>
        `;
      }

      html += `</div></section>`;
    }

    mainContainer.innerHTML = html;

    mainContainer.querySelectorAll("[data-action='open-briefing']").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeModuleId = btn.dataset.mod;
        state.view = "briefing";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    mainContainer.querySelectorAll("[data-action='start-quiz']").forEach((btn) => {
      btn.addEventListener("click", () => {
        startModuleQuiz(btn.dataset.mod);
      });
    });
  }

  // 2. MODULE BRIEFING VIEW (GROUND-UP LESSON)
  function renderBriefing() {
    const mod = getModuleById(state.activeModuleId);
    if (!mod) return;
    const tier = TIERS.find((t) => t.id === mod.tierId);

    const cardsHtml = mod.briefing
      .map(
        (card) => `
        <div class="concept-card">
          <h3>${card.title}</h3>
          <div>${card.body}</div>
        </div>
      `
      )
      .join("");

    mainContainer.innerHTML = `
      <div class="view-nav">
        <button class="btn btn-ghost btn-sm" id="backToMapBtn">&larr; Curriculum Map</button>
        <span class="tier-pill tier-${tier.id}">${tier.badge} &bull; ${mod.code}</span>
      </div>
      <section class="briefing-shell">
        <div class="briefing-header">
          <span class="module-code">Locker Room Briefing</span>
          <h1>${mod.title}</h1>
          <p>${mod.summary}</p>
        </div>
        <div class="briefing-cards">${cardsHtml}</div>
        <div class="briefing-footer">
          <button class="btn btn-secondary" id="openRefFromBriefing">Open Cap Cheat Sheet</button>
          <button class="btn btn-primary" id="launchQuizFromBriefing">Start ${mod.code} Challenge &rarr;</button>
        </div>
      </section>
    `;

    document.getElementById("backToMapBtn").addEventListener("click", () => {
      state.view = "map";
      render();
    });

    document.getElementById("openRefFromBriefing").addEventListener("click", openRefModal);
    document.getElementById("launchQuizFromBriefing").addEventListener("click", () => {
      startModuleQuiz(mod.id);
    });
  }

  function startModuleQuiz(modId) {
    const mod = getModuleById(modId);
    if (!mod) return;
    state.activeModuleId = modId;
    // Jump to first unsolved question in module if continuing; otherwise start at 0
    const firstUnsolvedIdx = mod.questions.findIndex((q) => !state.progress.solvedIds.includes(q.id));
    state.questionIndex = firstUnsolvedIdx >= 0 ? firstUnsolvedIdx : 0;
    state.triedIndices = [];
    state.solvedCurrent = false;
    state.sessionXpEarned = 0;
    state.sessionFirstTryCount = 0;
    state.view = "arena";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 3. QUESTION & SCENARIO ARENA VIEW
  function renderArena() {
    const mod = getModuleById(state.activeModuleId);
    if (!mod) return;
    const q = mod.questions[state.questionIndex];
    const totalQ = mod.questions.length;

    const dotsHtml = mod.questions
      .map((_, idx) => {
        let cls = "step-dot";
        if (idx < state.questionIndex || (idx === state.questionIndex && state.solvedCurrent)) {
          cls += " done";
        } else if (idx === state.questionIndex) {
          cls += " current";
        }
        return `<span class="${cls}"></span>`;
      })
      .join("");

    const optionKeys = ["A", "B", "C", "D"];
    const optionsHtml = q.options
      .map((opt, idx) => {
        const wasTriedWrong = state.triedIndices.includes(idx) && !opt.isCorrect;
        const isShownCorrect = state.solvedCurrent && opt.isCorrect;
        let cls = "option-btn";
        if (wasTriedWrong) cls += " wrong";
        if (isShownCorrect) cls += " correct";
        const disabled = wasTriedWrong || state.solvedCurrent;

        return `
          <button class="${cls}" data-opt-idx="${idx}" ${disabled ? "disabled" : ""}>
            <span class="option-key">${optionKeys[idx]}</span>
            <span>${opt.label}</span>
          </button>
        `;
      })
      .join("");

    // Render feedback stack for every wrong attempt tried so far + correct explanation once solved
    let feedbackHtml = "";
    for (const idx of state.triedIndices) {
      const opt = q.options[idx];
      if (!opt.isCorrect) {
        feedbackHtml += `
          <div class="feedback-box feedback-wrong">
            <div class="feedback-title">Option ${optionKeys[idx]} is incorrect — try another answer</div>
            <div>${opt.feedback}</div>
          </div>
        `;
      }
    }

    if (state.solvedCurrent) {
      const correctOpt = q.options.find((o) => o.isCorrect);
      feedbackHtml += `
        <div class="feedback-box feedback-correct">
          <div class="feedback-title">Correct! Why this works under the CBA</div>
          <div>${correctOpt.feedback}</div>
          <div class="takeaway-box"><strong>Front Office Takeaway:</strong> ${q.takeaway}</div>
        </div>
      `;
    }

    const isLast = state.questionIndex === totalQ - 1;
    const typeLabel = q.type === "scenario" ? "GM Desk Scenario" : "Concept Builder";
    const typeClass = q.type === "scenario" ? "q-type-scenario" : "q-type-concept";

    mainContainer.innerHTML = `
      <div class="arena-shell">
        <div class="view-nav">
          <button class="btn btn-ghost btn-sm" id="arenaBackBtn">&larr; Curriculum Map</button>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-secondary btn-sm" id="arenaLessonBtn">Review ${mod.code} Lesson</button>
            <button class="btn btn-secondary btn-sm" id="arenaRefBtn">Cap Cheat Sheet</button>
          </div>
        </div>

        <div class="arena-progress-bar">
          <div>
            <strong>${mod.code}:</strong> ${mod.title}
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            <div class="step-dots">${dotsHtml}</div>
            <span class="mono" style="font-size:0.84rem; color:var(--text-secondary);">
              Q${state.questionIndex + 1} / ${totalQ}
            </span>
          </div>
        </div>

        <section class="question-card">
          <div class="question-meta">
            <div class="q-badges">
              <span class="q-type-badge ${typeClass}">${typeLabel}</span>
              <span class="q-ref-badge">${q.ref}</span>
            </div>
            <span class="mono" style="font-size:0.78rem; color:var(--text-muted);">
              Keys 1–4 to answer
            </span>
          </div>

          ${
            q.scenario
              ? `<div class="scenario-callout">
                  <span class="scenario-callout-label">Front Office Situation</span>
                  ${q.scenario}
                </div>`
              : ""
          }

          <h2 class="question-prompt">${q.prompt}</h2>

          <div class="options-list">${optionsHtml}</div>

          ${feedbackHtml ? `<div class="feedback-stack">${feedbackHtml}</div>` : ""}

          <div class="arena-footer">
            <span class="attempt-hint">
              ${
                state.solvedCurrent
                  ? "Solved! Review the CBA breakdown above, then continue."
                  : state.triedIndices.length > 0
                  ? `Attempts used: ${state.triedIndices.length}. Read the feedback and select another option.`
                  : "Select an answer. Wrong answers explain why and allow unlimited retries."
              }
            </span>
            <button
              id="nextQuestionBtn"
              class="btn btn-primary"
              ${state.solvedCurrent ? "" : "disabled"}
            >
              ${isLast ? "Complete Module &rarr;" : "Next Question &rarr;"}
            </button>
          </div>
        </section>
      </div>
    `;

    document.getElementById("arenaBackBtn").addEventListener("click", () => {
      state.view = "map";
      render();
    });

    document.getElementById("arenaLessonBtn").addEventListener("click", () => {
      state.view = "briefing";
      render();
    });

    document.getElementById("arenaRefBtn").addEventListener("click", openRefModal);

    mainContainer.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        handleOptionSelect(Number(btn.dataset.optIdx));
      });
    });

    document.getElementById("nextQuestionBtn").addEventListener("click", advanceQuestion);
  }

  function handleOptionSelect(idx) {
    if (state.solvedCurrent) return;
    if (state.triedIndices.includes(idx)) return;

    const mod = getModuleById(state.activeModuleId);
    const q = mod.questions[state.questionIndex];
    const opt = q.options[idx];
    if (!opt) return;

    state.triedIndices.push(idx);

    if (opt.isCorrect) {
      state.solvedCurrent = true;
      const wrongCount = state.triedIndices.length - 1;
      const isFirstTry = wrongCount === 0;
      if (isFirstTry) state.sessionFirstTryCount += 1;

      const alreadySolved = state.progress.solvedIds.includes(q.id);
      if (!alreadySolved) {
        state.progress.solvedIds.push(q.id);
        if (isFirstTry) {
          state.progress.firstTryIds.push(q.id);
        }
        const xpGain = wrongCount === 0 ? 50 : wrongCount === 1 ? 30 : 15;
        state.progress.xp += xpGain;
        state.sessionXpEarned += xpGain;
        saveProgress();
      }
    }

    render();
  }

  function advanceQuestion() {
    if (!state.solvedCurrent) return;
    const mod = getModuleById(state.activeModuleId);
    if (state.questionIndex < mod.questions.length - 1) {
      state.questionIndex += 1;
      state.triedIndices = [];
      state.solvedCurrent = false;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      state.view = "summary";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // 4. MODULE SUMMARY VIEW
  function renderSummary() {
    const mod = getModuleById(state.activeModuleId);
    const modIdx = MODULES.findIndex((m) => m.id === mod.id);
    const nextMod = MODULES[modIdx + 1] || null;
    const totalQ = mod.questions.length;

    mainContainer.innerHTML = `
      <section class="summary-card">
        <span class="status-badge status-mastered">Module Complete</span>
        <h1>${mod.code}: ${mod.title}</h1>
        <p style="color:var(--text-secondary);">
          ${
            nextMod
              ? `Great work! You've unlocked <strong>${nextMod.code}: ${nextMod.title}</strong>.`
              : "Congratulations! You've conquered the entire NBA CBA 101 Front Office Curriculum!"
          }
        </p>

        <div class="summary-stats">
          <div class="summary-stat">
            <div class="summary-stat-val">+${state.sessionXpEarned}</div>
            <div class="summary-stat-lbl">New XP Earned</div>
          </div>
          <div class="summary-stat">
            <div class="summary-stat-val">${state.sessionFirstTryCount} / ${totalQ}</div>
            <div class="summary-stat-lbl">1st-Try Solutions</div>
          </div>
          <div class="summary-stat">
            <div class="summary-stat-val">${getRank(state.progress.xp)}</div>
            <div class="summary-stat-lbl">Current Rank</div>
          </div>
        </div>

        <div class="summary-actions">
          <button class="btn btn-secondary" id="summaryMapBtn">Curriculum Map</button>
          <button class="btn btn-secondary" id="summaryReplayBtn">Replay Module</button>
          ${
            nextMod
              ? `<button class="btn btn-primary" id="summaryNextModBtn">Start ${nextMod.code} Lesson &rarr;</button>`
              : ""
          }
        </div>
      </section>
    `;

    document.getElementById("summaryMapBtn").addEventListener("click", () => {
      state.view = "map";
      render();
    });
    document.getElementById("summaryReplayBtn").addEventListener("click", () => {
      startModuleQuiz(mod.id);
    });
    if (nextMod) {
      document.getElementById("summaryNextModBtn").addEventListener("click", () => {
        state.activeModuleId = nextMod.id;
        state.view = "briefing";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // REFERENCE MODAL
  function openRefModal() {
    renderRefTab(state.activeRefTab);
    refModal.classList.remove("hidden");
  }

  function closeRefModal() {
    refModal.classList.add("hidden");
  }

  function renderRefTab(tabKey) {
    state.activeRefTab = tabKey;
    refTabs.querySelectorAll(".ref-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tabKey);
    });
    refBody.innerHTML = REFERENCE_TABS[tabKey] || "";
  }

  // EVENT LISTENERS
  brandHomeBtn.addEventListener("click", () => {
    state.view = "map";
    render();
  });

  freeExploreToggle.addEventListener("change", () => {
    state.progress.freeExplore = freeExploreToggle.checked;
    saveProgress();
    render();
  });

  resetProgressBtn.addEventListener("click", () => {
    if (confirm("Reset all your CBA 101 progress, XP, and solved questions?")) {
      state.progress = { solvedIds: [], firstTryIds: [], xp: 0, freeExplore: state.progress.freeExplore };
      saveProgress();
      state.view = "map";
      render();
    }
  });

  openRefBtn.addEventListener("click", openRefModal);
  closeRefBtn.addEventListener("click", closeRefModal);
  refModal.addEventListener("click", (e) => {
    if (e.target === refModal) closeRefModal();
  });

  refTabs.querySelectorAll(".ref-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderRefTab(tab.dataset.tab));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !refModal.classList.contains("hidden")) {
      closeRefModal();
      return;
    }
    if (state.view === "arena" && refModal.classList.contains("hidden")) {
      if (["1", "2", "3", "4"].includes(e.key)) {
        handleOptionSelect(Number(e.key) - 1);
      } else if (e.key === "Enter" && state.solvedCurrent) {
        e.preventDefault();
        advanceQuestion();
      }
    }
  });

  // Initial render
  render();
})();
