# Looper Zone website
- Text, links and layout: `_src/`. After a change run `node _src/build.mjs`.
- Add an app: put its icon in `assets/<id>.svg`, its screenshots in `assets/`, a share picture `assets/share-<id>.png` (1200x630), its web app in `<id>/app/`, and one entry in `_src/apps.json`. Every app gets the same card on the home page. The page itself is made by the build.
- `<id>/app/` is copied from the `web` folder of that app's repository.
- For a new Android version, change `version` and `apk` of that app in `_src/apps.json`, copy the web app again, then build.
- Reviews: `_src/reviews.gs` runs in the Google Sheet of looperzonetech, and its web app address goes in `reviews` in `_src/site.json`. While that is empty the form is not on the site. `node _src/build.mjs --reviews` builds it to look at.
