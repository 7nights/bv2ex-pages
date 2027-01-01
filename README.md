# BV2EX Pages (Privacy Policy & Support)

Static site for BV2EX App Store **Privacy Policy URL** and **Support URL**.

## Quick Publish to GitHub Pages

```bash
cd /Users/sean/code/bv2ex-pages
git init -b main
git add .
git commit -m "Initial BV2EX privacy policy and support pages"
gh repo create 7nights/bv2ex-pages --public --source=. --remote=origin --push
```

Then enable GitHub Pages in `https://github.com/7nights/bv2ex-pages/settings/pages` (Source: **Deploy from a branch** → `main` / `/ (root)`).

Your App Store Connect URLs will be:
- **Privacy Policy URL**: `https://7nights.github.io/bv2ex-pages/privacy.html`
- **Support URL**: `https://7nights.github.io/bv2ex-pages/support.html`

The Google Play listing uses its own policy:
- **Privacy Policy URL (Android)**: `https://7nights.github.io/bv2ex-pages/privacy-android.html`
