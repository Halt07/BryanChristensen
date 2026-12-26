import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { isScheduled } from './src/schedule.ts';

/** Leaves posts dated in the future out of the finished site, including their file names. */
const hideScheduledPosts: Plugin = {
  name: 'hide-scheduled-posts',
  apply: 'build', // "yarn dev" still shows them, and "yarn test" still checks them
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('/src/content.ts')) return;
    const all = "'./content/posts/*.md'";
    if (!code.includes(all)) throw new Error(`Scheduled posts can't be hidden: ${all} isn't in content.ts`);
    const hidden = readdirSync('src/content/posts')
      .filter((name) => name.endsWith('.md') && isScheduled(readFileSync(`src/content/posts/${name}`, 'utf8')));
    return code.replace(all, JSON.stringify(['./content/posts/*.md', ...hidden.map((name) => `!./content/posts/${name}`)]));
  },
};

// BASE_PATH is set by the deploy workflow: empty on the custom domain, "/RepoName" on github.io
export default defineConfig({
  base: `${process.env.BASE_PATH ?? ''}/`,
  plugins: [react(), hideScheduledPosts],
});
