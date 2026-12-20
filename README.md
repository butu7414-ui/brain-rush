# BrainRush

A global learning and exam-preparation platform designed to make learning engaging, accessible and personal.

## Current build

The repository now contains the first BrainRush onboarding prototype. It is a lightweight, mobile-first static web app built with plain HTML, CSS and JavaScript.

### Onboarding flow
1. Age range (no exact date of birth collected)
2. Learning goals
3. Country, preferred language, education level and optional exam/curriculum
4. Subject interests
5. Local confirmation of the learner's preferences

Preferences are stored locally in the browser for this prototype. No account, server, analytics or Supabase connection is used yet.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server.

## Product principles

- Global by default, not tied to one country's curriculum.
- Age-aware and inclusive, without a childish or arcade-style interface.
- Fast and responsive on older phones and slower connections.
- Verified official past questions must remain clearly separate from generated practice content.
- Collect only the information needed to personalise learning.

## Next milestones

1. Design and implement the personalised home dashboard.
2. Build subject exploration, learning materials and quiz setup/player.
3. Add authentication and connect the approved Supabase project.
4. Add secure question management and progress tracking.
5. Test accessibility, low-end Android performance and poor-network behaviour before deployment.
