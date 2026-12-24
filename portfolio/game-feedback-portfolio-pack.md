# Indie game feedback — portfolio starter

## Service offer

I provide a short, practical playtest feedback pass for small indie game builds. I follow one task you choose, note where the instructions or controls are unclear, and return a concise report with reproducible steps and a few prioritized suggestions.

**Starter scope:** one build, one task, one play session of about 10–15 minutes, and a one-page feedback report. We agree on the scope and price before any paid work starts. I do not promise bug-free coverage, sales, or a particular result. I will not share confidential builds, screenshots, or details without your permission.

## Honest portfolio sample: Beacon Run

**What it is:** a small practice game I made to rehearse game-feedback reporting. It is not a client's game, and this sample is not a paid client engagement or a report from an independent human playtester.

**Run facts:** November 16, 2026; Chrome on Windows laptop; mouse clicks; not timed or recorded. This was an assistant-operated browser check, not a first-time human playtest. The expected choices were already known.

**Task:** follow the on-screen goal and select a route in each of three rounds.

**Verified behavior:**

- The route cards showed energy and hazard values.
- The expected hazard-free choices advanced the score from 1/3 to 2/3 to 3/3.
- A completion message appeared after the third choice.
- In a separate earlier check, “Play again” returned to Route 1 and reset the score to 0/3.
- The page's buttons can be reached by keyboard; its instructions describe Enter and Space.
- An automated Lighthouse run passed 18 of 18 automated accessibility checks, 4 of 4 best-practices checks, and scored 1 of 1 for performance in that run. Lighthouse also leaves manual accessibility checks; this is not a full accessibility audit.

**Design review and changes made:**

1. The original phrase “most energy and no hazard” did not make priority order explicit. This was a design-review note, not observed first-time-player friction. The objective now says to rule out hazards first, then choose the highest-energy eligible route.
2. Added a page description so the demo is easier to identify if hosted publicly.

**Limits and next useful sample:**

- On the third round, the “Next route” control disappears and “Play again” appears. This is coherent in the checked run; a first-time player might still benefit from a more explicit “Run complete” heading.
- The score uses color as decoration, but also includes text and numbers. A manual screen-reader and contrast review would be needed before claiming accessibility.
- No player-friction timestamps were captured. The run used known answers, so it does not show where an unfamiliar player might hesitate.
- A stronger next sample would be a public browser game you have not played before, tested personally. Use a precise task, write down the session facts and timestamps, and keep non-observed ideas separate. Check the game's terms before sharing screenshots, footage, spoilers, or a public critique.
- The Lighthouse check was run on a local file. Its robots.txt/SEO warning is not evidence of a defect in the offline game. A hosted portfolio page would need its own review.

## Copy-ready introduction

Hi! I’m thundersage25, and I’m building a small portfolio in indie-game playtesting. I can do a focused 10–15 minute first-time pass on one build and one developer-defined task, then send a short report separating what I observed from optional suggestions. Before starting, we can agree on the exact build, task, deadline, confidentiality expectations, and fixed price. Here is a self-made practice demo and sample report: [public portfolio link goes here].

Use this only as a draft. Replace the link placeholder after you publish the portfolio page. Do not imply the Beacon Run demo or this sample was paid client work.

## One-page report template

**Project/build:**  
**Date:**  
**Device/OS and input:**  
**Game experience:** first time / played before  
**Task given:**  
**Session length:**  
**Outcome:** completed / partly completed / blocked

### What worked

-

### Observed friction (timestamp the event if you have one)

- **Time or timestamp:**  
  **Where:**  
  **What I expected:**  
  **What happened:**  
  **Why it matters:**

If no timestamp was captured, say so. Keep ideas that were not directly observed in the separate optional-suggestions section.

### Suggested next steps

1. **High:**
2. **Medium:**
3. **Low:**

### Limits

One short session reflects one person's experience and is not a broad usability study or a guarantee that all bugs were found.

## Before accepting a project

- Confirm the game/build, task, session length, report format, due date, fixed price, and payment method in writing.
- Ask whether the build or material is confidential and how the developer wants it handled.
- Do not pay an upfront fee to receive work, buy access, or unlock a payout.
- Share only honest feedback from a session you personally perform. For real client work, do the play session yourself; an AI-generated or simulated run is not a substitute for your experience.
- Keep a copy of the agreed scope and final report. The developer decides whether to use any suggestion.

## What this does and does not do

This portfolio sample makes a small service easier to explain and demonstrate. It does not create clients, guarantee paid work, or guarantee income. To pursue earnings, you still need to find a developer who wants the service, agree on a price, and personally deliver the session and report.
