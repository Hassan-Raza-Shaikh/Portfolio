# Portfolio

Hassan Raza Shaikh's portfolio, built with Next.js, TypeScript and Tailwind CSS.
Live at [hassan-portfolio-gold.vercel.app](https://hassan-portfolio-gold.vercel.app).

The site is drawn like a bubble answer sheet. Visitors answer five questions about real
results from my projects, then see the evidence behind each one.

## Where things are

| Path | What it holds |
|---|---|
| `src/lib/portfolioData.ts` | All the content. Edit this to add a project, a role or a post. |
| `src/components/sections/` | One file per section of the page |
| `src/components/figures/` | The bubble charts in the answers |
| `src/components/common/NameGrid.tsx` | The name filled in on the sheet |
| `src/styles/globals.css` | Colours, type and layout |
| `public/Hassan-Raza-Shaikh-CV.pdf` | The CV visitors download (no phone number on it) |

Numbers in `portfolioData.ts` come from the results files of each project. Check them there before changing one.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production build. Vercel deploys `main`, and every other branch gets a preview.

The typeface is [Archivo](https://github.com/Omnibus-Type/Archivo), under the SIL Open Font License (`src/fonts/Archivo-OFL.txt`).
