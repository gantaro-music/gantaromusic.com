# gantaromusic.com

The website of Gantaro, the artist name of songwriter Thomas Wesley Gantz (ASCAP). Label and publisher: Gantaro Music.

Plain HTML and CSS, with one small script for the song search. No build step here: the files are what GitHub Pages serves, from the `main` branch, folder `/ (root)`.

**Everything in this repository is public.** Never commit notes, unreleased songs, passwords or personal details.

## Files
- `index.html` Home: introduction with the search box and Surprise me, the five newest albums, six featured songs, styles, listen and follow links
- `find.html` Find a song: search by title, genre and playlist
- `find.js` The search and Surprise me. Songs with a streaming page come first (holiday songs only from December 1 to January 7, by the date), and the pictures and Surprise me open that page. The rest open YouTube
- `songs.js` The list of songs. It is made from the song sheet and the YouTube playlists: don't edit it by hand, except to take out one song's line in a hurry
- `music.html` Albums with track lists, singles, YouTube genre playlists
- `about.html` Bio, how a song gets made, credits, and Contact at the bottom
- `contact.html` Only sends old links on to `about.html#contact`
- `404.html` Page not found
- `styles.css` All styles. Colours are variables at the top
- `images/` Logo, covers (square JPG, 640 to 800 px), the glowing notes (`notes-*.jpg`), the treble clef (`clef.webp`) and the picture shown when the site is shared (`gantaro-share.jpg`)
- `robots.txt`, `sitemap.xml`, `favicon.svg`

The header, the footer and the menu in both are the same on every page: Home, Find a song, Music, About. Change them in all five files (not `contact.html`). In `404.html` every link starts with `/`.

Pages load `styles.css?v=6`. After a change to the styles, raise that number in all five files so that browsers fetch the new one. `index.html` and `find.html` load `find.js` and `songs.js` with a number too: raise it there after a change to either.

## Add an album
1. Save the cover as a square JPG, 800 px, in `images/`.
2. `music.html`: copy an `<article class="album">` block to the top of the list. Set the cover, alt text, title, line, month, tracks and link.
3. `index.html`: add it as the first `<li>` in `<ul class="row">` (Now on Spotify and Apple Music) and remove the oldest. The row holds five. Check that its streaming page offers both.
4. Update the counts in the intro line of `music.html`.

## Change a featured song or a single
- Home page: the six featured songs are in `<ul class="six">`, all the same size. Swap one by changing its `<li>`: links, picture, title and style. Ten Little Seconds is a New Year song, so swap it after the holidays.
- `music.html`: the singles are in `<ul class="six">`. The sixth tile leads to the search.

## Leave a song out
Take its line out of `songs.js` (one song per line). It is then gone from the search and from Surprise me. To keep it out for good, it also goes on the hide list used when the song list is made again.

## Rules
- The artist name is always Gantaro.
- Open every link and check that it shows Gantaro before adding it.
- Gitana Mía links to its YouTube video, not to a streaming page.
- Gitana Mía, Turn It Up and Let It Ride, My Hip Picks Up the Farm Report and Pandamonium link to YouTube.
- No links to other projects of the songwriter unless he asks.
- Plain punctuation in titles, no decorative symbols.
- After a change, open every page on a phone width too.
