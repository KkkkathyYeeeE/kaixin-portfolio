# Kaixin Ye — Professional Portfolio

An interactive personal portfolio built with React, Vite and Tailwind CSS. It includes the professional homepage, multilingual content, project/experience detail modals, `/timeline`, and `/story/:chapterId` narrative routes.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). To verify a production build:

```bash
npm run build
npm run preview
```

## Where to edit content

- Portfolio content: `src/data/portfolioData.js`
- Page composition and hero/contact copy: `src/App.jsx`
- Reusable UI: `src/components/`
- Global visual tokens: `tailwind.config.js` and `src/index.css`

## Multilingual content

- Shared interface copy: `src/i18n/translations.ts`
- Homepage card translations: `src/i18n/portfolioTranslations.ts`
- Story chapter translation overlays: `src/i18n/storyTranslations.ts`
- English story source content: `src/data/storyChapters.ts`
- Growth Timeline stages and Shanghai chapter: `src/data/growthTimeline.ts`

The supported language codes are `en`, `zh`, `fr` and `es`. Missing translated fields automatically fall back to English. The visitor’s choice is stored in `localStorage` under `preferredLanguage`.

## Extending the Growth Timeline

`src/data/growthTimeline.ts` contains the ordered `growthStages` array and the complete `shanghaiStage` template. To add the next stage:

1. Change its `status` from `placeholder` to `complete`.
2. Add stage-level hero, internal timeline, moments and capability data following the Shanghai structure.
3. Render the completed stage in `src/components/timeline/GrowthTimelinePage.jsx`.

The route is `/timeline`. Existing resume cards continue to use `/story/:chapterId` for category-based experience details.

### Editing the Shanghai stage

All Shanghai content lives in `src/data/growthTimeline.ts`:

- `shanghaiMapPins`: pin labels, addresses and SVG percentage coordinates (`x` / `y`)
- `shanghaiMoments`: the five clickable mini-timeline nodes, map focus, route type, text, skills and image path
- `shanghaiDaySchedule`: placeholder commute and school-day times
- `shanghaiStage`: chapter-level school details, address, hero copy and hero image path

Place final images in `public/images/timeline/` and replace the corresponding `image` value. A filename containing `placeholder` stays in designed placeholder mode; a real filename is rendered as an image.

## Replacing images and source files

1. Add images below `public/images/` and reports below `public/files/`.
2. Use root-relative URLs such as `/images/projects/my-image.jpg` or `/files/my-report.pdf`.
3. Update the matching path in `src/data/portfolioData.js`.
4. For the hero portrait, replace the `KY` placeholder block in `src/App.jsx` with an image such as `<img src="/images/profile.jpg" alt="Kaixin Ye" />`.

Place the downloadable CV at exactly:

```text
public/Kaixin_Ye_CV.pdf
```

All “Download CV” buttons already point to `/Kaixin_Ye_CV.pdf`.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Vercel should detect Vite automatically. If needed, set Build Command to `npm run build` and Output Directory to `dist`.
4. The public CV and deployment-safe project placeholders are already included. Replace them with final media when ready.
5. Replace the LinkedIn placeholder with the final public profile URL when available.

`vercel.json` already includes the SPA rewrite required for direct `/story/:chapterId` links and page refreshes.

No environment variables are required for this version.
