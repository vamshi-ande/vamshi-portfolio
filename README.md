# andevamshi.in

Portfolio of Vamshi Ande, full-stack software engineer. "From pixels to products."

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, GSAP with ScrollTrigger (scroll), Motion (interface), Three.js with React Three Fiber (one object on the home page).

```bash
npm run dev      # http://localhost:3000
npm run build    # production build, every page prerendered
npm run lint
npm run check    # every picture and slug named in lib/ exists
npm run resume   # rebuild public/vamshi-ande-resume.pdf from lib/ (needs Chrome)
```

## The idea

One frame. It closes on the portrait, then opens a little wider with each chapter of the story until it fills the screen. Inside it, one block becomes a page, the page opens into a system, and the system becomes a product.

- **Colour** comes from the shirt in the portrait: plum, violet, lavender. Tokens are at the top of `app/globals.css`.
- **Type** has two voices. Newsreader (serif) is the designer, Mona Sans (grotesque) is the engineer.
- **Large screens** get the pinned film: `components/home/Film.tsx`, scene data in `lib/journey.ts`.
- **Phones, tablets, reduced motion and no JavaScript** get the same eight chapters as an ordinary page, designed in `app/home.css`.
- **3D** (`components/object/`) loads only for the pinned film, after the page is idle. The stills in `public/film/` are its fallback.

## Content lives in `lib/`

| File | What it holds |
| --- | --- |
| `site.ts` | Name, email, socials, nav, résumé path, portrait |
| `journey.ts` | The eight chapters of the home film and their frames |
| `experience.ts` | Career chapters, education, certificates |
| `projects.ts` | Case studies, the six featured projects, the client-site archive |
| `skills.ts` | Skills and the projects that use them |

**Add a case study:** add an entry to `caseStudies` and put its pictures in `public/work/<slug>/`. The page, sitemap, metadata and 404 handling follow. Sections appear only when their fields exist. `status` must be true: Live, Internal, In development or Concept.

If a case study opens on a light ground, add it to `ground` in `app/work/[slug]/page.tsx` and to `light` in `components/site/Header.tsx`.

## Shared scroll behaviour

Wrap a page in `Motion` (`components/motion/Motion.tsx`) and mark elements with `data-lines`, `data-wipe`, `data-drift` or `data-grow`. Content is visible without JavaScript; hidden start states are set only by the script.

Interface animation uses `motion/react-m`, not `motion/react`, so the engine can load after the page.

## Contact form

`app/contact/actions.ts` validates, filters bots, rate-limits (in memory, per instance) and sends through Resend. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`. Without them the form says it can't deliver and points to email.

## Notes

- `proxy.ts` returns a real 404 for unknown `/work/<slug>` URLs before the streamed shell starts. `/products` redirects to `/work`.
- Next keeps recent routes in the DOM, hidden, so tests should query visible elements.
- `assets/fonts/` holds trimmed copies of Newsreader and Mona Sans (renamed Portfolio Sans, as its licence requires). A new character or weight needs a new cut.
- The still lifes in `public/film/` are 3D renders made for this site.
- The old site served `andevamshi.in/vineladder-developers` and `/myprojects.php`; deploying this replaces them.
