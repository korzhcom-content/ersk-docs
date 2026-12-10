// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeRapide from 'starlight-theme-rapide'
import starlightImageZoom from 'starlight-image-zoom'
import { rehypeLinks } from './plugins/rehype-links';
import { updateFrontmatter } from './plugins/update-frontmatter';
import getSidebar from "./tools/get-sidebar.js"
import analyticsHead from "./tools/analytics.js"
import starlightLinksValidator from 'starlight-links-validator'

const base = 'ersk';
const site = 'https://docs.korzh.com';
const outDir = './dist/ersk';

const plugins = [
	starlightThemeRapide(),
	starlightImageZoom(),
]

if (process.env.CHECK_LINKS) {
	plugins.push(starlightLinksValidator({
		errorOnFallbackPages: true,
		errorOnInconsistentLocale: false,
		errorOnRelativeLinks: true,
		errorOnInvalidHashes: true,
		errorOnLocalLinks: true,
		exclude: [],
		sameSitePolicy: "ignore",
	}));
}

// https://astro.build/config
export default defineConfig({
	site,
	base,
	outDir,
	trailingSlash: "never",
	integrations: [
		starlight({
			title: 'EasyReport Starter Kit',
			logo: {
				dark: './src/assets/korzh-docs-white.png',
				light: './src/assets/korzh-docs-black.png',
			},
			favicon: '/favicon.ico',
			head: analyticsHead,
			social: [],
			sidebar: [
				{ label: "Overview", slug: "overview" },
				{ label: "Getting started", slug: "setup-first-launch" },
				{ label: "Basic Concepts", slug: "basic-concepts" },
				{ label: "Solution Structure", slug: "solution-structure" },
				{ label: "Startup Class Explained", slug: "startup-class-explained" },
				// ...getSidebar("./src/content/docs/tutorials", true),
			],
			customCss: [
				'./src/styles/index.css',
			],
			components: {
				Footer: './src/components/Footer.astro',
				SocialIcons: './src/components/SocialIcons.astro',
				Sidebar: './src/components/Sidebar.astro',
				SiteTitle: './src/components/SiteTitle.astro',
			},
			lastUpdated: true,
			plugins,
			tableOfContents: {
				minHeadingLevel: 2,
				maxHeadingLevel: 4,
			},
			credits: false,
		}),
	],
	markdown: {
		rehypePlugins: [[rehypeLinks, { base }]],
		remarkPlugins: [updateFrontmatter]
	}
});
