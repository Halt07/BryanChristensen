# Bryan Christensen: author site

React and Vite, published with GitHub Pages.

    yarn install
    yarn dev        # work on the site, with live updates
    yarn test       # check the content files
    yarn build      # make the finished site in dist/
    yarn preview    # look at the finished site

## Changing content

Each book, character and post is one Markdown file in `src/content`. The file's name becomes its web address.
To add one, copy an existing file, rename it, edit it, and put its picture in `public/images`.

- **Books** (`books/`): `order` sets the position (1 is first). `newRelease: yes` also shows it on New Releases.
  `series`, `formats`, `upcoming`, `languages`, `buy` and `audience` can be left out.
  `audience` (such as `For teens and up`) shows under the title in lists. Without `image`, a "Cover coming soon" stand-in with
  the title is shown.
- **Series**: add `series: The Stormfire Divide` and `bookNumber: 3` to a book's file. The series page is made for you, with
  its books in order, and is linked from the Series page. Spell the name the same way in every book. Books without a
  `series` are listed under Standalone Books. A series page uses its first book's description and title font. To give it its own,
  add a file named after the series to `src/content/series/`, such as `the-stormfire-divide.md`. It looks like a book's file:
  `title` and `titleFont` at the top, then the description. Any of them can be left out.
- **Characters** (`characters/`): `order` sets the position.
- **Cropping** (books and characters): pictures are trimmed to fit. Add `crop: top`, `crop: bottom` or a height such as
  `crop: 20%` to choose the part that stays. Characters use the top unless you say otherwise; books use the center.
  Lists of books always show the whole cover; 6 x 9 covers (such as 1200 x 1800 pixels) line up best.
- **Posts** (`posts/`): `date` is `YYYY-MM-DD`; the newest shows first, and the home page shows the latest three.
  A post with a future `date` stays hidden until then. See "Scheduling a post" below.
- **Reviews**: `reviews.json`. The carousel is `src/components/Reviews.tsx`, with its styling in `Reviews.css` beside it. Leave out `image` to show the reviewer's initial instead.
- **About the Author**: `about.md`, plain Markdown with no settings at the top.
- **Home and list introductions, and the featured quote**: `text.json`.
- **Wider gaps between sentences**: type `&emsp;` where you'd press Tab, such as `Watching the guards.&emsp;Watching the bloom.`
- **Email, social links and the menu**: `src/site.ts`.
- **Colors and fonts**: the top of `src/styles.css`.
- **Slide-in effect**: `--slide-time` and `--slide-distance` in `src/styles.css`. What slides is listed in `src/useSlideIn.ts`.

## Scheduling a post

Give the post a future `date` and push it as usual. The site is rebuilt just after midnight Utah time, and the post appears on
its date. Until then, `yarn dev` shows it marked "Hidden until this date", and `yarn build` leaves it out.

- **The repo is public**, so anyone looking at it on GitHub can read a scheduled post early.
- **GitHub stops the nightly rebuild after 60 days without activity in the repo.** Pushing a change resets the count. If it
  has stopped, turn it back on under Actions > Deploy to GitHub Pages. "Run workflow" there also rebuilds the site right away.
- Only posts are scheduled. A new file in `books/` or `series/` shows as soon as it's pushed.

## Adding music to a page

Put the sound file in `public/audio`, then add this on a line of its own in any book, character or post:

    {{audio src="/audio/song.mp3" title="My Song" icon="/images/site/anchor.png"}}

`title` is read aloud by screen readers. `icon` replaces the play button's picture in Chrome and Edge, and can be left out.
To make a large MP3 or WAV smaller first (`brew install ffmpeg` on Mac, `winget install Gyan.FFmpeg` on Windows):

    ffmpeg -i song.mp3 -vn -c:a aac -b:a 128k -movflags +faststart song.m4a

Other widgets can be added the same way: make a component, then list it in `src/components/Prose.tsx`.

## Adding a cover

Covers are often several MB, and every version you commit stays in the repo's history. Convert a cover to WebP *before* adding
it here, and keep the original somewhere else:

    cwebp -q 82 -resize 1200 0 cover.png -o cover.webp

`-q` is the quality (0 to 100). `-resize 1200 0` makes it 1200 pixels wide and works out the height. It takes PNG and JPG files.
The command is the same on Mac, Windows (PowerShell) and Linux. To install it:

- **Mac**: `brew install webp`
- **Windows**: `winget install Google.Libwebp`, then open a new PowerShell window

Put the WebP in `public/images/books`, and add these to the book's file:

    image: /images/books/cover.webp
    imageAlt: Cover of The Book's Title

## Title font

Titles use Great Victorian Swashed, and two headings on the About page use Great Victorian Standard. Both are by Ryoichi
Tsunekawa of Dharma Type. The license beside them in `src/fonts` allows use on websites, including commercial ones, but not
selling, redistributing or modifying the font. That includes converting the files, so leave them as they are.

A book's title can use a different font to match its cover, on its own page and on its "Cover coming soon" stand-in
everywhere. Add one of these lines to the book's file:

- `titleFont: Air Americana` (Bold Italic, by Tiago Sá)
- `titleFont: Blooming Death` (made from the title on that book's cover)
- `titleFont: Cinzel Decorative`
- `titleFont: Gourdie Cursive Deux` (by Mouser Fonts, from dafont.com)
- `titleFont: Pirata One`
- `titleFont: Prehistoric Pets` (Bryan's own font for that series)
- `titleFont: TeX Gyre Schola` (Bold, a free version of Century Schoolbook)

All of them are free to use and share. Gourdie Cursive must be credited to Mouser Fonts and never modified; its license, and
the ones for Air Americana, Blooming Death, Prehistoric Pets and TeX Gyre Schola, are in `src/fonts`. `src/titleFonts.ts` explains how to add more.

## Publishing

1. Push to `main` on GitHub. In the repository, set Settings > Pages > Source to **GitHub Actions**.
2. Check the site at its github.io address.
3. For the custom domain, follow GitHub's "Managing a custom domain for your GitHub Pages site" guide.
   Enter the domain under Settings > Pages first, then change the DNS records at GoDaddy (and remove its forwarding).
   Leave any MX records alone; they are for email. Then run the deploy workflow again.
