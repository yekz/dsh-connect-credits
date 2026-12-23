<h1 align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/icon.svg" alt="" width="34" height="34" valign="middle">
  dsh-connect-credits
</h1>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <b>Español</b> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.bn.md">বাংলা</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ur.md">اردو</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.tr.md">Türkçe</a>
</p>

<p align="center">
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/v/dsh-connect-credits" alt="npm version"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/dm/dsh-connect-credits" alt="npm downloads"></a>
  <img src="https://img.shields.io/badge/read--only-zero%20credentials-brightgreen" alt="read-only">
  <img src="https://img.shields.io/badge/%F0%9F%A5%9A-%E9%A2%86%E9%B8%A1%E8%9B%8B%E5%85%9A%E5%A4%A7%E5%96%9C-brightgreen" alt="领鸡蛋党大喜">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-connect-credits?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-connect-credits" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-connect-credits/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

> **Resumen:** un plugin de DeepSeek Harness (DSH) que reúne en un panel plegable de la barra lateral los créditos, los créditos a punto de caducar y las cuotas de los conectores WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code y de `dsh-opencode-go`. Solo lectura: no guarda credenciales, no automatiza el inicio de sesión y no añade endpoints sin autenticación. Instalación: `dsh plugin --profile web add dsh-connect-credits -w`.

> Cuando acumulas tantos huevos gratis, lo que más fastidia no es no haber conseguido ninguno, sino haberlos recogido con tantas cuentas que ni te enteras de cuándo caducan 🧺
>
> Un plugin de DSH independiente. Reúne en la barra lateral los créditos y los créditos próximos a caducar de las cuentas de WorkBuddy, Trae, Qoder, Doubao, Qwen Work y MiniMax Code, además de la cuota de tres ventanas de dsh-opencode-go (5 horas / semanal / mensual): todo en un mismo sitio.

## Funciones destacadas

1️⃣ **Los huevos están repartidos en varios nidos, y en cada nido hay más de una cuenta** 🧺

Los créditos y los créditos a punto de caducar de cada cuenta de conector se agrupan por canal → cuenta, así que el total y lo que caduca antes se ven de un vistazo. Los plugins que no están instalados se ocultan en silencio, sin tarjetas vacías.

2️⃣ **La pérdida de verdad es que la caducidad pase desapercibida** 🥚

El panel lista, cuenta por cuenta, los créditos y los que caducan pronto; los valores cercanos al vencimiento van en naranja. Plegado, el panel se queda en una sola línea en forma de píldora; al abrirlo se ve el detalle.

3️⃣ **Los nidos con el cupo agotado avisan con antelación** ⏳

El panel lee la conclusión que ya expone el conector: límite de peticiones, saturación, cola o agotamiento, con cuenta atrás hasta el restablecimiento. La cápsula de la fila del modelo solo aparece cuando ninguna cuenta sirve de verdad.

4️⃣ **Los huevos los acumula el check-in del conector, este plugin no los consigue por ti** 🔒

Solo se leen las rutas que el conector ya expone: sin inicio de sesión propio, sin simular check-ins, sin guardar credenciales de cuenta y sin añadir endpoints sin autenticación ni registros.

5️⃣ **También puedes contar huevos desde el móvil** 📱

Con dsh-pocket-plugin y dsh-pocket-app instalados, la instantánea de créditos se sincroniza sola con la columna derecha del móvil. El plugin funciona por su cuenta y no depende de dsh-pocket.

6️⃣ **Una banda de imágenes sobre el campo de entrada** 🖼️

Las imágenes que produce la sesión se colocan sobre el campo de entrada en una fila de miniaturas de 40px; al pulsar una se abre un visor a tamaño grande dentro de la página, con paso a izquierda y derecha, y un botón las devuelve al campo de entrada. Cuando no hay imágenes, la banda no ocupa espacio. La banda se alinea con el borde interior de la tarjeta de entrada y va junto a la mascota del tema; si choca con la lista de tareas, sube sola, y los toques fuera de las miniaturas atraviesan la banda hasta la lista de sesiones que hay debajo.

7️⃣ **Mejoramos la interfaz web de DSH, sobre todo en móvil** ✨

La píldora del campo de entrada pierde el borde exterior, la barra de herramientas se compacta en pantallas estrechas, el contador de palabras se oculta en el móvil y el panel de créditos se puede arrastrar. También hemos ordenado la pantalla de la lista de modelos: el total de créditos del grupo cuelga del encabezado del proveedor, al final de cada fila de modelo se enganchan cápsulas de promoción según los datos del upstream (`限时免费`, `夜间折扣`, `Free now`), la fila seleccionada se resalta entera y las palabras clave del nombre del modelo se resaltan con su propio diccionario. Todo esto funciona tanto en el tema predeterminado como en `dsh-claude-style`: reconoce los atributos `data-dsh-claude-*` del tema de Claude y también `data-provider-id` / `data-model-id` del tema predeterminado. Los atributos vinculados al tema de Claude se reparan solos con el parche tras una actualización.

## Capturas de pantalla

**① Panel de créditos · canales y cuentas en un mismo sitio**

En la parte inferior de la barra lateral hay un panel plegable: créditos totales, créditos próximos a caducar y agrupación por canal → cuenta, con una fila por cuenta y su importe y caducidad. Plegado queda solo una línea en forma de píldora.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="Panel de créditos en la barra lateral de escritorio: total, caducidad próxima y detalle por canal y cuenta" width="100%">
</p>

**② Lista de modelos · créditos por grupo, cápsulas de promoción y resaltado de la fila actual**

A la derecha del encabezado del grupo de proveedor aparece el total de créditos de ese grupo; al final de cada fila de modelo se cuelgan las cápsulas de promoción del upstream, y la fila seleccionada se resalta entera para ver de un vistazo qué tramos son gratuitos o están rebajados.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="Lista de modelos: créditos del grupo WorkBuddy, cápsulas de gratis por tiempo limitado y descuento nocturno, y resaltado de la fila actual" width="320">
</p>

**③ Banda de imágenes y visor · ver en grande justo encima del campo de entrada**

Las imágenes de la sesión se colocan sobre el campo de entrada en una fila de miniaturas; al pulsar una se abre un visor a tamaño grande dentro de la página, con paso a izquierda y derecha, el botón de insertar la devuelve al campo de entrada y el de cerrar sale del visor. Sin imágenes, la banda no ocupa espacio.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="Banda de imágenes y visor: miniaturas sobre el campo de entrada, visor grande dentro de la página y botón de insertar en el campo de entrada" width="100%">
</p>

**Móvil · zona de créditos en la columna derecha**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="Zona de créditos en la columna derecha del móvil" width="320">
</p>

## Qué hace

Con un solo paquete, la parte inferior de la barra lateral gana un panel de créditos plegable (una sola línea en forma de píldora cuando está recogido). Al abrirlo, los datos se agrupan por canal → cuenta → créditos / próximos a caducar.

- **Origen de los datos**: las rutas de créditos de WorkBuddy, Trae, Qoder, Doubao, Qwen Work y MiniMax Code, el saldo del pool de canales de `channel-pack` y la cuota de tres ventanas de `dsh-opencode-go` (`rolling` / `weekly` / `monthly`).
- **Campos de cuota**: `GET /plugins/dsh-connect-credits/quota` entrega a la app la cuota en modo lectura; `window.__DCC_CREDITS__.goQuota` sincroniza datos con la misma forma. Si no se puede leer, el campo entero desaparece y quien consume los datos oculta esa sección en lugar de pintar un 0 falso.
- **Fuente de verdad de la configuración**: el ajuste de resaltado de palabras clave vive en `$DSH_HOME/dsh-connect-credits/keywords.json` y es común a todos los clientes. localStorage queda como caché local.
- **Banda de imágenes de la sesión**: lee los bloques de imagen de los eventos de la sesión y obtiene los bytes con el mecanismo `session.attachment` del host, sin abrir rutas HTTP propias. Deduplica por `attachmentId`, con un máximo de 30 imágenes; si choca con la lista de tareas, la banda sube sola. La banda solo capta los clics sobre las miniaturas; el resto de su superficie deja pasar el toque hasta la lista de sesiones que hay debajo.

Los ganchos de cada cambio de estilo están en [docs/DETAIL.md](docs/DETAIL.md). La lista de plugins compatibles y dependencias está en la sección siguiente.

## Compatibilidad y dependencias de plugins

El plugin no genera datos ni dibuja la interfaz del host. Los plugins de abajo aportan los datos o los ganchos de interfaz. Si falta una dependencia, todo degrada igual: se oculta en silencio, sin errores, sin tarjetas vacías y sin ceros falsos.

**Las tres funciones de la lista de modelos funcionan tanto en el tema predeterminado como en `dsh-claude-style`.** Las cápsulas de promoción, los créditos del encabezado de grupo del proveedor y el resaltado de palabras clave en el nombre del modelo reconocen dos DOM: los elementos de fila de `dsh-claude-style` llevan `data-dsh-claude-provider` / `data-dsh-claude-model` (los añade en ejecución el parche de tema de este plugin y se autorreparan tras actualizar el tema); en el tema predeterminado, el nodo del nombre dentro de la fila ya trae `data-provider-id` / `data-model-id` y el encabezado del grupo es `[data-menu-group-heading]`, sin necesidad de parche. Si no está ninguno de los dos DOM, no se dibuja nada, tampoco insignias vacías. **El resto de los hacks de estilo** (plegar el contador de palabras de la barra de estadísticas de sesión, recolorear el punto de ejecución, etc.) siguen inyectándose solo con `dsh-claude-style` activo. Al cambiar de tema se limpian los estilos inyectados y las cápsulas y resaltados del ciclo anterior.

### Origen de créditos y cuotas

| Plugin | Qué aporta | Qué lee este plugin |
| --- | --- | --- |
| `dsh-connect-workbuddy` | Créditos de la cuenta | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` o `global`), con créditos, caducidad próxima, promociones y sondeo de límite de peticiones |
| `dsh-connect-trae` | Créditos de la cuenta | `GET /plugins/dsh-connect-trae/usage` (`region=cn` o `ai`); la versión internacional va por suscripción y la columna de créditos muestra `—` |
| `dsh-connect-qoder` | Créditos de la cuenta | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` o `global`) |
| `dsh-connect-doubao` | Cuota de una sola cuenta | `GET /plugins/dsh-connect-doubao/quota`; `available` cuenta como créditos y `resetsAt` va al aviso de restablecimiento |
| `dsh-qwenwork-connect` | Créditos de los dos sitios, nacional e internacional | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`; `remaining` cuenta como créditos y `nickname`/`account` como nombre de cuenta |
| `dsh-connect-minimaxcode` | Saldo de una sola cuenta de MiniMax Code | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total` cuenta como créditos, `expiring` (en 3 días) como próximos a caducar, y la cifra de 30 días y `nextExpiryAtMs` alimentan el aviso |
| `dsh-opencode-go` | Cuota cíclica de tres ventanas | Solo lectura de `rolling` / `weekly` / `monthly`, no se suma al pool de créditos; si falta una ventana no se dibuja el bloque |
| `our-free-model` | Canales de modelos gratuitos | Lee el saldo del pool de canales por RPC de `channel-pack`, agrupado por `ofm:<id>` |

### Ganchos de estilo de la interfaz

| Plugin | Señal de la que depende | Qué cambia este plugin |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | Cápsulas de promoción en las filas de modelo, insignia de créditos en el encabezado de grupo, resaltado de palabras clave en el nombre del modelo, plegado del contador de palabras de la barra de estadísticas de sesión, interlineado de dos líneas del área de entrada y punto de ejecución con el color del tema |
| `dsh-armory` | Nodo `.dsh-mcp-*` o clave de nivel de la entrada | Recoge el botón flotante `.dsh-mcp-fab` de la esquina inferior derecha; si el nivel `fab` es la única entrada, no se recoge |
| `dsh-task-progress` | `.dtp-overlay` | Sube la banda de imágenes cuando choca con la lista de tareas |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | Estilos exclusivos del marco móvil, sin efecto en escritorio |
| `dsh-mobile-plugin` | Bloques de imagen de los eventos de sesión | La banda toma los bytes de los adjuntos con su mismo criterio, sin abrir rutas propias |

### Coordinación con el móvil

| Plugin | Qué aporta |
| --- | --- |
| `dsh-pocket-plugin` | Agrega en el lado Node la instantánea de créditos para que la app la muestre en la columna derecha |
| `dsh-pocket-app` | La app móvil, que muestra los créditos y cuotas sincronizados |

## Instalación

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## En combinación con dsh-pocket

El plugin funciona por su cuenta y no depende de dsh-pocket. Si además están instalados [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) y [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app): este repositorio expone los campos de cuota mediante `GET /plugins/dsh-connect-credits/quota` y `window.__DCC_CREDITS__.goQuota`, y dsh-pocket-plugin agrega aparte, en el lado Node, la instantánea de créditos que la app muestra en la columna derecha. Los tres repositorios comparten el mismo contrato de campos de cuota.

## Requisitos de seguridad

Los datos de créditos vienen de rutas de conectores en los que el usuario ya ha iniciado sesión. El plugin no guarda credenciales de cuenta ni añade endpoints sin autenticación; el plano de datos de créditos no registra logs (sí hay log de ejecución para la reproducción de los parches de tema y los avisos de fallo).

## Repositorios relacionados

| Repositorio | De qué se encarga |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | La carcasa de escritorio en Tauri y la carcasa nativa de Android |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | Plugin de host de DSH: página de ajustes de acceso móvil, proxy local y tres vías de conexión |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Servidor relay propio |
| dsh-connect-credits (este repositorio) | El plugin de créditos y de estilos de la interfaz |

## Licencia

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).