import { asset, SITE } from '../site';

export function SocialLinks() {
  return (
    <div className="social">
      <a href={SITE.amazon} aria-label="Amazon"><span className="badge" aria-hidden="true">a</span></a>
      <a href={SITE.goodreads} aria-label="Goodreads"><img src={asset('/images/site/goodreads.png')} alt="" width="40" height="40" /></a>
      <a href={SITE.publisher} aria-label="Tempest Tost Books">
        <img src={asset('/images/site/tempest-tost.webp')} alt="" width="40" height="40" />
      </a>
    </div>
  );
}
