import { ComponentType } from 'react';
import { splitWidgets, toHtml } from '../content';
import { AudioPlayer } from './AudioPlayer';

/**
 * Widgets that can be used in any Markdown file, on a line of their own:
 *   {{audio src="/audio/song.mp3" title="My Song"}}
 * The settings are passed to the component as its props. To add a widget, make a component and list it here.
 */
export const WIDGETS: Record<string, ComponentType<any>> = {
  audio: AudioPlayer,
};

/** The text of a Markdown file, with any widgets in it. */
export const Prose = ({ body }: { body: string }) => (
  <div className="prose">
    {splitWidgets(body).map((part, i) => {
      if (typeof part === 'string') return <div key={i} dangerouslySetInnerHTML={{ __html: toHtml(part) }} />;
      const Widget = WIDGETS[part.name];
      if (!Widget) throw new Error(`There is no widget called "${part.name}". The choices are: ${Object.keys(WIDGETS).join(', ')}`);
      return <Widget key={i} {...part.props} />;
    })}
  </div>
);
