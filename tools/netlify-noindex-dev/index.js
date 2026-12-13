// Local Netlify build plugin (netlify.toml): keeps this repository's dev site, ersk-docs-dev.netlify.app,
// out of search results. Its API pages carry no canonical URL, so they would compete with docs.korzh.com.
//
// Netlify marks deploy previews noindex by itself, but not branch deploys, and dev is the dev site's
// production branch. A header in netlify.toml would apply to the production site too, which builds the same
// repository and is proxied into docs.korzh.com. So the header is added only when the site name is exactly
// the dev site's; anything else, a missing variable included, leaves the site indexable.
// Not exported: Netlify takes every export of a plugin for an event handler.
const DEV_SITE = "ersk-docs-dev";

export const onPreBuild = ({ netlifyConfig }) => {
    if (process.env.SITE_NAME !== DEV_SITE) return;
    netlifyConfig.headers.push({ for: "/*", values: { "X-Robots-Tag": "noindex" } });
    console.log(`${DEV_SITE}: X-Robots-Tag: noindex on every page`);
};
