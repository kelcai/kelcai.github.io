# kelcai.github.io

Kelly Cai's portfolio. Plain HTML and CSS: no Jekyll, no build step. GitHub Pages serves these files as they are.

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `projects/index.html` | Project grid with filters |
| `projects/<name>/index.html` | One page per project |
| `about/index.html` | About page |
| `css/style.css` | All styling; colors are at the top |
| `js/hackysack.js` | The hacky sack on the home page |
| `js/photos.js` | Full-screen photos on the About page |
| `img/about/` | About page photos |
| `img/projects/` | Project images |

## Edit a project
Open `projects/<name>/index.html` and change the text or images.

## Add photos or video
1. Put the files in `img/projects/`.
2. In the project page, copy a `<figure>` inside `<div class="gallery">` and update the file name, `alt` text and caption.

## Add a project
1. Copy an existing folder in `projects/` and edit its `index.html`.
2. Copy a card in `projects/index.html`, then update the link, image, name and `data-group` (`internships`, `research`, `student-teams` or `personal`).

## After changing the CSS
Browsers keep a saved copy of the stylesheet for a few minutes. To show a change right away, raise the number in `style.css?v=5` in every HTML file.
