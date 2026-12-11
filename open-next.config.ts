import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The site is fully static (SSG): serve prerendered pages straight from Workers static assets.
const config = defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

// `npm run build` runs `opennextjs-cloudflare build`, so OpenNext must call Next directly
// (its default is `npm run build`, which would loop).
config.buildCommand = "npx next build";

export default config;
