# hesm4tt.github.io

A showcase of the apps, tools and experiments I've published on GitHub, laid out like an iPhone home screen. Tap an icon to open its card with its site, source and downloads; swipe it down to close.

Live at <https://hesm4tt.github.io/>.

## Add or change a project

Everything on the page comes from [`projects.js`](projects.js). Copy one block, change its fields and commit. The order in the file is the order on the screen; the first three apps marked `"featured": true` also sit in the dock.

| Field | What it does |
| --- | --- |
| `id` | Short unique name, letters and dashes |
| `name` | Label under the icon and title of the card |
| `tagline` | One or two sentences about it |
| `platforms` | For example `["iOS"]` or `["macOS", "Windows"]` |
| `stack` | Main language or tech |
| `icon` | Square image in `assets/icons/`, or `""` to show initials |
| `color` | Brand color for the card header and the initials tile |
| `site` | Live link, or `""` |
| `repo` | GitHub link |
| `links` | Extra buttons, `[{ "label": "Latest IPA", "url": "https://..." }]` |
| `status` | Optional note such as `Experimental` or `Archived` |
| `featured` | `true` to put it in the dock |

Icons are 256×256 PNGs. Only `https://` links are shown.

## Files

- `index.html` — the page
- `projects.js` — the app list
- `fluid.js` — spring animations (interruptible, velocity-aware) shared by the page
- `assets/icons/` — app icons, taken from each app's own repo

No build step. Open `index.html` in a browser to preview locally.
