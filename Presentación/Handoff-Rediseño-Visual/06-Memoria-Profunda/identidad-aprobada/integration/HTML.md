# Integración en la webapp actual

Los ejemplos suponen una página de `explorations/webapp/` y los activos en `explorations/brand/zmd-mobility/v1/`. Ajustar la base si el empaquetado cambia. Usar rutas del proyecto, nunca rutas `/Users/...` en el HTML servido.

## Cabecera

```html
<link rel="stylesheet" href="../brand/zmd-mobility/v1/integration/brand.css">

<a class="zmd-brand" href="./index.html" aria-label="ZMD Mobility, inicio">
  <img
    class="zmd-brand__logo"
    src="../brand/zmd-mobility/v1/svg/logo.svg"
    width="272"
    height="64"
    alt=""
  >
</a>
```

El CSS lo muestra a 204 × 48 px; los atributos conservan la proporción y reservan espacio. El enlace aporta el nombre accesible y la imagen usa `alt=""` para evitar una repetición. Conservar el destino real de Inicio y la restauración del contexto de la aplicación.

En un fondo oscuro, cambiar el archivo a `logo-inverse.svg`. Si la aplicación permite elegir el tema, vincular la variante a ese estado real. No deducir el fondo del componente sólo desde el modo oscuro del sistema.

## Barra lateral

```html
<a class="zmd-brand zmd-brand--symbol" href="./index.html" aria-label="ZMD Mobility, inicio">
  <img
    class="zmd-brand__symbol"
    src="../brand/zmd-mobility/v1/svg/symbol.svg"
    width="96"
    height="96"
    alt=""
  >
</a>
```

El símbolo se dibuja a 32 × 32 dentro de un enlace de 48 × 48. Sobre noche, usar `symbol-mint.svg`. No ampliar la sidebar ni desplazar el avatar inferior para acomodar el nombre completo.

Si ya existe «ZMD Mobility» visible junto al símbolo, la imagen puede ser decorativa (`alt=""`). Si se muestra una marca sola que no es enlace, usar `alt="ZMD Mobility"`.

## Favicons y marcador Apple

```html
<link rel="icon" href="../brand/zmd-mobility/v1/icons/favicon.ico" type="image/x-icon" sizes="16x16 32x32 48x48">
<link rel="icon" href="../brand/zmd-mobility/v1/icons/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="../brand/zmd-mobility/v1/icons/apple-touch-icon.png" sizes="180x180">
```

Reemplazar entradas vacías como `href="data:,"`; no acumular favicons antiguos. Comprobar también rutas anidadas y el prefijo de despliegue. El favicon SVG es autónomo y adapta su color para fondos claros/oscuros.

## Módulos JS

```js
import { ZMD_BRAND } from "../brand/zmd-mobility/v1/integration/brand-assets.js";

brandImage.src = isDarkSurface ? ZMD_BRAND.logoInverse : ZMD_BRAND.logo;
```

Este módulo sólo resuelve URLs. No añade listeners, librerías ni estados de interfaz.

## Qué verificar al integrar

- Inicio, Plan y navegación: logo correcto sin repetición accidental del nombre.
- Cabecera a 204 × 48 y 170 × 40; sidebar con símbolo dentro del ancho actual.
- Claro y oscuro; teclado y nombre accesible del enlace.
- Favicon, Apple touch e iconos: URLs válidas, MIME y dimensiones correctos.
- Móvil: sin desbordes ni distorsión. Evitar `width` y `height` CSS incompatibles.
- El símbolo no sustituye los indicadores reales de SOC, botones del plan ni colores de vehículos.
- Conservar navegación, estado, cámara, perfil y archivos de exploraciones históricas.
