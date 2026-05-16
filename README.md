
# VetCura Medical — Site clinică veterinară

Site one-page, optimizat Mobile-First pentru prezentarea clinicii VetCura Medical.

Utilizare

- Deschide `index.html` în browser.
- Folosește Tailwind CSS prin CDN; nu este necesar build local.

Fișiere

- `index.html` — pagina principală (RO)
- `script.js` — funcționalități frontend: meniu mobil și prelucrare formular
- `logovet.png` — sigla clinicii afișată în antet și în secțiunea hero

Design

- Layout inspirat de site-uri moderne de clinică veterinară (antet cu bară de contacte, hero cu imagine, secțiuni echipă și testimoniale).
- Mobile-first și optimizat pentru atingere (buton minim 48px înălțime).

Publicare pe GitHub + Fly.io

1) Pregătire locală (din dosarul proiectului `d:\Proiecte\provetCare`):

```powershell
# inițializează repo local
git init
git add .
git commit -m "Initial: VetCura Medical demo"
```

2) Creează repo pe GitHub și împinge:

```bash
# folosind GitHub CLI (recomandat)
gh repo create vetcura-demo --public --source=. --remote=origin --push
# sau, manual:
git remote add origin https://github.com/USERNAME/vetcura-demo.git
git branch -M main
git push -u origin main
```

3) Deploy pe Fly

Instalează `flyctl` și autentifică-te (`flyctl auth login`). Apoi rulează:

```bash
# lansează aplicația (în directorul proiectului)
flyctl launch --name vetcura-demo --image dockerfile --port 80 --no-deploy
# sau dacă vrei să creezi interactiv: flyctl launch

# construiește și trimite imaginea
flyctl deploy
```

Fișiere incluse pentru deploy:

- `Dockerfile` — container Caddy pentru servirea fișierelor statice
- `Caddyfile` — configurare server static
- `fly.toml.sample` — exemplu de configurare Fly; `flyctl launch` va crea `fly.toml` real

Note

- `flyctl launch` poate crea `fly.toml` automat; poți edita `app` în `fly.toml` înainte de `flyctl deploy`.
- Dacă folosești GitHub Actions sau CI, poți configura deploy automat la push.


Observații

- Formularul de contact este gestionat local pentru demo; dacă dorești integrare reală, pot adăuga backend sau endpoint API.
- Butonul WhatsApp deschide `https://wa.me` cu un mesaj precompletat.
