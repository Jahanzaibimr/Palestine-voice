# Palestine Voice — Demand a Ceasefire

A professional Next.js web app to email world leaders demanding an immediate ceasefire in Gaza.

## Features
- 4 countries: USA, UK, Pakistan, Saudi Arabia
- Pre-written email templates in English & Urdu (RTL)
- One-click copy or open in mail app
- Dark, editorial design with Palestinian flag colors
- Fully responsive (mobile + desktop)

---

## Deploy to Vercel (3 steps)

### Step 1 — GitHub par upload karein
1. GitHub.com par naya repository banayein: `palestine-voice`
2. Is folder ki saari files upload karein

### Step 2 — Vercel se connect karein
1. [vercel.com](https://vercel.com) par jao
2. "New Project" → apna GitHub repo select karein
3. Framework: **Next.js** (auto-detect hoga)
4. "Deploy" click karein

### Step 3 — Live!
Vercel automatically ek URL dega jaise:
`https://palestine-voice.vercel.app`

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
palestine-voice/
├── app/
│   ├── layout.tsx       # Root layout + metadata
│   ├── page.tsx         # Main page
│   └── globals.css      # Global styles + fonts
├── components/
│   ├── CountryCard.tsx      # Country selection button
│   ├── PoliticianCard.tsx   # Politician selection button
│   ├── EmailPreview.tsx     # Email display + copy/send
│   └── StatsBanner.tsx      # Stats at top
├── lib/
│   ├── data.ts          # Politicians data
│   └── emails.ts        # Email templates (EN + UR)
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Customization

- **Politicians add karein**: `lib/data.ts` file mein politician objects add karein
- **Naye countries add karein**: `lib/data.ts` mein `countries` array mein nayi entry add karein
- **Email template change karein**: `lib/emails.ts` mein text edit karein
