# Bourbon Café — tarjeta digital

Sitio estático mobile-first para Bourbon Café, Estelí. Incluye catálogo ampliable, enlaces oficiales, selector de WhatsApp y cuentas bancarias separadas por moneda con función de copiado.

## Visualización local

Puedes abrir `index.html` directamente. Para probar todas las funciones en un contexto seguro, inicia un servidor estático desde la raíz del proyecto, por ejemplo:

```powershell
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Publicación en GitHub Pages

1. Sube los archivos a la rama `main` del repositorio.
2. En GitHub abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Selecciona la rama `main`, carpeta `/ (root)` y guarda.

Todas las rutas son relativas y funcionan bajo `automata-ni.github.io/Bourbon-Cafe/`.

## Identidad

La lámina oficial recibida se conserva sin alteraciones en `assets/images/logo/identidad-bourbon-cafe.jpeg`. El encabezado muestra la versión horizontal mediante un recorte visual en CSS, sin redibujar ni modificar el archivo original.

La fuente Homemade Sausage no fue proporcionada como archivo, por lo que la interfaz usa la alternativa legible permitida por la identidad (Aptos/Segoe UI/sans-serif).
