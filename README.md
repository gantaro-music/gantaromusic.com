# gantaromusic.com

The website of Gantaro, the artist name of songwriter Thomas Wesley Gantz (ASCAP). Label and publisher: Gantaro Music.

Plain HTML and CSS. No build step and no scripts: the files here are what GitHub Pages serves, from the `main` branch, folder `/ (root)`.

**Everything in this repository is public.** Never commit notes, unreleased songs, passwords or personal details.

## Files
- `index.html` Home: introduction, listen and follow links, five albums, five singles
- `music.html` Albums with track lists, singles, YouTube genre playlists
- `about.html` Bio and credits
- `contact.html` Email and links
- `404.html` Page not found
- `styles.css` All styles. Colours are variables at the top
- `images/` Logo and covers (square JPG, 640 to 800 px)
- `robots.txt`, `sitemap.xml`, `favicon.svg`

The header and footer are the same on every page. Change them in all five files.

## Add an album
1. Save the cover as a square JPG, 800 px, in `images/`.
2. `music.html`: copy an `<article class="album">` block to the top of the list. Set the cover, alt text, title, line, month, tracks and link.
3. `index.html`: add it as the first `<li>` in `<ul class="wall">` and remove the oldest. The wall holds five; the first is shown large.
4. Update the counts in the intro line of `music.html`.

## Add a single
Change the same `<li>` in `<ul class="five">` in both `index.html` and `music.html`. The row holds five.

## Rules
- The artist name is always Gantaro.
- Open every link and check that it shows Gantaro before adding it.
- Gitana Mía links to its YouTube video, not to a streaming page.
- Gitana Mía, Turn It Up and Let It Ride, My Hip Picks Up the Farm Report and Pandamonium link to YouTube.
- No links to other projects of the songwriter unless he asks.
- Plain punctuation in titles, no decorative symbols.
- Show the songwriter a change before it goes live.
