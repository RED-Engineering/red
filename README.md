# RED

Official website for **RED** — engineering, product design, CAD and manufacturing.

Live: [https://redstudio.engineering](https://redstudio.engineering) · GitHub: [RED-Engineering/red](https://github.com/RED-Engineering/red)

Session handoff (what shipped and what’s left): [`STATUS.md`](./STATUS.md).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Projects

Put photos in `public/work/{slug}/`, then add an entry in `src/content/projects.ts`. The homepage, work index and project pages pick it up automatically.

## Free CAD downloads

The bilingual catalog lives in `src/content/free-products.ts`. Visitors submit an email address on the model page and download the ZIP in the same browser. See [private package setup](private/free/README.md) for the rack files, email collection and deployment.

## Contact

`/api/contact` sends project enquiries to the studio inbox. Set the mail variables in `.env.example` in your local or deployment environment.

## Stack

Next.js, React, TypeScript, Tailwind CSS, Motion. Hosted wherever Node is supported — Vercel is the intended default.
