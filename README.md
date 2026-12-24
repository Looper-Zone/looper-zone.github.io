# Looper Zone website
- Text, links and layout: `_src/`. After a change run `node _src/build.mjs`.
- Add an app: put its icon in `assets/<id>.svg`, its page in `<id>/`, and one entry in `_src/apps.json`. The first entry gets the big card.
- `habit-planner/app/` is the web app, copied from the `web` folder of the habit-planner repository.
- For a new Android version, change `version` and the `apk` link in `_src/site.json`, then build.
