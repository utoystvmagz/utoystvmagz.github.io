# Security Policy

## Supported Versions

| Version | Environment | Supported |
| :--- | :--- | :--- |
| `main` (Latest) | Production (`https://utoystvmagz.github.io` & Cloudflare Pages) | Yes |

## Architecture & Compliance Posture
**UtoysTvmagz.io** (`utoystvmagz.github.io`) is a zero-dependency, 100% client-side static media, reviews, builds, and gear hub hosted on Cloudflare Pages and GitHub Pages over enforced HTTPS.
* **Zero Server-Side Attack Surface:** No backend runtime, database, or external API endpoints store visitor data.
* **Browser Storage Isolation:** Theme preference (`utoystvmagz_theme`) remains strictly within the visitor's local browser `localStorage`.
* **Edge Security Headers:** Enforced via Cloudflare Pages `_headers` (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

## Reporting a Vulnerability
If you discover a client-side XSS vector, DOM injection issue, or privacy concern, please report it responsibly by emailing **reginaldcoronado@gmail.com** with steps to reproduce rather than opening a public issue. You will receive an acknowledgment within 48 hours.
