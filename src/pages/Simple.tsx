import { Link } from 'react-router';

export const Privacy = () => (
  <section className="narrow simple">
    <h1 className="display gold">Privacy Policy</h1>
    <p>We do not collect any data of visitors to this site.</p>
  </section>
);

export const NotFound = () => (
  <section className="narrow simple">
    <h1 className="display gold">Page not found</h1>
    <p>That page doesn’t exist. <Link to="/">Go to the home page</Link></p>
  </section>
);
