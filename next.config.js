/**
 * next.config.js
 * For Vercel deployment we must NOT set `output: 'export'` because
 * Server Actions and runtime server features require Next's server.
 * If you later want a purely static export for GitHub Pages, re-add
 * `output: 'export'` and set `GITHUB_PAGES_BASE_PATH` accordingly.
 */
const repoBase = process.env.GITHUB_PAGES_BASE_PATH || '';

/** @type {import('next').NextConfig} */
module.exports = {
  // Do not set `output: 'export'` for server-enabled deployments (Vercel)
  ...(repoBase ? { basePath: repoBase, assetPrefix: repoBase } : {}),
};
