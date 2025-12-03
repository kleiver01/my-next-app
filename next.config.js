/**
 * next.config.js
 * Configuración mínima para export estático y soporte opcional de basePath
 * Si despliegas en `https://<user>.github.io/<repo>` pon `GITHUB_PAGES_BASE_PATH='/<repo>'`
 */
const repoBase = process.env.GITHUB_PAGES_BASE_PATH || '';

/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  trailingSlash: true,
  ...(repoBase ? { basePath: repoBase, assetPrefix: repoBase } : {}),
};
