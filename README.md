# HOME STYLE Showroom - React + Vite

Proyecto convertido a React + Vite.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Logo

El proyecto quedó listo para recibir el logo del cliente. Para usarlo, reemplaza el bloque `HS` en:

```txt
src/components/home/Navbar.tsx
```

por una imagen importada desde `src/assets` o una imagen pública desde `public`.

Ejemplo con archivo público:

```tsx
<img src="/logo-homestyle.jpg" alt="HOME STYLE" className="h-11 w-11 rounded-full object-cover" />
```

Luego coloca el archivo en:

```txt
public/logo-homestyle.jpg
```
