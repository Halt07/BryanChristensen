import { CSSProperties } from 'react';

// Fonts a book's title can use to match its cover. In the book's file: "titleFont: Cinzel Decorative"
// To add one, install it (yarn add @fontsource/its-name), import it in main.tsx, and list its name here.
// For a font that isn't on Fontsource, put its file in src/fonts and add it at the top of styles.css, like Air Americana.
export const TITLE_FONTS = ['Air Americana', 'Blooming Death', 'Cinzel Decorative', 'Gourdie Cursive Deux', 'Pirata One', 'Prehistoric Pets', 'TeX Gyre Schola'];

/** Makes the titles inside an element use this font in place of the site's own title font. */
export const titleFontStyle = (font?: string) => (font ? { '--display': `'${font}', serif` } as CSSProperties : undefined);
