// Details used across the whole site. Change them here once.
export const SITE = {
  name: 'Bryan Christensen',
  url: 'https://bryan-christensen.com',
  description: 'Books, characters and news from author Bryan Christensen.',
  email: 'brychr@gmail.com',
  amazon: 'https://www.amazon.com/stores/Bryan-Christensen/author/B0FDKCTCBN',
  goodreads: 'https://www.goodreads.com/author/show/43998822.Bryan_Christensen',
  publisher: 'https://tempest-tost-books.net',
};

export const MENU = [
  { label: 'Home', to: '/' },
  { label: 'New Releases', to: '/new-releases' },
  { label: 'Books', to: '/books' },
  { label: 'Series', to: '/series' },
  { label: 'Characters', to: '/characters' },
  { label: 'All Posts', to: '/posts' },
  { label: 'About', to: '/about' },
];

/** The web address of a file in public/, wherever the site is hosted. */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
