# S13 - Visión por computadora integrada a IoT

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un termómetro no sabe si un animal entró a la parcela, ni si hay escarcha sobre las hojas. Una cámara sí puede verlo, siempre que alguien le enseñe a mirar. Hoy entenderás cómo "ve" una red neuronal, conectarás una cámara con inteligencia artificial a tu sistema IoT y descubrirás por qué un modelo que acierta en la ciudad puede fallar en el altiplano.

### 1.2 Índice

1. Fundamentos de visión por computadora y redes neuronales convolucionales (CNN).
2. Aplicaciones en monitoreo, seguridad y análisis de imágenes.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Integrar** un detector de objetos basado en una CNN a tu sistema IoT, **evaluar** sus límites en tu contexto **y leer críticamente** un reporte de viabilidad de patente.

### 1.4 Producto de sesión

- `conecta-cam` versión 0.1: página web que usa la cámara del celular o de la laptop, detecta objetos con `TensorFlow.js` y `COCO-SSD`, y publica en el broker solo la etiqueta, nunca la imagen.
- `conecta-web` versión 0.5: muestra la última detección.
- Lectura crítica del reporte de viabilidad del Programa Patenta.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lleva un celular con cámara o la laptop con webcam. En HiveMQ Cloud crea la credencial `camara`, con permiso para publicar en `<prefijo>/conecta-cam/#`. Si tu equipo ya recibió el reporte de viabilidad del Programa Patenta, tráelo. | LeCun et al. (2015). |
| Clase presencial | Caso de la cámara confundida, cómo ve una CNN, aplicaciones, montaje de `conecta-cam` y lectura del reporte de viabilidad. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Prueba de aciertos y errores del detector; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la cámara que veía ovejas

Un equipo instaló una cámara con un detector de objetos ya entrenado, descargado de internet, para avisar cuando entran animales a la parcela. Estas son seis capturas con lo que dijo el modelo. Toca cada una para ver qué había en realidad (Figura 1).

**Figura 1. Lo que dijo el modelo y lo que había**

<div class="cx-figura">
<div class="cx-galeria">
<div class="cx-foto cx-noche cx-error"><div class="cx-escena">🦙</div><span class="cx-etiqueta">oveja 62 %</span><span class="cx-hora">02:14</span><div class="cx-real"><span><b>Era una alpaca.</b> El modelo no conoce la clase "alpaca": la confunde con lo más parecido que aprendió.</span></div></div>
<div class="cx-foto cx-dia cx-bien"><div class="cx-escena">🧑‍🌾</div><span class="cx-etiqueta">persona 94 %</span><span class="cx-hora">07:40</span><div class="cx-real"><span><b>Correcto:</b> el productor. Hay millones de fotos de personas en sus datos de entrenamiento.</span></div></div>
<div class="cx-foto cx-noche cx-error"><div class="cx-escena">🧥</div><span class="cx-etiqueta">persona 71 %</span><span class="cx-hora">03:02</span><div class="cx-real"><span><b>Falsa alarma:</b> un poncho colgado en el cerco. De noche, en gris, la forma engaña.</span></div></div>
<div class="cx-foto cx-noche cx-error"><div class="cx-escena" style="font-size:1.1rem">🐇</div><span class="cx-etiqueta">sin detección</span><span class="cx-hora">04:25</span><div class="cx-real"><span><b>No vio a la vizcacha:</b> pequeña y lejos, ocupa muy pocos píxeles.</span></div></div>
<div class="cx-foto cx-dia cx-bien"><div class="cx-escena">🐕</div><span class="cx-etiqueta">perro 88 %</span><span class="cx-hora">11:15</span><div class="cx-real"><span><b>Correcto:</b> el perro pastor.</span></div></div>
<div class="cx-foto cx-dia cx-error"><div class="cx-escena">🌱❄️</div><span class="cx-etiqueta">planta en maceta 40 %</span><span class="cx-hora">05:50</span><div class="cx-real"><span><b>No vio lo importante:</b> escarcha sobre las hojas. Nadie le enseñó qué es la escarcha.</span></div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Caso ilustrativo, elaborado para explicar el tema. Las etiquetas corresponden a clases reales del conjunto COCO (Lin et al., 2014).</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Qué sensor de tu kit podría detectar que algo se mueve, y qué no puede decirte de eso?

**Comprensión**

1. ¿Por qué el modelo llamó "oveja" a la alpaca?
2. ¿Qué necesitaría el modelo para reconocer escarcha sobre las hojas?

### 1.7 Ubicación en el curso

- Unidad: U3 - Aplicaciones y seguridad en Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Avance del producto en esta sesión: cámara con detección integrada al sistema; inicio del documento técnico a partir del reporte de viabilidad.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S11</span></div><div class="cx-txt"><b>Datos que predicen</b>Modelo con el dataset propio; partes de una patente.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S12</span></div><div class="cx-txt"><b>Tiempo real en el borde</b>Eventos detectados en la ESP32; reivindicaciones.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S13</span></div><div class="cx-txt"><b>Visión por computadora</b>Cámara que detecta; reporte de viabilidad.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S14</span></div><div class="cx-txt"><b>Normativa, ética e impacto</b>Mesa redonda; documento técnico completo.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S15</span></div><div class="cx-txt"><b>Aplicación funcional, póster y borrador de patente</b>Producto de la Unidad 3 y del curso.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. La imagen se queda; la etiqueta viaja**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 200" role="img" aria-label="La cámara del celular entrega la imagen al modelo en el mismo navegador; solo la etiqueta viaja al broker y al dashboard">
<path id="cx-s13-a" class="cx-ruta" d="M90,90 H300"/>
<path id="cx-s13-b" class="cx-ruta" d="M300,90 H540 H760"/>
<text class="cx-etq" x="195" y="78" font-size="13" text-anchor="middle">imagen</text>
<text class="cx-etq" x="420" y="78" font-size="13" text-anchor="middle">"perro 88 %"</text>
<text class="cx-etq" x="650" y="78" font-size="13" text-anchor="middle">retenida</text>
<rect x="20" y="50" width="350" height="84" rx="10" fill="none" stroke="#2e7d32" stroke-width="2" stroke-dasharray="6 4"/>
<text x="195" y="152" font-size="12" text-anchor="middle" fill="#2e7d32">mismo dispositivo: celular o laptop</text>
<circle class="cx-paquete" r="9" style="fill:#90a4ae"><animateMotion dur="2s" repeatCount="indefinite"><mpath href="#cx-s13-a"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="3s" repeatCount="indefinite"><mpath href="#cx-s13-b"/></animateMotion></circle>
<g transform="translate(90,90)"><g class="cx-nodo" data-orden="1" data-tit="Cámara" data-info="La del celular o la webcam. También podría ser una ESP32-CAM con un modelo pequeño."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📷</text><text class="cx-tit" y="19" text-anchor="middle">Cámara</text></g></g>
<g transform="translate(300,90)"><g class="cx-nodo" data-orden="2" data-tit="CNN en el navegador" data-info="COCO-SSD, una CNN ya entrenada con 80 clases de objetos, corre con TensorFlow.js en el mismo celular: es procesamiento en el borde."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🧠</text><text class="cx-tit" y="19" text-anchor="middle">Detector</text></g></g>
<g transform="translate(540,90)"><g class="cx-nodo" data-orden="3" data-tit="Broker privado" data-info="Recibe solo la etiqueta y la confianza, con la credencial camara. Ninguna foto viaja por la red."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🏰</text><text class="cx-tit" y="19" text-anchor="middle">Broker</text></g></g>
<g transform="translate(760,90)"><g class="cx-nodo" data-orden="4" data-tit="conecta-web v0.5" data-info="Muestra la última detección junto a los sensores, la predicción y el riego."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📊</text><text class="cx-tit" y="19" text-anchor="middle">Dashboard</text></g></g>
</svg>
<div class="cx-leyenda">El punto gris es la imagen: nunca sale del dispositivo. Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: la cámara y su modelo forman un sensor inteligente. Al broker solo llega lo que se necesita, lo que ahorra datos y protege la privacidad.

### 2.2 Fundamentos de visión por computadora y redes neuronales convolucionales (CNN)

Para una computadora, una imagen es una **cuadrícula de números**: cada píxel indica cuánta luz hay en ese punto. La **visión por computadora** busca extraer significado de esa cuadrícula.

La herramienta clave es la **convolución**: un **filtro** pequeño, por ejemplo de 3 × 3, recorre la imagen. En cada posición multiplica los píxeles por sus números y suma. Donde la suma es grande, el filtro encontró lo que busca. Recorre la imagen paso a paso (Figura 4).

**Figura 4. Un filtro que busca bordes verticales**

<div class="cx-figura cx-conv" data-img="0001000,0001000,0001000,1111111,0001000,0001000,0001000" data-filtro="-1,0,1;-1,0,1;-1,0,1">
<div class="cx-tres">
<div>Imagen (un poste con su travesaño)<div class="cx-img"></div></div>
<div class="cx-op">✱</div>
<div>Filtro<div class="cx-ker"></div></div>
<div class="cx-op">=</div>
<div>Mapa de rasgos<div class="cx-mapa"></div></div>
</div>
<div class="cx-leyenda">Blanco = 1 (claro), gris oscuro = 0. Pulsa <b>▶ Recorrer la imagen</b>.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Recorrer la imagen</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
<div class="cx-nota"><i>Nota.</i> Elaboración propia. Azul: borde de oscuro a claro; rojo: de claro a oscuro. El travesaño horizontal da 0: este filtro no lo ve. Una CNN aprende cientos de filtros como este.</div>
</div>

Una **red neuronal convolucional** (CNN, *Convolutional Neural Network*) apila muchas capas de filtros. Nadie los escribe a mano: la red los **aprende** de miles de imágenes etiquetadas. Cada capa combina lo que encontró la anterior (Figura 5).

**Figura 5. Lo que encuentra cada capa de una CNN**

<div class="cx-figura cx-escalonado">
<div class="cx-cadena">
<div class="cx-eslabon cx-a" style="--i:0"><span class="cx-emoji">🖼️</span><b>Imagen</b>Cuadrícula de píxeles.</div>
<div class="cx-flecha cx-a" style="--i:1">→</div>
<div class="cx-eslabon cx-a" style="--i:1"><span class="cx-emoji">📐</span><b>Primeras capas</b>Bordes y manchas de color.</div>
<div class="cx-flecha cx-a" style="--i:2">→</div>
<div class="cx-eslabon cx-a" style="--i:2"><span class="cx-emoji">🔷</span><b>Capas medias</b>Texturas y formas: lana, patas, orejas.</div>
<div class="cx-flecha cx-a" style="--i:3">→</div>
<div class="cx-eslabon cx-a" style="--i:3"><span class="cx-emoji">🦙</span><b>Capas finales</b>Partes que forman un objeto.</div>
<div class="cx-flecha cx-a" style="--i:4">→</div>
<div class="cx-eslabon cx-a" style="--i:4"><span class="cx-emoji">🏷️</span><b>Salida</b>"oveja 62 %": solo entre las clases que conoce.</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Adaptado de LeCun et al. (2015).</div>
</div>

Por eso falló la cámara del caso: un modelo solo puede responder con las clases con que fue entrenado, y se equivoca más con imágenes distintas de las que vio (de noche, en el altiplano, con animales que no conoce). La solución habitual es el **aprendizaje por transferencia** (*transfer learning*): partir de una CNN ya entrenada y reentrenar solo sus últimas capas con unos cientos de fotos propias, por ejemplo, de hojas con y sin escarcha.

### 2.3 Aplicaciones en monitoreo, seguridad y análisis de imágenes

**Tabla 2. Qué puede hacer una cámara inteligente**

| Tarea | Qué entrega | Monitoreo | Seguridad | Análisis de imágenes |
|---|---|---|---|---|
| Clasificación de imagen | Una etiqueta para toda la imagen. | ¿Hay escarcha en esta hoja? | ¿Hay alguien en la entrada? | ¿Esta papa tiene rancha? |
| Detección de objetos | Cajas con etiqueta y confianza. | Contar alpacas que entran al corral. | Detectar personas en la zona del reservorio. | Contar frutos maduros. |
| Segmentación | Cada píxel con su clase. | Porcentaje de cultivo dañado por la helada. | Separar persona y fondo. | Medir el área de una plaga. |

*Nota.* Elaboración propia.

**Dónde corre el modelo.** En una `ESP32-CAM`, solo modelos muy pequeños y de pocas clases; en un celular o una laptop, detectores como `COCO-SSD` a varias imágenes por segundo; en la nube, modelos grandes, a costa de enviar las imágenes. Cuanto más cerca de la cámara, menos datos viajan y más se protege la privacidad: lo retomarás en la S14.

**Pon a prueba la idea.** ¿Qué tarea necesitas?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Clasificación|Detección|Segmentación" data-resp="Detección"><div class="cx-enun">1. Contar cuántas vicuñas cruzan el cerco en una noche.</div><div class="cx-fb">Hay que ubicar y contar cada una: detección.</div></div>
<div class="cx-preg" data-ops="Clasificación|Detección|Segmentación" data-resp="Segmentación"><div class="cx-enun">2. Medir qué porcentaje de la parcela quedó quemado por la helada.</div><div class="cx-fb">Hay que saber la clase de cada píxel: segmentación.</div></div>
<div class="cx-preg" data-ops="Clasificación|Detección|Segmentación" data-resp="Clasificación"><div class="cx-enun">3. Decidir si la foto de una hoja muestra escarcha o no.</div><div class="cx-fb">Una etiqueta para toda la imagen: clasificación.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Demostrar un sistema de visión por computadora aplicado a un entorno IoT y leer críticamente el reporte de viabilidad del Programa Patenta (Producto de la sesión en 1.4).

**Propósito de la actividad:** que tu sistema sume una cámara como sensor inteligente, conociendo con datos dónde acierta y dónde se equivoca.

**Orientaciones metodológicas:** en equipo. Un integrante monta `conecta-cam`, otro actualiza el dashboard y el tercero prepara la prueba de aciertos y errores. Los últimos 25 minutos, todo el equipo lee el reporte de viabilidad.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Montar la cámara con el detector.
- **3.3** Publicar solo la detección.
- **3.4** Medir aciertos y errores.
- **3.5** Leer críticamente el reporte de viabilidad.

### 3.1 Verificar el punto de partida

- El dashboard de la S11 está publicado en GitHub Pages, que usa `https`. El navegador solo da acceso a la cámara en páginas `https` o en `localhost`.
- La credencial `camara` existe en HiveMQ Cloud.

**Producto del paso:** los dos requisitos cumplidos.

### 3.2 Montar la cámara con el detector

En el repositorio de `conecta-web`, crea `cam/index.html`:

```html title="cam/index.html"
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>conecta-cam</title>
  <script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs"></script>
  <script src="https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd"></script>
  <script src="https://unpkg.com/mqtt/dist/mqtt.min.js"></script>
</head>
<body>
  <h1>conecta-cam</h1>
  <p id="estado">Cargando modelo…</p>
  <video id="video" autoplay playsinline muted hidden></video>
  <canvas id="lienzo" style="max-width:100%"></canvas>
  <script>
    const PREFIJO = "upeu271/equipo07";
    const HOST = "abc123.s1.eu.hivemq.cloud";
    const INTERES = ["person", "dog", "cat", "sheep", "cow", "horse", "bird"];
    const UMBRAL = 0.6;                                   // confianza mínima para avisar
    const video = document.getElementById("video");
    const lienzo = document.getElementById("lienzo");
    const ctx = lienzo.getContext("2d");
    const estado = document.getElementById("estado");

    function dibujar(detecciones) {
      lienzo.width = video.videoWidth;
      lienzo.height = video.videoHeight;
      ctx.drawImage(video, 0, 0);
      ctx.lineWidth = 3;
      ctx.font = "18px sans-serif";
      detecciones.forEach(d => {
        const [x, y, w, h] = d.bbox;
        ctx.strokeStyle = ctx.fillStyle = d.score >= UMBRAL ? "#f9a825" : "#9e9e9e";
        ctx.strokeRect(x, y, w, h);
        ctx.fillText(`${d.class} ${Math.round(d.score * 100)} %`, x + 4, y + 20);
      });
    }

    async function iniciar() {
      const modelo = await cocoSsd.load();
      video.srcObject = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      await new Promise(listo => video.onloadeddata = listo);
      estado.textContent = "Mirando…";
      async function mirar() {
        const detecciones = await modelo.detect(video);
        dibujar(detecciones);
        avisar(detecciones);                              // paso 3.3
        setTimeout(mirar, 500);                           // dos imágenes por segundo bastan
      }
      mirar();
    }
    function avisar(detecciones) {}                      // se completa en el paso 3.3
    iniciar().catch(e => estado.textContent = "Error: " + e.message);
  </script>
</body>
</html>
```

Haz `git push`, abre `https://<tu-usuario>.github.io/conecta-web/cam/` en el celular y acepta el permiso de cámara.

**Producto del paso:** el celular muestra la imagen con cajas y etiquetas.

**Error frecuente:** `Error: Permission denied` o la pantalla queda negra. Abriste la página con `http` o rechazaste el permiso: abre la dirección `https` y, en el candado de la barra, permite la cámara.

### 3.3 Publicar solo la detección

Reemplaza la función `avisar` vacía por la versión que se conecta al broker:

```javascript
const cliente = mqtt.connect("wss://" + HOST + ":8884/mqtt", {
  username: prompt("Usuario"),                            // "camara": solo publica detecciones
  password: prompt("Clave")
});
let ultimoEnvio = 0;

function avisar(detecciones) {
  const utiles = detecciones.filter(d => INTERES.includes(d.class) && d.score >= UMBRAL);
  if (!utiles.length || Date.now() - ultimoEnvio < 10000) return;   // máximo un aviso cada 10 s
  ultimoEnvio = Date.now();
  const msg = {
    objetos: utiles.map(d => ({ clase: d.class, conf: Math.round(d.score * 100) })),
    hora: new Date().toLocaleTimeString("es-PE")
  };
  cliente.publish(PREFIJO + "/conecta-cam/deteccion", JSON.stringify(msg), { qos: 1, retain: true });
  estado.textContent = "Enviado: " + msg.objetos.map(o => o.clase).join(", ");
}
```

En el dashboard (`index.html` principal), muestra la última detección:

```javascript
// dentro de cliente.on("connect", ...):
cliente.subscribe(PREFIJO + "/conecta-cam/deteccion");

// al inicio de cliente.on("message", ...):
if (topic === PREFIJO + "/conecta-cam/deteccion") {
  const d = JSON.parse(texto);
  document.getElementById("camara").textContent =
    "📷 " + d.objetos.map(o => `${o.clase} ${o.conf} %`).join(", ") + " · " + d.hora;
  return;
}
```

Y agrega `<p id="camara">📷 sin detecciones</p>` al HTML.

**Producto del paso:** cuando alguien pasa frente al celular, el dashboard de otra computadora muestra `📷 person ...`.

### 3.4 Medir aciertos y errores

Con el detector funcionando, prueba **20 situaciones**: personas, mascotas o fotos de animales en otra pantalla, objetos parecidos (una casaca en una silla, un peluche) y la escena con poca luz. Registra cada una:

**Tabla 3. Registro de la prueba del detector**

| N.º | Situación | Lo que había | Lo que dijo el modelo | Confianza | ¿Acierto, falsa alarma u omisión? |
|---|---|---|---|---:|---|
| 1 | Pasa una persona con luz de día | persona | person | 92 % | Acierto |
| 2 | Casaca colgada en una silla, poca luz | nada | person | 64 % | Falsa alarma |
| … | | | | | |

*Nota.* Elaboración propia. Cambia `UMBRAL` a 0,4 y a 0,8 y observa qué pasa con las falsas alarmas y las omisiones: es el mismo dilema de la Figura 1 de la S11.

**Producto del paso:** la tabla con las 20 situaciones y el porcentaje de aciertos.

### 3.5 Leer críticamente el reporte de viabilidad

Si tu equipo recibió el reporte de viabilidad del Programa Patenta, léelo con estas preguntas. Si aún no lo recibió, aplícalas al reporte de búsqueda de antecedentes de tu equipo (S5) y revisa la convocatoria vigente para saber cuándo llegará el reporte.

1. ¿Qué documentos del estado de la técnica cita? ¿Los conocías?
2. ¿Qué dice de los tres requisitos de patentabilidad: **novedad**, **nivel inventivo** y **aplicación industrial** (Comunidad Andina, 2000)?
3. ¿Qué parte de tu invención considera más fuerte y cuál más débil?
4. ¿Qué cambiarías en tus reivindicaciones de la S12 después de leerlo?

**Producto del paso:** una página con las cuatro respuestas.

**Evidencia de aprendizaje:** capturas del celular con detecciones, del dashboard con la última detección, la Tabla 3 completa y la lectura del reporte (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Monitoreo con cámara:** convierte las detecciones en un dato de monitoreo para tu invención, por ejemplo, cuántas veces apareció cada clase por hora o cuántos minutos permaneció. Si tu invención no necesita visión, explica por escrito por qué y qué técnica de la unidad sí usa.
2. **Inicio del documento técnico:** a partir del reporte de viabilidad (o de tu búsqueda de antecedentes), redacta el título, el campo técnico, los antecedentes (estado de la técnica) y el problema técnico de tu invención.

### 4.2 Propósito

Conocer las posibilidades y los límites de la visión por computadora en tu contexto, y empezar el documento técnico con lo que ya sabes del estado de la técnica.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S13_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué error del detector sería más grave en tu invención: una falsa alarma o una omisión? ¿Por qué?
¿Qué decisión de diseño protege la privacidad de las personas que aparecen ante tu cámara?
```

**Anexo: Feedback de la sesión** (última hoja del PDF)

1. ¿Cuál es el aprendizaje más importante que te llevas de la clase de hoy?
2. ¿Qué punto de la clase te resultó más confuso o te dejó con dudas?
3. ¿Tienes alguna pregunta que te gustaría que sea respondida la siguiente clase?
4. Sobre tu nivel de comprensión: ¡Entendido! / Más o menos / Necesito ayuda.
5. ¿Cómo puedo ayudarte a comprender mejor el tema?
6. ¿Cómo te autoevaluarías? Muy comprometido/a / Comprometido/a / Poco comprometido/a.
7. Mi satisfacción con la clase fue... (del 1 al 10).

### 4.4 Criterios mínimos de aceptación

- El archivo respeta el nombre solicitado.
- El detector publica detecciones (no imágenes) con su propia credencial y el dashboard las muestra.
- La prueba registra 20 situaciones con su porcentaje de aciertos.
- Incluye el dato de monitoreo (o la justificación de por qué la invención no usa visión) y el inicio del documento técnico.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué hace un filtro de convolución? Explícalo con la Figura 4.
2. ¿Por qué un modelo ya entrenado puede fallar con los animales del altiplano y cómo lo corregirías?
3. ¿Por qué `conecta-cam` publica etiquetas y no imágenes?

### 4.6 Rúbrica de evaluación

**Tabla 4. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Integración de seguridad | 25 | Credencial propia con permiso limitado, sin imágenes en la red y clave fuera del código. | Cumple dos de los tres elementos. | Cumple uno. | Sin medidas de seguridad. | |
| 2. Calidad técnica y funcionalidad | 25 | Detector integrado al dashboard, prueba de 20 situaciones y dato de monitoreo funcionando. | Funciona sin uno de los elementos. | Detector aislado, sin integración. | Sin detector funcional. | |
| 3. Informe y presentación | 25 | Informe claro, lectura crítica del reporte y documento técnico iniciado con sus cuatro partes. | Informe con omisiones menores. | Informe incompleto o sin documento técnico. | Sin informe. | |
| 4. Comprensión de la visión por computadora* | 25 | Explica convolución, CNN, transferencia y los límites del detector con sus propias pruebas. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel, verifica reloj y usuario visibles y coherencia con los commits.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** una CNN aprende filtros que van de bordes a objetos; solo reconoce las clases y los contextos con que fue entrenada; y en IoT conviene procesar la imagen cerca de la cámara y enviar solo lo necesario.

**Dinámica participativa:** "Engaña al detector": cada equipo tiene un minuto para lograr una falsa alarma o una omisión con objetos del aula, y explica por qué funcionó.

**Metacognición:** ¿Qué parte de tu invención "ve" mal hoy y qué datos necesitaría para ver mejor?

**Proyección:** en la S14 discutirás qué se puede y qué no se debe hacer con estos datos: normativa peruana, ética e impacto de tu invención.

## Bibliografía

- Comunidad Andina. (2000). *Decisión 486: Régimen común sobre propiedad industrial*.
- LeCun, Y., Bengio, Y. y Hinton, G. (2015). Deep learning. *Nature, 521*(7553), 436-444. <https://doi.org/10.1038/nature14539>
- Lin, T.-Y., Maire, M., Belongie, S., Hays, J., Perona, P., Ramanan, D., Dollár, P. y Zitnick, C. L. (2014). Microsoft COCO: Common objects in context. En *Computer Vision - ECCV 2014* (pp. 740-755). Springer. <https://doi.org/10.1007/978-3-319-10602-1_48>
