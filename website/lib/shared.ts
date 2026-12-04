import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'expo-quick-look';
export const tagline = 'Native file preview for Expo.';
export const description =
  'Preview local and remote files with QuickLook on iOS, the installed apps on Android and a new tab on the web. Auth headers, editing and dismiss events included.';
export const basePath = process.env.PAGES_BASE_PATH ?? '';
export const siteUrl = 'https://magrinj.github.io';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'magrinj',
  repo: 'expo-quick-look',
  branch: 'main',
  docsDir: 'website/content/docs',
};
export const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];
  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];
  return { segments, url: getImageUrl(segments, page.locale) };
}
