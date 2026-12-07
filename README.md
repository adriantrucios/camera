# Camera

Canon EOS R50 field guide: dialable scene recipes, reference cards, and a beginner course.

Stack: **Next.js** + **Docker**. Runs self-contained — no external database.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Docker (self-contained)

```bash
docker compose up -d --build
```

App listens on host port **3010** → [http://localhost:3010](http://localhost:3010).

Stop:

```bash
docker compose down
```

## Deploy on docker-01 (`192.168.1.148`)

Example:

```bash
# from this machine
rsync -av --exclude node_modules --exclude .next ./ adrian@192.168.1.148:~/camera/
ssh adrian@192.168.1.148 "cd ~/camera && docker compose up -d --build"
```

Then open `http://192.168.1.148:3010`.

## Content

- Field sheet (home): `src/content/field.ts`
- Cards: `src/content/cards.ts` (from `Canon_R50_Photo_Cards.pdf`)
- Lessons: `src/content/lessons.ts`
- Examples: illustrations in `public/examples/illustrations/`; your R50 photos in `public/examples/photos/` (register in `src/content/examples.ts`)

Routes: `/`, `/cards`, `/cards/[slug]`, `/course`.
