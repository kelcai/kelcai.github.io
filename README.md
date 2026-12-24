# kelcai.github.io

Kelly Cai's portfolio. Plain HTML and CSS: no Jekyll, no build step. GitHub Pages serves these files as they are.

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `projects/index.html` | Project grid with filters |
| `projects/<name>/index.html` | One page per project |
| `about/index.html` | About page |
| `css/style.css` | All styling; colors are at the top |
| `img/projects/` | Project images |

## Edit a project
Open `projects/<name>/index.html` and change the text or images.

## Add photos to HCC
1. Put the images in `img/projects/`.
2. In the project page, follow the comment marked `ADD PHOTOS`.
3. In `projects/index.html`, replace that card's `<span class="soon">` with an `<img>` like the other cards.

## Add a project
1. Copy an existing folder in `projects/` and edit its `index.html`.
2. Copy a card in `projects/index.html`, then update the link, image, name and `data-group` (`research`, `student-teams` or `personal`).
