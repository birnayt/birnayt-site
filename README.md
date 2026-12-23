# birnayt.com

A bilingual, dependency-free personal research and engineering blog.

- Cloudflare Worker: `birnayt-personal-site`
- Canonical domain: https://birnayt.com/
- All content, styles, localized routes, RSS, sitemap and server-side search are in `worker.mjs`.
- Update POSTS to add a technical note. Include both English and Portuguese text, a unique slug, date, category and tags. Archive statistics, tag/category pages, search, RSS and sitemap regenerate automatically.
- Payment links should be added only after the actual accounts and public pages are confirmed.

Local route checks: `node test.mjs`. No dependencies or secret material.

## Editing and deployment

1. Edit the bilingual `POSTS` record in `worker.mjs`, or the profile/link sections.
2. Run `node test.mjs` and review the rendered site.
3. Set `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` in your local shell, using a token scoped to Workers Scripts: Edit. Never commit the token.
4. Run `node deploy.mjs` to update the dedicated Worker. This does not change DNS, routes or email forwarding.
5. Verify the live page and feed at https://birnayt.com/en/ and https://birnayt.com/en/feed.xml.

The canonical domain has a Cloudflare-managed TLS certificate. Existing mail DNS records are independent of this deployment. The site has no tracking scripts, databases, or third-party fonts.

## Design inspiration

The editorial layout, navigation and archive structure are inspired by [mizorewww](https://github.com/mizorewww) and the [mizore.blog](https://mizore.blog/en/about/) site. This implementation uses original code, colors and content.

The site serves the public GitHub profile photo from `/avatar.jpg` without third-party requests. The current snapshot is the 160 × 160 JPEG from https://avatars.githubusercontent.com/u/43897881?v=4&s=160, embedded as `AVATAR_JPEG` in the Worker. Refresh that constant if the profile photo changes.
