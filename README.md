# bonilla-one

Source for [bonilla.one](https://bonilla.one). A static Vite + React + TypeScript site, built the same way as [buffalo_music_calendar](https://github.com/null-talisman/buffalo_music_calendar).

## Develop

```sh
npm install
npm run dev
```

Page content (jobs, coaching, projects) lives in `src/content.ts`.

## WSSOP

The WSSOP page is password protected. Its content is written as HTML in `wssop/content.html`, which is git-ignored, and only the encrypted copy is committed:

```sh
npm run encrypt:wssop   # prompts for the password, writes src/wssop.enc.json
```

The page decrypts in the browser (PBKDF2 + AES-GCM), so the password is never stored anywhere. Re-run the script after every content edit, or to change the password. Until `src/wssop.enc.json` exists, the page shows "Coming soon".

## Deploy

Every push to `main` builds the site and publishes `dist/` to GitHub Pages (`.github/workflows/deploy-pages.yml`). `public/CNAME` points Pages at `bonilla.one`.
