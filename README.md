# hive-web

Sitio del ecosistema Hive: HiveShock, HiveBuzz y los ports compatibles. Se genera solo a partir de los
**GitHub Releases** de cada repo, así que publicar una versión es lo único que hay que hacer para que la web cambie.

## Cómo se mantiene al día

```
Tag vX.Y.Z en una app ──▶ release.yml publica el Release
                              │
                              ▼
               notify-web.yml (en ese repo) ──repository_dispatch──▶ hive-web/deploy.yml
                                                                         │ lee la API de GitHub
                                                                         ▼
                                                              build estático ──▶ GitHub Pages
```

Tres capas para que nunca se vea una versión vieja:

1. **Rebuild por evento.** Cada repo avisa a `hive-web` cuando publica, edita o borra un release. El sitio se
   reconstruye y se publica en 1 o 2 minutos.
2. **Refresco en el navegador.** Al abrir una página con descargas, el navegador pregunta a GitHub por el último
   release. Si es más nuevo que el del build, cambia versión, fecha y enlaces al momento (sin esperar el redeploy).
   Usa la API pública sin token (60 consultas por hora por visitante, con caché de 10 minutos).
3. **Build programado** cada 6 horas por si algún aviso se pierde. También actualiza los contadores de descargas.

Si GitHub no responde durante un build en CI, el build falla y sigue publicada la versión anterior.
En local, sin red, se usa `src/data/snapshot.json`.

## Puesta en marcha (una sola vez)

1. **Crea el repo** `Lexharden/hive-web`, sube este proyecto a `main`.
2. **Activa Pages:** Settings → Pages → Source: *GitHub Actions*.
3. **Dominio:** en tu DNS crea `hive.yafel.dev` como `CNAME` a `lexharden.github.io`. En Settings → Pages escribe
   el dominio y activa *Enforce HTTPS*. (El archivo `public/CNAME` ya lo trae.)
   - `hiveshock.yafel.dev` aparece en el «Acerca de» de HiveShock: redirígelo con un 301 a
     `https://hive.yafel.dev/hiveshock/` desde Nginx Proxy Manager (o tu DNS si ofrece redirecciones).
     Haz lo mismo con `hivebuzz.yafel.dev` → `/hivebuzz/`.
   - ¿Otro dominio? Cambia `public/CNAME`, `public/robots.txt` y la variable `SITE_URL` del repo.
4. **Token para los avisos:** crea un *fine-grained personal access token* en GitHub:
   - Repository access: solo `Lexharden/hive-web`
   - Permissions → Contents: **Read and write** (es lo que pide `repository_dispatch`)
   - Caducidad: la máxima que acepte tu cuenta; pon un recordatorio para renovarlo.
5. En **cada repo de app, port y mod** (HiveShock-Avalonia, HiveBuzz, Shipwright-HiveShock, Shipwright-Android-HiveShock, 2ship2harkinian-HiveShock,
   Dusklight-HiveShock):
   - guarda el token como secreto `WEB_DISPATCH_TOKEN`
   - copia `integracion/notify-web.yml` en `.github/workflows/notify-web.yml`
6. Lanza *Deploy* a mano desde Actions la primera vez.

## Desarrollo local

```bash
npm install
npm run dev              # http://localhost:4321
npm run build            # genera dist/
GITHUB_TOKEN=... npm run snapshot   # actualiza el snapshot de respaldo con los releases reales
```

Requiere Node 22.23.4 o superior (ver `.nvmrc`).

## Documentación del SDK (`/docs/`)

La documentación para integrar HiveShock en un juego **no se escribe aquí**: sale del SDK, que vive en
`sdk/` del repo público [`Lexharden/HiveShock`](https://github.com/Lexharden/HiveShock/tree/main/sdk). Cada build lo lee
(como los releases), así que corregir una guía allí corrige la web en el siguiente build.

| Archivo del SDK | En la web |
| --- | --- |
| `README.md` | `/docs/` |
| `PROTOCOL.md`, `PROFILES.md` | `/docs/protocolo/`, `/docs/perfiles/` (nombres en `rootSlugs`, `src/lib/docs-paths.ts`) |
| `guias/04-port-decomp.md` | `/docs/guias/port-decomp/`: el número solo ordena el menú |
| Cualquier otro archivo (`.hpp`, `.cs`, `.py`, esquemas, `llms.txt`…) | descarga en `/sdk/<ruta>` y listado en `/docs/archivos/` |
| `llms.txt` | además en `/llms.txt` |

- **Añadir una guía:** crea `guias/11-lo-que-sea.md` en el SDK. Sale sola en el menú, con su número.
- **Enlaces:** escríbelos relativos, como en GitHub (`../PROTOCOL.md#puertos`, `../examples/cpp/hiveshock.hpp`). La
  web los convierte en páginas, descargas o enlaces al repo. `npm test` prueba esas reglas.
- **Traducir una página:** añade al SDK `guias/04-port-decomp.en.md` (o `.pt.md`). Mientras no exista, `/en/docs/…`
  muestra el original con un aviso y su canonical apunta a la versión en español. Al traducir todo un idioma, quítalo
  de `untranslated.docs` en `astro.config.mjs` para que entre al sitemap.
- **Ver cambios sin publicarlos:** `SDK_DIR=/ruta/a/HiveShock/sdk npm run dev`.
- **Copia de respaldo:** `src/data/sdk/` se usa sin red. Actualízala con `npm run sdk` (o `npm run sdk -- /ruta/al/sdk`).
  En CI, si GitHub falla, el build falla en vez de publicar la copia.

## Guía de uso (`/guia/`)

El manual de la app para streamers. A diferencia del SDK, **se escribe aquí**, en `src/content/guia/<idioma>/`:

| Archivo | En la web |
| --- | --- |
| `src/content/guia/es/index.md` | `/guia/` |
| `src/content/guia/es/regalos.md` | `/guia/regalos/` (y `/en/guia/regalos/`, `/pt/guia/regalos/`) |

Cada página empieza con:

```yaml
---
title: Regalos de TikTok        # título de la página
navTitle: Regalos               # opcional: texto más corto para el menú
description: Para buscadores y redes, máximo 200 caracteres.
section: configurar             # empezar | configurar | directo | mas (GUIDE_SECTIONS, src/lib/guide-paths.ts)
order: 3                        # posición dentro de su sección
---
```

- **Enlaces:** absolutos y sin idioma (`/guia/metas/`, `/juegos/#majoras-mask`); la web les pone `/en/` o `/pt/`.
- **Capturas:** `![Texto alternativo](../../../assets/guia/es/tiktok-regalos.webp "Pie de foto")`. Con título sale
  como figura con pie; Astro la optimiza y en la web se amplía con un clic.
- **Avisos:** como en GitHub, `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]` o `> [!CAUTION]` en la
  primera línea de una cita. **Pasos numerados grandes:** una lista ordenada dentro de `<div class="steps">` (con
  líneas en blanco alrededor). **Teclas:** `<kbd>Ctrl</kbd>+<kbd>S</kbd>`. Todo esto lo hace
  `src/lib/markdown-extras.mjs`, que vale también para el SDK.
- **Idiomas:** la guía está en `es/`, `en/` y `pt/`, con las capturas de cada idioma en `src/assets/guia/<idioma>/`.
  Una página nueva se añade en los tres con el mismo nombre de archivo (`npm test` lo exige). Los enlaces a anclas
  (`#…`) cambian con el idioma del título. Si algún día falta un idioma, pon su código en `untranslated.guia`
  (`astro.config.mjs`): se mostrará el español con un aviso y no irá al sitemap.
- `npm test` comprueba secciones, órdenes repetidos y que existan las capturas.

### Capturas de la app

Las capturas no se hacen a mano: `tools/capturas-app/` abre HiveShock sin ventana, con datos de ejemplo, y fotografía
cada pantalla. Necesita .NET 10, ImageMagick y el repo `HiveShock-Avalonia` (por defecto en `../Cs/HiveShock-Avalonia`
junto a este repo, o indícalo con `HIVESHOCK_DIR`).

```bash
tools/capturas-app/capturar.sh             # español, tema oscuro → src/assets/guia/es/
tools/capturas-app/capturar.sh en          # inglés → src/assets/guia/en/
tools/capturas-app/capturar.sh pt-BR       # portugués → src/assets/guia/pt/
HIVESHOCK_DIR=/ruta/a/HiveShock-Avalonia tools/capturas-app/capturar.sh
```

Solo guarda las capturas que alguna página usa. Para una pantalla nueva, añade su `Shot("nombre")` en
`tools/capturas-app/Program.cs` y su referencia en el Markdown. Vuelve a correrlo cuando cambie la interfaz.

## Idiomas

El sitio está en **español** (idioma principal, sin prefijo: `/juegos/`), **inglés** (`/en/juegos/`) y **portugués de
Brasil** (`/pt/juegos/`). Las rutas son las mismas en todos los idiomas para que los enlaces de las apps no se rompan.

- **Textos de las páginas:** `src/i18n/ui/es.ts` es la fuente. `en.ts` y `pt.ts` tienen las mismas claves; si falta
  una, `npm run check` falla. Los enlaces internos dentro de los textos se escriben en español (`/apoyar/`) y se
  adaptan solos al idioma.
- **Datos (apps, juegos, apoyo):** cada entrada de `src/config/site.ts` y `src/data/support.json` lleva sus textos en
  español y, opcionalmente, `i18n: { en: {…}, pt: {…} }` con los que cambian. Lo que no se traduzca se muestra en español.
- **Notas de versión:** vienen de GitHub y se muestran tal cual (en español), con un aviso en los otros idiomas.
- **Páginas:** viven en `src/pages/[...lang]/` y cada archivo genera los tres idiomas. En los componentes se usa
  `const { t, url } = useI18n(Astro)` y `href={url('/juegos/')}` para enlazar en el idioma actual.
- **Añadir un idioma:** agrégalo a `locales` y `localeMeta` en `src/i18n/config.ts`, a `astro.config.mjs` (i18n y
  sitemap), crea `src/i18n/ui/<código>.ts` copiando `en.ts`, regístralo en `src/i18n/index.ts` y añade su `i18n`
  donde quieras traducir datos.

## Dónde se cambia cada cosa

| Quiero… | Archivo |
|---|---|
| Cambiar enlaces (Discord, Ko-fi, YouTube…) | `src/config/site.ts` → `site.links` |
| Cambiar textos de una página | `src/i18n/ui/es.ts` (y su traducción en `en.ts` y `pt.ts`) |
| Cambiar textos de una app | `src/config/site.ts` → `apps` (`role`, `tagline`, `summary` y sus traducciones en `i18n`) |
| **Añadir un juego** | `src/config/site.ts` → `games`. Si tiene repo con releases, añádelo a `builds` y la descarga aparece sola |
| **Otra versión de un port** (p. ej. Android en otro repo) | Añade `{ repo, label }` a `builds` de ese juego: sale un panel más con su propia versión |
| **Añadir una app nueva** | Añádela a `apps`, copia `src/pages/[...lang]/hivebuzz/` como plantilla, añade sus textos a `src/i18n/ui/*.ts` y al menú en `Header.astro` |
| Colores y tipografía | `src/styles/global.css` (tokens al inicio) |
| Cómo se nombran los archivos de descarga | `src/lib/assets.ts` |
| Patrocinadores | `src/data/support.json` → `sponsors` (logos en `public/img/sponsors/`). Ocultos mientras `showSponsors` sea `false` en `src/config/site.ts` |
| Créditos | `src/data/credits.json` → `people` (nombre, rol, nota y 0 o más cuentas). Página `/creditos/` |
| Logo e insignias de nivel | `src/lib/brand.js`; `npm run brand` regenera los SVG de `public/brand/` |
| Qué hace el apoyo (Desarrollo, Pruebas…) | `src/data/support.json` → `work` |
| Quitar o renombrar a un donador | `src/data/donors.json` (lo demás lo llena el bot) |
| PayPal, Ko-fi, cuentas SPEI, metas y niveles | `src/data/support.json` |
| Número de efectos por juego | Se lee solo de los perfiles de HiveShock; `effects` en `site.ts` es el respaldo |
| Documentación para integrar juegos | El SDK del repo público `Lexharden/HiveShock` (ver «Documentación del SDK») |
| Guía de uso de la app | `src/content/guia/` y sus capturas con `tools/capturas-app/` (ver «Guía de uso») |
| Aviso legal | `src/i18n/ui/es.ts` → `legal.sections` (y en `en.ts`/`pt.ts`); cambia `site.legalUpdated` al editarlo |
| Licencia y crédito en directos | Las condiciones, en `legal.sections` (`licencia` y `credito`); los pasos, en `src/content/guia/*/credito.md`; los sellos, en `public/brand/hiveshock-credito-*.png` |
| Felicitación navideña | Fechas en `site.holiday` (`src/config/site.ts`); textos en `src/i18n/ui/*.ts` → `holiday`. Los nombres del árbol salen de `src/data/credits.json` y se barajan cada vez que se abre. Se abre una vez por persona, antes que nada, en la primera página que visite, y deja una franja para volver a verla |
| Ocultar las descargas de los ports | `site.showPortDownloads = false` |
| **Google Analytics 4** | Variable de repo `PUBLIC_GA_ID` (`G-XXXXXXXXXX`, Settings → Variables). Sin ella no se carga nada. Lógica en `src/scripts/analytics.ts` y `src/lib/analytics.ts`; banner en `ConsentBanner.astro` |

### Analítica

Consent Mode v2: todo arranca denegado y solo se guardan cookies si la persona acepta (`localStorage` → `hive:consent`).
Eventos: `page_view` (automático), `file_download` (app, versión, archivo), `outbound_click` (network: discord, youtube,
kofi…), `copy_clabe`, `support_cta` y `thanks_shown`. Para verlos en informes, registra `app`, `version` y `network` como
dimensiones personalizadas en GA4 y marca `file_download` como evento clave. Para probar en local:
`PUBLIC_GA_ID=G-TEST123456 npm run dev`.

### Nombres de archivo que entiende la web

La clasificación busca palabras en el nombre del archivo del release, así que mientras sigas los patrones
actuales no hay que tocar nada:

- Plataforma: `win`, `win64`, `.exe`, `.msi` → Windows · `osx`, `macos`, `.dmg` → macOS ·
  `linux`, `.AppImage`, `.deb`, `.rpm` → Linux · `android`, `.apk` → Android
- Arquitectura: `arm64` / `aarch64` o `x64` / `amd64` / `x86_64`
- Se ocultan: firmas `.sig`, `latest.json`, paquetes `-update` y `.app.tar.gz` (son para el autoactualizador)
- `SHA256SUMS.txt` aparece como enlace de verificación

- Mods de Dusklight: un `.dusk` por plataforma, con la plataforma en el nombre
  (`HiveShock-Dusklight-1.2.0-win-x64.dusk`). Un `.dusk` sin `win`/`linux`/`macos` en el nombre no se muestra.
- **El repo tiene que existir y ser público antes de añadirlo a `builds`**: en CI una respuesta 404 de GitHub hace fallar el build.
- Un juego puede tener varios `builds` (PC y Android en repos distintos). Cada uno tiene su panel, su versión y su
  refresco en vivo; el primero es el principal (tarjetas de juego). En `/releases.json` el principal conserva el id del
  juego y los demás le añaden su etiqueta (`ocarina-of-time-android`).
- El workflow que publica el release debe llamarse `Release` (o `release`) para que `notify-web.yml` lo escuche.

Una versión con guion (`v2.0.0-beta.1`) marcada como *pre-release* se muestra aparte como versión de prueba y nunca
reemplaza al botón principal.

## Para quien consuma los datos

`/releases.json` publica la última versión y archivos de cada app y port. Sirve para un bot de Discord que anuncie
versiones o para que las apps comprueben actualizaciones contra tu dominio.

## Easter eggs

Viven en `src/scripts/easter.ts` y no afectan el uso normal:

- `↑ ↑ ↓ ↓ ← → ← → B A`: enjambre de abejas y «+30 vidas»
- Escribir `iddqd`, `hesoyam` o `idkfa` en cualquier página
- Cinco clics rápidos en el logo de la portada: descarga eléctrica
- Clics en los logos de HiveShock o HiveBuzz: salen abejas; a la séptima, colmena enfadada
- Tecla `P` con la consola del inicio a la vista: pausa
- La página 404 y un mensaje para quien abre la consola del navegador

## Apoyo al descargar

Cada panel de descarga lleva una franja para apoyar y, al pulsar una descarga, se abre un agradecimiento con el botón
de donación (como mucho una vez cada 10 minutos por visitante). La descarga empieza igual aunque se cierre.

## Cómo poner a alguien en el muro (con usuario, canales y nivel)

Cada donador en `src/data/donors.json` se ve así:

```json
{
  "name": "Mint Kookie",
  "tier": "obrera",
  "since": "2026-10",
  "links": { "tiktok": "mint.kookie", "twitch": "mintkookie", "youtube": "MintKookie" }
}
```

- `tier`: `abeja` (una donación), `obrera` (apoyo cada mes) o `reina` (patrocinio). Cambia la insignia, el color y el orden.
- `links`: redes opcionales: `tiktok`, `twitch`, `youtube`, `kick`, `instagram`, `x`. Solo el usuario, sin `@` ni enlace.
- `since`: mes en que empezó a apoyar (`AAAA-MM`).

Tres formas de llenarlo:

1. **Formulario de n8n** (lo normal para PayPal y SPEI): *Acción* «Registrar donación», nombre, «Sí» en aparecer,
   nivel y los canales que te dio. En los canales puedes pegar el enlace del perfil o el @usuario: se limpian solos.
2. **Actualizar a alguien** que ya está (por ejemplo, donó por Ko-fi y luego te mandó su TikTok): mismo formulario con
   *Acción* «Actualizar datos», el mismo nombre y los canales nuevos. También sirve para cambiarle el nivel.
3. **A mano en GitHub**: abre `src/data/donors.json`, pulsa el lápiz, añade o edita la entrada y guarda (*Commit changes*).
   La web se publica sola en un par de minutos.

Para quitar a alguien: formulario con *Acción* «Quitar del muro», o borra su entrada en GitHub.
Ko-fi mensual entra solo como Obrera; Ko-fi de una vez, como Abeja.

## Donaciones y muro de donadores

```
Ko-fi ──webhook──▶ n8n «Ko-fi → Hive» ──┐
                                         ├─ repository_dispatch «donation» ─▶ donation.yml
Tú, desde el cel ─▶ n8n «Registrar donación» (formulario con contraseña) ─┘        │
                                                       scripts/add-donation.mjs ◀───┘
                                                       actualiza src/data/donors.json
                                                       y lanza deploy.yml
```

- **Ko-fi:** automático. Si la persona marcó su donación como pública, su nombre aparece en el muro.
- **PayPal y SPEI:** cuando confirmes el pago, llena el formulario de n8n (nombre, método, monto y si aceptó aparecer).
- **Qué se guarda:** solo el nombre de quien aceptó aparecer y el mes. Nunca montos por persona, correos ni mensajes.
  Con `"trackTotals": true` en `support.json` se guarda además un total general para llenar las barras de metas
  (en porcentaje). Viene apagado.
- **Filtros:** nombres con enlaces o groserías quedan como anónimos; los repetidos no se duplican; un aviso que llegue
  dos veces se ignora.

### Configurar (una vez)

1. En n8n, **importa** `integracion/n8n/kofi-a-hive.json` y `integracion/n8n/registrar-donacion.json`.
2. Crea una credencial **Header Auth**: nombre `Authorization`, valor `Bearer <token>`. Usa el mismo token
   fine-grained de `WEB_DISPATCH_TOKEN` (Contents de lectura y escritura sobre `hive-web`). Asígnala al nodo
   «Avisar a hive-web» de los dos flujos.
3. **Ko-fi:** en el nodo «Validar y preparar» pega tu *Verification Token* (Ko-fi → Settings → API → Webhooks →
   Advanced). Activa el flujo y pega en Ko-fi la URL de producción del webhook
   (`https://n8n.yafel.dev/webhook/kofi-hive`). Usa *Send test* para probar: los avisos de prueba son públicos y con
   nombre de ejemplo, así que bórralo de `donors.json` después.
4. **Formulario:** en el nodo «Formulario» crea una credencial Basic Auth con usuario y contraseña. Activa el flujo y
   guarda la URL de producción del formulario en tu teléfono.
5. Opcional: activa los nodos «Aviso en Discord» con el webhook de un canal privado para enterarte de cada donación.

La ruta `/webhook/kofi-hive` de n8n tiene que ser accesible desde internet para que Ko-fi llegue.
