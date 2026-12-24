# thundersage25 — game feedback portfolio

This is a static site bundle for GitHub Pages. GitHub Pages is available on GitHub Free for public repositories, and GitHub Pages sites support HTTPS. See the official [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart) and [HTTPS guide](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

Upload the contents of this folder to a public repository, then enable Pages in repository settings. Keep the game HTML, hero art, icons, web manifest, and service worker together. Installable web-app mode requires HTTPS. The text on the site clearly labels the game as self-made practice; AI source reviews are not human playtesting, and the first-time human test is pending until completed.

Beacon Run includes Classic (3 rounds) and Challenge (6 rounds), an optional sound setting, and a share button. The share button uses the current page URL; a localhost link only works on the testing computer.

The suggestion form does not submit data while its `beacon-run-suggestions-endpoint` meta value is empty. The form only sends after the player selects Submit and the HTTPS Azure Functions endpoint is configured. See the sibling `beacon-run-suggestions-api` project for code-only backend setup. Before publishing, configure the endpoint, restrict Azure Functions CORS to the deployed site origin, and publish the anonymous-submission and 90-day-retention notice. Do not expose the API directly until its trusted proxy and rate-limit configuration have been reviewed.

Steam and app-store submission are not included in this free web bundle. Current account and product fees are listed in `beacon-run-mobile-and-pc-guide.md`.

Advertising is optional and off by default. See ADVERTISING.md for the public
publisher and consent settings. Keep advertising outside game controls.
The service worker caches only the listed game assets for offline use.
