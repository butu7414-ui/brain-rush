(() => {
  "use strict";
  const state = { age: "", goals: [], country: "", language: "", education: "", exam: "", subjects: [] };
  const panels = Array.from(document.querySelectorAll(".step-panel"));
  const progress = document.getElementById("progress-fill");
  const stepCount = document.getElementById("step-count");
  const next = document.getElementById("next-button");
  const back = document.getElementById("back-button");
  const error = document.getElementById("form-error");
  const toast = document.getElementById("toast");
  let current = 0;
  document.getElementById("year").textContent = new Date().getFullYear();

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2600);
  }
  function render() {
    panels.forEach((panel, index) => {
      const active = index === current;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
    stepCount.innerHTML = String(current + 1).padStart(2, "0") + ' <span>/ 04</span>';
    progress.style.width = ((current + 1) / panels.length * 100) + "%";
    back.hidden = current === 0;
    next.innerHTML = current === panels.length - 1 ? 'Finish setup <span>✓</span>' : 'Continue <span>→</span>';
    error.textContent = "";
  }
  function updateSelection(button) {
    const group = button.dataset.group;
    const value = button.dataset.value;
    if (group === "age") {
      state.age = value;
      const ageHint = document.getElementById("age-hint");
      ageHint.textContent = value === "Under 13" ? "For younger learners, a parent or guardian should help with account setup. We do not ask for an exact birthday." : "Your age group helps us recommend suitable content. We do not need your date of birth.";
      document.querySelectorAll('[data-group="age"]').forEach(el => {
        const selected = el === button;
        el.classList.toggle("selected", selected);
        el.setAttribute("aria-pressed", String(selected));
      });
      return;
    }
    const list = state[group];
    const index = list.indexOf(value);
    if (index >= 0) list.splice(index, 1);
    else list.push(value);
    const selected = list.includes(value);
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  }
  document.querySelectorAll("[data-group]").forEach(button => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => updateSelection(button));
  });
  function validate() {
    if (current === 0 && !state.age) return "Choose an age group to continue.";
    if (current === 1 && state.goals.length === 0) return "Choose at least one learning goal.";
    if (current === 2) {
      state.country = document.getElementById("country").value;
      state.language = document.getElementById("language").value;
      state.education = document.getElementById("education").value;
      state.exam = document.getElementById("exam").value.trim();
      if (!state.country || !state.language || !state.education) return "Choose your country, language and education level.";
    }
    if (current === 3 && state.subjects.length === 0) return "Choose at least one subject, or go back and update your interests.";
    return "";
  }
  next.addEventListener("click", () => {
    const problem = validate();
    if (problem) { error.textContent = problem; return; }
    if (current < panels.length - 1) {
      current += 1;
      render();
      document.querySelector(".setup-card").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const profile = { ...state, completedAt: new Date().toISOString() };
    try {
      localStorage.setItem("brainrush.onboarding.v1", JSON.stringify(profile));
      showToast("Your learning preferences are saved on this device.");
      next.disabled = true;
      next.innerHTML = 'All set <span>✓</span>';
      document.querySelector(".setup-card").innerHTML = '<div class="complete-state"><div class="complete-symbol">✦</div><div class="step-kicker">YOU’RE READY TO EXPLORE</div><h2>Your learning journey starts here.</h2><p class="step-description">Your preferences are saved on this device. Next, we’ll use them to shape your BrainRush dashboard.</p><div class="summary-box"><strong>Your starting profile</strong><span>' + escapeHtml(profile.age) + '</span><span>' + escapeHtml(profile.country) + ' · ' + escapeHtml(profile.language) + '</span><span>' + escapeHtml(profile.education) + '</span><span>' + escapeHtml(profile.subjects.join(", ")) + '</span></div><button class="next-button restart-button" type="button">Review my choices ↺</button></div>';
      document.querySelector(".restart-button").addEventListener("click", () => window.location.reload());
    } catch (e) {
      error.textContent = "Your browser couldn't save this profile. Check your storage settings and try again.";
    }
  });
  back.addEventListener("click", () => { if (current > 0) { current -= 1; render(); } });
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }
  render();
})();