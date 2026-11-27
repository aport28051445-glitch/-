import { defineConfig } from 'vite';

// GitHub Actions receives the repository name, so the same build works at
// username.github.io/repository/ and on a custom root such as Netlify.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = process.env.GITHUB_ACTIONS === 'true' && repository ? `/${repository}/` : '/';

export default defineConfig({ base });
