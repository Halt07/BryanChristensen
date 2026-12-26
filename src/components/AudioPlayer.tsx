import { CSSProperties } from 'react';
import { asset } from '../site';

interface AudioPlayerProps {
  /** The sound file, such as /audio/song.mp3 */
  src: string;
  /** Read aloud by screen readers. */
  title: string;
  /** A picture to use as the play button. Browsers that can't change it show their usual button. */
  icon?: string;
}

/** Bryan's music player: the browser's own player, with a picture for its play button. */
export const AudioPlayer = ({ src, title, icon }: AudioPlayerProps) => (
  <div className="audio-player">
    <audio
      controls
      controlsList="nodownload noplaybackrate"
      preload="metadata"
      src={asset(src)}
      aria-label={title}
      className={icon && 'with-icon'}
      style={icon ? { '--play-icon': `url("${asset(icon)}")` } as CSSProperties : undefined}
    />
  </div>
);
