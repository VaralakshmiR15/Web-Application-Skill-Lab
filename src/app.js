import { matchHustles } from "./matcher.js";

const form = document.querySelector("#matcher-form");
const hoursInput = document.querySelector("#hours");
const hoursOutput = document.querySelector("#hours-output");
const results = document.querySelector("#results");
const resultCount = document.querySelector("#result-count");
const resultsIntro = document.querySelector("#results-intro");

hoursInput.addEventListener("input", () => {
  hoursOutput.textContent = hoursInput.value;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedSkills = new Set(
    [...form.querySelectorAll('input[name="skills"]:checked')].map((input) => input.value),
  );
  const weeklyHours = Number(hoursInput.value);

  if (selectedSkills.size === 0) {
    resultCount.textContent = "Choose a skill";
    resultsIntro.textContent = "Select at least one skill and we’ll find ideas that fit.";
    results.innerHTML = `
      <div class="empty-state">
        <div>
          <div class="empty-icon" aria-hidden="true">☝</div>
          <h3>Start with what you know</h3>
          <p>Pick at least one skill above. Everyday strengths count too.</p>
        </div>
      </div>`;
    return;
  }

  const matches = matchHustles(selectedSkills, weeklyHours);
  resultCount.textContent = `${matches.length} ${matches.length === 1 ? "idea" : "ideas"} found`;
  resultsIntro.textContent = `Picked for ${weeklyHours} ${weeklyHours === 1 ? "hour" : "hours"} a week and your selected skills.`;

  if (matches.length === 0) {
    results.innerHTML = `
      <div class="empty-state">
        <div>
          <div class="empty-icon" aria-hidden="true">◷</div>
          <h3>No close matches yet</h3>
          <p>Try adding another skill, or adjust your weekly hours to see more options.</p>
        </div>
      </div>`;
    return;
  }

  results.innerHTML = matches.map((hustle) => `
    <article class="hustle-card">
      <div class="card-heading">
        <h3>${hustle.title}</h3>
        <span class="match-score">${hustle.score}% skill match</span>
      </div>
      <p class="card-description">${hustle.description}</p>
      <div class="card-meta">
        <span class="meta-pill">${hustle.cost}</span>
        <span class="meta-pill">${hustle.time}</span>
      </div>
      <div class="first-step"><strong>Try this first:</strong> ${hustle.firstStep}</div>
    </article>
  `).join("");
});
