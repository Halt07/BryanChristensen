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
  `audience` (such as `For adult readers`) shows under the title in lists. Without `image`, a "Cover coming soon" stand-in with
  the title is shown. Within a series, the highest `order` is treated as the first book.
- **Characters** (`characters/`): `order` sets the position.
- **Cropping** (books and characters): pictures are trimmed to fit. Add `crop: top`, `crop: bottom` or a height such as
  `crop: 20%` to choose the part that stays. Characters use the top unless you say otherwise; books use the center.
  Lists of books always show the whole cover; 6 x 9 covers (such as 1200 x 1800 pixels) line up best.
- **Posts** (`posts/`): `date` is `YYYY-MM-DD`; the newest shows first, and the home page shows the latest three.
- **Reviews**: `reviews.json`. The carousel is `src/components/Reviews.tsx`, with its styling in `Reviews.css` beside it. Leave out `image` to show the reviewer's initial instead.
- **Home, About and list introductions, and the featured quote**: `text.json`.
- **Email, social links and the menu**: `src/site.ts`.
- **Colors and fonts**: the top of `src/styles.css`.
- **Slide-in effect**: `--slide-time` and `--slide-distance` in `src/styles.css`. What slides is listed in `src/useSlideIn.ts`.

## Title font

The old site used Great Victorian. Its license needs checking before the file goes in a public repository, so
Elsie Swash Caps (free) stands in. To switch, put the font at `src/fonts/GreatVictorian-Swashed.woff2`, then in `src/styles.css`
add this at the top and put `'Great Victorian'` first in `--display`:

    @font-face {
      font-family: 'Great Victorian';
      src: url('./fonts/GreatVictorian-Swashed.woff2') format('woff2');
      font-display: swap;
    }

## Publishing

1. Push to `main` on GitHub. In the repository, set Settings > Pages > Source to **GitHub Actions**.
2. Check the site at its github.io address.
3. For the custom domain, follow GitHub's "Managing a custom domain for your GitHub Pages site" guide.
   Enter the domain under Settings > Pages first, then change the DNS records at GoDaddy (and remove its forwarding).
   Leave any MX records alone; they are for email. Then run the deploy workflow again.
