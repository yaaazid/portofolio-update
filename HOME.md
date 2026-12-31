# Portfolio home page

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or serve the folder.

```
index.html      markup
css/            base, ui, then the sections in page order (load order matters); responsive.css last: phones, phones on their side, tablets
js/data.js      all content, text is [english, indonesian]
data/route.json shapes of the visited countries and the border lines
js/*.js         classic scripts that share one scope, loaded in the order listed in index.html
img/            photos and screenshots (s/ schools, c/ certificates, f/ flags, earth/ satellite textures), cover.jpg for link previews
world/          Wander World, a page of its own (built script, styles, fonts); img/w/ holds its sticker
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
| Motion: tilting panels, laptop lid, menus | `js/flourish.js`, `css/flourish.css` |
| Phone layout, swipes, project ruler, app preview (`img/m/` holds the phone shots) | `js/phone.js`, `css/phone.css` |
| Selected work on phones: swipe cards and the icon row | `js/project-cards.js`, `css/project-cards.css` |
| Opening screen and what loads after it | `#muat` in `index.html`, `js/opening.js`, the end of `js/main.js`, `muat3` in `js/globe.js` |
| Search: what it finds, suggestions, ranking | `indeks` in `js/search.js`, `css/search.css` |
| Certificates on phones: swipe passes | `js/cert-cards.js`, `css/cert-cards.css` |
| The 3D laptop, the iPhone and the hero iPads (`img/t/`) | `mac()` in `js/data.js`, `css/laptop.css`, `img/d/` |
| The planet in the corner that opens Wander World | `js/world.js`, `css/world.css`, `#dn` and `#dnk` in `index.html` |
| The CV sheet (`media/resume.pdf`, its pages as pictures in `img/cv/`) | `js/cv.js`, `css/cv.css` |
| The 3D tool blocks: colours, motion, throwing (`js/tool-logos.js` holds the logo outlines) | `js/tools-3d.js`, `css/tools-3d.css` |
| Accent colours | `ACC` in `js/data.js` |
| Default settings (theme, accent, wallpaper, effects, language) | `DEF` in `js/settings.js` |
| Headings and static text | `index.html` (`data-id` holds the Indonesian version) |

The Earth in Journey uses NASA satellite imagery (Blue Marble, topography, city lights, clouds) from the franky-adl/threejs-earth, three-globe and three.js repositories. `west` and `east` are sharper crops of the regions on the route. Country shapes and borders in `data/route.json` come from Natural Earth through the world-atlas package. They need a server: opened as a local file, the Earth stays a plain blue sphere. The surface is put together from it with relief and sea depth from the Terrain Tiles on AWS (Mapzen; SRTM, GMTED2010 and others courtesy of the U.S. Geological Survey, ETOPO1 courtesy of NOAA) and coast lines and borders from Natural Earth.
