---
title: Instalar HiveShock
navTitle: Instalar
description: Cómo descargar, instalar y abrir HiveShock en Windows, macOS, Linux y Android, y cómo comprobar que la descarga está completa.
section: empezar
order: 2
---

HiveShock es gratis y no necesita instalador en Windows ni en Linux: se descomprime y se abre. Todas las versiones están en [Descargas](/descargas/).

## Windows

<div class="steps">

1. Descarga el **zip completo** de Windows desde [Descargas](/descargas/).
2. Descomprímelo en una carpeta tuya, por ejemplo `Documentos\HiveShock`. Evita `Archivos de programa`, que necesita permisos de administrador para escribir.
3. Abre `HiveShock.exe`.

</div>

> [!NOTE]
> Si Windows muestra «Windows protegió su PC» o «aplicación no reconocida», pulsa **Más información** y luego **Ejecutar de todas formas**. Pasa con los programas nuevos que aún no tienen firma de pago.

> [!IMPORTANT]
> Si tu juego se ejecuta **como administrador**, HiveShock también debe abrirse como administrador para poder [enviarle teclas](/guia/teclas/). Para los efectos normales no hace falta.

## macOS

<div class="steps">

1. Descarga el **DMG** de macOS.
2. Ábrelo y arrastra HiveShock a **Aplicaciones**.
3. La primera vez, haz **clic derecho → Abrir** sobre la app y confirma.

</div>

En macOS Tahoe, si no aparece la opción de abrir: **Ajustes del Sistema → Privacidad y seguridad**, baja hasta el aviso de HiveShock y pulsa **Abrir de todos modos**.

## Linux

Descomprime el zip de Linux y, desde una terminal en esa carpeta:

```bash
chmod +x HiveShock
./HiveShock
```

> [!NOTE]
> En Linux funciona todo lo del directo (TikTok, Twitch, efectos, metas y overlays). Lo que depende de Windows no está disponible: las [macros de teclado](/guia/teclas/) y el efecto «Reiniciar el equipo» de [Moderación](/guia/moderacion/#reiniciar-el-equipo).

## Android

<div class="steps">

1. Descarga el **APK** en el teléfono.
2. Ábrelo. Android te pedirá permitir instalar apps de **fuentes desconocidas** para tu navegador o gestor de archivos: acéptalo.
3. Instala y abre HiveShock.

</div>

La app de Android tiene su propia página: [HiveShock en Android](/guia/android/).

## Primera vez que lo abres

Lo primero que verás es el selector de idioma: **Español**, **English** o **Português (Brasil)**. Lo puedes cambiar después en [Preferencias](/guia/preferencias-y-datos/#preferencias).

![Selector de idioma al abrir HiveShock por primera vez](../../../assets/guia/es/dialogo-idioma.webp "El idioma se elige al primer arranque y se cambia cuando quieras.")

Después empieza un **tutorial guiado de 20 pasos** que recorre toda la ventana. Puedes saltarlo y verlo cuando quieras. Lo explicamos en [La ventana](/guia/la-ventana/#el-tutorial).

## Actualizar a una versión nueva

Lo más cómodo es dejar que HiveShock se actualice solo desde la página [Actualizaciones](/guia/actualizaciones/). Si prefieres hacerlo a mano en Windows o Linux:

- Descarga el archivo que termina en **`-update.zip`** y descomprímelo **encima** de tu carpeta de HiveShock.
- **No** descomprimas el zip completo encima de una instalación que ya usas: trae perfiles de serie que pisarían los tuyos.

En Android, instala el APK nuevo encima del anterior; no hace falta desinstalar.

Tus perfiles, regalos, comandos, metas y credenciales se conservan al actualizar. Más detalles en [Tus datos](/guia/preferencias-y-datos/#tus-datos).

## Comprobar la descarga (opcional)

Cada versión publica un archivo `SHA256SUMS.txt` con la huella de cada archivo. Sirve para confirmar que la descarga llegó completa y sin cambios:

```bash
# Windows (PowerShell)
Get-FileHash .\HiveShock-*.zip -Algorithm SHA256

# macOS / Linux
shasum -a 256 HiveShock-*
```

Compara el resultado con la línea de ese archivo en `SHA256SUMS.txt`: deben coincidir.
