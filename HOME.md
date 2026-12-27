# Portfolio home page

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or serve the folder.

```
index.html      markup
css/            base, ui, then the sections in page order (load order matters)
js/data.js      all content, text is [english, indonesian]
js/*.js         classic scripts that share one scope, loaded in the order listed in index.html
img/            photos and screenshots (s/ schools, c/ certificates, f/ flags, earth/ satellite textures), cover.jpg for link previews
vendor/         three.js 0.159.0, Lenis 1.1.13, Inter, with their licences
```

| To change | Edit |
| --- | --- |
| Projects, apps, schools, tools, route, experience, certificates | `js/data.js` |
| Timeline in Experience | `GNT` in `js/timeline.js` |
| Floating screens in the hero | `APG` in `js/hero-screens.js` |
| Terminal commands | `PRT` in `js/terminal.js` |
| Ready-made contact messages | `PSN` in `js/message-builder.js` |
| Show the classroom photos again | `CLASS_PHOTOS` in `js/data.js` |
| Accent colours | `ACC` in `js/data.js` |
| Default settings (theme, accent, wallpaper, effects, language) | `DEF` in `js/settings.js` |
| Headings and static text | `index.html` (`data-id` holds the Indonesian version) |

The Earth in Journey uses NASA satellite imagery (Blue Marble, city lights, clouds), taken from the three-globe and three.js packages (MIT). Textures need a server: opened as a local file, the Earth stays a plain blue sphere.
