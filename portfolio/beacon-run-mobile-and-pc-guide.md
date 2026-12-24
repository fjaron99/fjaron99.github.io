# Beacon Run — mobile and PC release notes

## Public demo and mobile package

The public portfolio and embedded demo are live at https://silk-cardamom-613.notion.site/Game-Feedback-Samples-thundersage25-41a2f4029cae8167a24eea933342706d. The separate game bundle has phone-sized controls, safe-area spacing, app icons, a web app manifest, and offline caching. The Notion page is a public showcase; it does not serve the PWA's manifest/service worker as a hosted app. For home-screen PWA installation and offline caching, the game files still need a static HTTPS host. Opening the HTML directly from a folder does not enable service workers.

The free distribution option is a Progressive Web App (PWA). On Android, open the hosted page in Chrome and use **Install app** or **Add to Home screen**. On iPhone/iPad, open it in Safari, tap **Share**, then **Add to Home Screen**. Browser wording can vary. No store account is needed for this route. Installability needs HTTPS and a web manifest with correctly sized icons, among other browser requirements ([web.dev install criteria](https://web.dev/articles/install-criteria)).

## PC

The current build is a small browser game and runs locally without an account. The desktop view now puts the mission and artwork beside the route choices on wide laptop screens, keeping the main decision area together and reducing vertical scrolling. The ZIP opens through `index.html`; it is not yet a packaged Windows executable or Steam build. A hosted PWA can also be installed from a desktop browser where supported.

Steam can be considered later if the owner chooses to pay and complete onboarding. Steam currently charges a $100 USD Steam Direct fee per product; it is recoupable only after the product reaches $1,000 adjusted gross revenue ([Steamworks fee details](https://partner.steamgames.com/doc/gettingstarted/appfee?l=english&language=english)). This project has not been submitted to Steam and no fee has been paid.

## Apple App Store and Google Play

The PWA is the no-cost way to make the game usable on both Apple and Android phones. Store submission would require additional packaging, store listings, review, and developer accounts. Current official account fees are $99 USD per year for Apple's Developer Program ([Apple](https://developer.apple.com/help/account/membership/program-enrollment/)) and $25 USD one time for Google Play Console ([Google](https://support.google.com/googleplay/android-developer/answer/6112435)). No store account has been created and no submission has been made.

## Package files

Keep these files together when hosting the PWA:

- `beacon-run-practice-game.html`
- `beacon-run-hero.svg`
- `beacon-run-manifest.json`
- `beacon-run-sw.js`
- `beacon-run-icon.svg`
- `beacon-run-icon-192.png`
- `beacon-run-icon-512.png`

