# Beacon Run — sample playtest report

**Portfolio name:** thundersage25  
**Sample type:** self-made practice prototype; not client work  
**Build:** local HTML demo; wide-screen PC layout updated after the logged browser check  
**Date:** November 16, 2026  
**Environment:** Windows laptop, Chrome desktop; mouse clicks  
**Task:** follow the displayed mission and choose a route in each of the three rounds  
**Run type:** assistant-operated browser check, not a first-time human playtest; the expected route answers were already known  
**Length and timestamps:** not timed; no event timestamps were recorded  
**Evidence:** visible game state and score; no video or voice recording

**Design review:** Gemini completed a source-only review. Claude previously reviewed a description and made a separate private prototype. For this revision, Claude statically inspected the pasted HTML source; it did not run the game or use a screen reader. No AI performed a human play session. Gemini's earlier feedback led to keyboard focus recovery, a visible route marker, and specific wrong-answer explanations. Claude's source review led to consistent beacon scoring, visible chosen/best-route markers, clearer correct-answer wording, a strong white keyboard focus ring, route lock styling, round labels, and corrected status updates.
**Logic smoke check:** a small simulated-DOM run covered wrong-route explanations, focus handoff, round advance, replay reset, and a 3/3 run. It did not render the page or check touch, contrast, or screen-reader output.

**Second-review status:** Gemini's earlier review was source-only and predates this revision. Claude's previous review concerned its own separate prototype; a review of this build was requested, but no response has arrived yet. DevTools Lighthouse reported 18/18 automated accessibility checks, 4/4 best-practices checks, and 1/1 performance for the earlier local-file page; the DevTools AI prompt is entered but not submitted because Chrome's UI control rejected the send action.

## Outcome

All three rounds completed with the expected hazard-free, highest-energy choices. The visible score advanced to 3/3 and the game displayed a completion message. A separate earlier check confirmed the replay control returns to Route 1 and resets the score.

## What happened

- Route cards displayed energy and hazard values.
- The earlier mission wording said to choose the route with “the most energy and no hazard.” In a design review, I flagged that it did not make the priority order explicit. This was not a reported hesitation from an unfamiliar player.
- I changed the mission to say: “First rule out every route with a hazard. From the remaining routes, choose the one with the most energy.”
- The feedback after each correct selection stated that the beacon was secured and why.
- A source review spotted that keyboard focus could be lost after choosing a disabled route button. The updated build now moves focus to “Next route” or “Play again,” and returns focus to the route heading after advancing.
- A source review also flagged that an incorrect-answer message was too general. The updated build now explains whether the chosen route had hazards or less energy than the best clear route.
- A logic smoke check caught and fixed a number-parsing mistake in the new safe-route comparison message. The simulated run then passed the wrong-route, focus, advance, reset, and completion paths.
- The progress label says “Score” to match the final score and avoid implying the counter measures beacons. The final screen showed the score and a “Play again” control.
- The PC view now places the mission and art beside the route choices on wide screens, keeping the main decision and result area together. Phone layout remains one column.
- **No timestamped player-friction events were captured.** The run used known answers, so it cannot demonstrate where a new player would hesitate.

## Optional ideas

1. Consider adding a distinct “Run complete” heading on the final round to make the end state easier to notice.
2. For an accessibility review, manually check keyboard focus, screen-reader announcements, contrast, and a narrow/mobile viewport; the automated Lighthouse run does not cover every issue.
3. The three rounds use the same decision rule, so the play is intentionally short and repetitive. A future version could add varied route conditions or a more distinct final objective after the first-time test confirms the core rule is clear.
4. For a stronger player-feedback sample, personally test a public browser demo you have not played before, after checking its terms. Record session facts and timestamps; put non-observed suggestions in this separate optional-ideas section.

## Check notes and limits

- The prior browser build's wording and all three route choices were checked in Chrome; the final route brought the score to 3/3. The wide-screen layout and this review-driven revision have not been visually or functionally checked after the latest source changes.
- This is one short UI-flow check, a simulated logic smoke check, and AI source reviews of a tiny practice game, not a human usability study, a bug-free guarantee, or a paid engagement. A first-time human test remains deferred.
- No screen recording was made. This report separates verified behavior and design-review notes from optional ideas; it does not claim reactions from an unfamiliar player.
- Lighthouse 13.5.0 reported 18/18 automated accessibility checks, 4/4 best-practices checks, and 1/1 performance check on a local-file run. It also listed 10 manual accessibility checks. Its local-file SEO result is not evidence of how a hosted page will perform.
