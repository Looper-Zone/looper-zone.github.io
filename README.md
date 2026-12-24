# Looper Zone website
- Text, links and layout: `_src/`. After a change run `node _src/build.mjs`.
- Add an app: put its icon in `assets/<id>.svg`, its page in `<id>/`, and one entry in `_src/apps.json`. The first entry gets the big card.
- `habit-planner/app/` is the web app, copied from the `web` folder of the habit-planner repository.
- The Android button always downloads the latest public release of the habit-planner repository. When a new version is public, change `version` in `_src/site.json`.
