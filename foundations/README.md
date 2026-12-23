# SPiRE Foundations

Open `./foundations/` on Chrono-Deck to practice, review evidence, and choose pocket notes. This is separate from Spire Compass and does not update course clearance or any other tracker.

## Privacy and saves

The public files contain the app and practice prompts. Keep learner exports, credentials, and personal evidence out of Git and Pages. The app can read a SPiRE Foundations JSON export on first use. Subsequent imports require the same original archive. Export before switching devices or replacing records.

Signing in uses the existing Chrono-Deck session and default Supabase project. The account uses one row in `public.spire_foundations`. The version check prevents a stale tab overwriting a newer save. If a conflict occurs, export the current draft before reloading. An optional device workspace uses only this browser's local storage. It is separate from cloud accounts, accessible to anyone using that browser and can be erased by clearing site data.

## Maintenance

The GitHub Pages workflow publishes the checked-in bundle directly. To rebuild after a change, use Node 24, run `npm ci` and `npm run build` in this directory, then commit the generated bundle alongside source. The bundle imports the public configuration from `../js/cloud-defaults.js`. Do not use privileged keys. For a new Supabase installation, apply `schema.sql` once and verify account-scoped row-level security before using live data.
