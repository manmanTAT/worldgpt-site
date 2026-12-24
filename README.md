# WorldGPT

[View the website](https://manmantat.github.io/worldgpt-site/) · [Watch the method overview](https://manmantat.github.io/worldgpt-site/#method) · [Compare videos](https://manmantat.github.io/worldgpt-site/#gallery)

This repository contains the WorldGPT research website. Watch the 80-second overview, explore the dataset and benchmark results, or compare paired videos in the interactive gallery.

## Explore the gallery

Drag the divider to compare the same point in time across two videos. Select **Key frame** to pause at a detail, then **Enlarge** for a closer look. The gallery includes scene revisits, text rendering, hand motion and editing examples.

## Run locally

Open [index.html](index.html) in a modern browser or start a local server from the repository root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [the local preview](http://127.0.0.1:8000/). The site uses plain HTML, CSS and JavaScript and has no build step.

## Project files

- [index.html](index.html) contains the page, gallery entries and comparison controls.
- [worldgpt.css](worldgpt.css) styles the layout and interactive components.
- [worldgpt.js](worldgpt.js) drives the overview video, dataset charts and benchmark tables.
- [media/](media/) contains the overview, demo clips and preview images. Keep the filenames and relative paths intact.

The project website is separate from the research implementation, model weights and full dataset. External resources retain their own access requirements.
