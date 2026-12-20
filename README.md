# SideQuest — Student Side Hustle Matcher

SideQuest matches students with practical, low-investment side hustles using their weekly free hours and existing skills. It runs entirely in the browser and does not require an account, backend, or external API.

## Features

- Set weekly availability from 1 to 25 hours.
- Choose from eight skill areas, including writing, teaching, design, tech, and organizing.
- Get up to four ranked ideas that match selected skills and minimum time requirements.
- Review a skill-match score, typical startup cost, weekly commitment, and a concrete first step for each idea.
- Responsive layout, keyboard-visible focus states, and a live results region for assistive technology.
- Clear empty states when no skill is selected or no idea fits the selected hours.

Earnings are not guaranteed and vary by location, experience, and demand. SideQuest does not provide income estimates.

## Run locally

Requires Node.js 18 or newer for the test and syntax-check scripts.

1. Clone the repository.
2. From the project root, run `npm test` and `npm run check`.
3. Serve the project root with `python3 -m http.server 8000`.
4. Open [http://localhost:8000](http://localhost:8000).

You can also open `index.html` directly in a modern browser.

## Project structure

```text
.
├── index.html           # Accessible page structure
├── src/
│   ├── app.js           # Form events and result rendering
│   ├── hustles.js       # Side hustle catalog
│   └── matcher.js       # Ranking and availability filtering
├── test/
│   └── matcher.test.js  # Matching and input validation tests
├── .env.example         # No environment variables are currently required
└── package.json         # Node scripts; no external dependencies
```

## Environment

No secrets or environment-specific configuration are used by the app. `.env.example` is retained as a placeholder for future configuration; do not put credentials in client-side code. The app does not load environment files in the browser.