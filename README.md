# Murugan Wood Sculpture

A responsive React + Vite business website starter.

## Run locally
```powershell
npm install
npm run dev
```

## Production build
```powershell
npm run build
```

## Add your original images
Copy the supplied files into `public/images/` using these exact filenames:
- `logo.png`
- `artisan.png`
- `product-01.jpg` through `product-13.jpg`

The app references these paths without editing the source images. If your originals have different extensions, update only the paths in `src/data/products.js` and `src/components/Navbar.jsx` / `Footer.jsx`.

## Deploy
Push the project to GitHub, then import the repository into Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
