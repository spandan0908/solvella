# Solvella — pastel utility website

Responsive React + Vite utility website. Basic tools run in the visitor's browser and do not require an account.

## Included tools
- Image to PDF (JPG/PNG)
- Merge PDFs
- Split PDF by page range
- Image resizer
- Word counter and case converter
- Percentage and age calculators
- **WriteNest Smart Assignment Creator** — write your own answers or generate an editable first draft from questions, choose a handwritten-style or printed page, preview the page, and export a multi-page PDF.

## WriteNest: what works
- Both workflows are included: **I'll write my answers** and **Generate from questions**.
- The handwritten-style PDF uses a handwriting font (Caveat or Kalam), blue/black/purple ink, ruled paper and a red margin. The printed option uses a clean typed layout.
- Long answers automatically flow onto additional PDF pages.
- The preview shows the selected page style; the downloaded PDF is the complete multi-page document.
- Handwriting is a font-based visual style, not a scan or simulation of a real person's handwriting.
- AI answer generation is wired to a server-side Vercel function, but it remains disabled until you add your own Gemini API key privately in Vercel. No API key is included in this project.

## Run locally
1. Install Node.js LTS from https://nodejs.org/.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown by Vite (usually http://localhost:5173).

The Vite dev server does not automatically run the Vercel `/api` function. To test AI generation locally, use the Vercel CLI (`vercel dev`) after adding `GEMINI_API_KEY` to a local `.env.local` file. Do not commit `.env.local` or share the key.

## Enable AI answer generation
1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. In Vercel, open the Solvella project → Settings → Environment Variables.
3. Add `GEMINI_API_KEY` with the key as its value. Optionally set `GEMINI_MODEL` (default: `gemini-3.5-flash-lite`).
4. Redeploy the project.

Keep the key on the server only. Never add it to `src/`, `VITE_*` variables, HTML, or client-side JavaScript. Provider quotas and pricing can change; check current usage and limits in [Google AI Studio](https://aistudio.google.com/).

## Build and deploy
- Run `npm run build`; Vite outputs the static site to `dist/`.
- Push the project to GitHub and import it into [Vercel](https://vercel.com/).
- Framework preset: Vite; build command: `npm run build`; output directory: `dist`.
- Vercel automatically detects the `api/generate.js` serverless function.

## Cost-conscious launch and production checklist
- Basic PDF/image/text tools are browser-side and no-login.
- AI requests use your Gemini API key and may be subject to provider limits or charges. Do not promise unlimited free AI usage.
- Add request throttling/abuse protection before making AI generation public to prevent unexpected usage.
- Add a privacy policy, terms, contact details, accessibility checks and test the deployed site before public launch.
- The pricing page is informational only. No payment gateway or subscription is active.
