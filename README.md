# Mohammad Usman Khan — Portfolio

Personal portfolio of **Mohammad Usman Khan**, Senior React Native Developer (Full-Stack · AI-powered mobile apps).

- **Live site: [osman-portfoliovercelapp.vercel.app](https://osman-portfoliovercelapp.vercel.app)** (hosted on Vercel; every push to `main` redeploys)
- GitHub: [osmankhan5566](https://github.com/osmankhan5566)
- LinkedIn: [usman5566](https://www.linkedin.com/in/usman5566)

## Built with

React 18 · Vite · Tailwind CSS · Framer Motion · Three.js (react-three-fiber) · react-icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the build
```

## Editing content

All text lives in [`src/constants/index.js`](src/constants/index.js):

| What | Where |
| --- | --- |
| Name, email, phone, links, resume path | `personal` |
| Stats row & service cards | `stats`, `services` |
| 3D skill balls / grouped skills | `technologies`, `skillGroups` |
| Experience timeline | `experiences` |
| Project case studies | `projects`, `earlierApps` |

### Adding project screenshots / videos

1. Put files in `src/assets/projects/<project-id>/` (portrait phone screenshots work best, ~1080×2340).
2. Import them at the top of `src/constants/index.js`.
3. Fill the project's `media`:
   ```js
   media: { screenshots: [shot1, shot2, shot3], video: demoMp4 },
   links: { appStore: 'https://…', playStore: 'https://…' },
   ```
   Screenshots play as a slideshow inside the phone frame; a `video` (muted, looping mp4) takes priority.

### Resume

Replace `public/Mohammad_Usman_Khan_CV.pdf` to update the downloadable CV.

### Contact form (optional)

Without configuration the form opens the visitor's email app pre-filled.
To send directly via [EmailJS](https://www.emailjs.com/), create `.env`:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

## Credits

Layout based on the open-source [Portfolio-Template](https://github.com/usmandeff/Portfolio-Template) by Usman Ndunda, released under the MIT License (see [MIT.md](MIT.md)).
