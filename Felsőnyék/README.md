# Hunting Homepage

A small demo React + Vite + Tailwind landing page for a hunting app.

Quick start

1. Install Node 18+ and npm
2. In the project folder run:

   npm install
   npm run dev

This will start the dev server at http://localhost:5173

What's included

- Vite + React
- Tailwind CSS
- Többoldalas felépítés (React Router)
- Hírek adatstruktúra a `src/data/news.js` fájlban

## Hírek manuális frissítése

1. **Kép feltöltése**  
   Tegyél be egy új képet a `public/assets` mappába (pl. `2025-tavasz.jpg`). A fájlnév legyen ékezet nélkül.

2. **Hír felvétele**  
   Nyisd meg a `src/data/news.js` fájlt, és másold le az egyik meglévő objektumot. Példa:
   ```js
   {
     id: '2025-tavaszi-kirandulas',
     title: 'Tavaszi kirándulás beszámoló',
     date: '2025-03-28',
     image: '/assets/2025-tavasz.jpg',
     imageAlt: 'A társaság tavaszi kirándulása',
     summary: 'Rövid leírás a programról...'
   }
   ```
   - `id`: egyedi, ékezet nélküli azonosító (kisebb betűk, kötőjel).
   - `date`: ISO formátum (`YYYY-MM-DD`), ez alapján sorba rendeződik a lista.
   - `image`: a `public/assets` alatti kép elérési útja `/assets/...`.
   - `summary`: max néhány soros szöveg jelenik meg a kártyán.

3. **Build + deploy**  
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

Az oldal automatikusan időrendbe rendezi a bejegyzéseket, és a schema.org `NewsArticle` adatok a statikus listából készülnek.
