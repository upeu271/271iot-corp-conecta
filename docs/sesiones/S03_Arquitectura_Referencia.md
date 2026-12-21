# S3 - Arquitectura de referencia en IoT

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un dato que se queda en el nodo no le sirve a nadie, y uno que viaja sin un lugar seguro donde guardarse se pierde. Para que un sistema IoT sea confiable, cada pieza debe tener una función clara y un lugar definido. Hoy ordenarás tu sistema en capas y harás que el dato llegue, por primera vez, a una base de datos.

### 1.2 Índice

1. Modelos de arquitectura en capas del IoT.
2. Funciones de cada capa: percepción, red, procesamiento y aplicación.
3. Diseño de la arquitectura de un sistema IoT propio.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Diseñar** la arquitectura en capas de tu sistema IoT **e implementar** la cadena completa: sensor, microcontrolador, red y base de datos.

### 1.4 Producto de sesión

- `conecta-nodo` versión 0.2: la `ESP32` envía cada lectura del `DHT22` por Wi-Fi, en formato `JSON`.
- `conecta-datalogger` versión 0.1: un servidor `Flask` que recibe las lecturas y las guarda en una base de datos `SQLite`.
- Diagrama de arquitectura en cuatro capas de la invención de tu equipo.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Instala Python 3.11 o superior y ejecuta `pip install flask`. Lleva tu nodo de la S2 funcionando. | Sethi y Sarangi (2017), secciones 2 y 3; ITU-T (2012), sección 7. |
| Clase presencial | Caso de los datos perdidos, comparación de modelos de capas y montaje de la cadena completa en parejas. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Revisión del diagrama de arquitectura y de las lecturas guardadas en la base de datos; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: los datos que desaparecieron

Un equipo conecta su nodo al celular del productor por Bluetooth: el celular recibe las lecturas y las muestra en una aplicación. Funciona bien de día. Una noche, el productor deja el celular en casa, lejos de la chacra. Al amanecer, el registro tiene **tres horas vacías** justo cuando la temperatura cruzó los 0 °C (Figura 1). El sensor midió todo; el problema fue que **nadie guardaba los datos** cuando el celular no estaba.

**Figura 1. Tres horas sin datos en la peor parte de la noche**

<div class="cx-figura cx-helada" data-duracion="6" data-horas="18:00,19:00,20:00,21:00,22:00,23:00,00:00,01:00,02:00,03:00,04:00,05:00,06:00">
<svg viewBox="0 0 620 270" role="img" aria-label="Curva de temperatura con un vacío de 00:30 a 03:30, justo cuando la temperatura baja de 0 °C">
<rect class="cx-zona-helada" x="50" y="164" width="540" height="72"/>
<line class="cx-rejilla" x1="50" y1="44" x2="590" y2="44"/><line class="cx-rejilla" x1="50" y1="104" x2="590" y2="104"/><line class="cx-rejilla" x1="50" y1="224" x2="590" y2="224"/>
<line class="cx-cero" x1="50" y1="164" x2="590" y2="164"/>
<line class="cx-eje" x1="50" y1="20" x2="50" y2="236"/><line class="cx-eje" x1="50" y1="236" x2="590" y2="236"/>
<text class="cx-etq" x="44" y="48" text-anchor="end">10 °C</text><text class="cx-etq" x="44" y="108" text-anchor="end">5 °C</text><text class="cx-etq" x="44" y="168" text-anchor="end">0 °C</text><text class="cx-etq" x="44" y="228" text-anchor="end">−5 °C</text>
<text class="cx-etq" x="50" y="254" text-anchor="middle">18:00</text><text class="cx-etq" x="140" y="254" text-anchor="middle">20:00</text><text class="cx-etq" x="230" y="254" text-anchor="middle">22:00</text><text class="cx-etq" x="320" y="254" text-anchor="middle">00:00</text><text class="cx-etq" x="410" y="254" text-anchor="middle">02:00</text><text class="cx-etq" x="500" y="254" text-anchor="middle">04:00</text><text class="cx-etq" x="590" y="254" text-anchor="middle">06:00</text>
<text class="cx-etq" x="585" y="230" text-anchor="end">❄ zona de helada</text>
<g class="cx-marca" data-t="0.54"><rect x="342.5" y="20" width="135" height="216" fill="#9e9e9e" opacity=".22"/><text x="410" y="60" font-size="12" font-weight="700" text-anchor="middle">📵 sin datos</text><text x="410" y="76" font-size="11" text-anchor="middle">00:30 – 03:30</text></g>
<path class="cx-curva" d="M50,44 L95,74 L140,98 L185,116 L230,130.4 L275,142.4 L320,152 L342.5,156.8 M477.5,193.4 L500,200 L545,207.2 L590,202.4"/>
<g class="cx-marca" data-t="0.8"><text x="410" y="130" font-size="12" font-weight="700" text-anchor="middle">¿A qué hora heló?</text><text x="410" y="146" font-size="11" text-anchor="middle">Nadie lo sabe.</text></g>
<text class="cx-reloj" x="590" y="22" text-anchor="end">🕒 18:00</text>
</svg>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Ver la noche otra vez</button></div>
<div class="cx-nota"><i>Nota.</i> Datos ilustrativos, elaborados para explicar el caso.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S2, ¿dónde quedaban las lecturas de tu nodo cuando lo desconectabas?

**Comprensión**

1. ¿Qué pieza del sistema faltaba para que el vacío no ocurriera?
2. ¿Bastaría con mejorar el sensor? ¿Por qué?

### 1.7 Ubicación en el curso

- Unidad: U1 - Fundamentos de Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Datalogger funcional con los sensores de la invención, dataset propio persistido en base de datos y reporte de búsqueda de antecedentes con la idea elegida.
- Avance del producto en esta sesión: primeras lecturas guardadas en una base de datos; arquitectura de la invención; ficha de problema técnico y tabla de quince antecedentes.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S1</span></div><div class="cx-txt"><b>Reto, equipo y titularidad</b>Equipo, repositorio, acuerdo de titularidad y cuaderno de laboratorio.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S2</span></div><div class="cx-txt"><b>Sensores en la ESP32 y búsqueda de patentes</b>Primer sensor leído por la ESP32; tres ideas candidatas.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S3</span></div><div class="cx-txt"><b>Cadena sensor, red y base de datos</b>El dato llega a una base de datos; ficha de problema técnico.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S4</span></div><div class="cx-txt"><b>MQTT y HTTP y elección de la idea</b>Envío por protocolos IoT; defensa del espacio libre de novedad.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S5</span></div><div class="cx-txt"><b>Datalogger y reporte de antecedentes</b>Producto de la Unidad 1.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. La cadena de hoy, ordenada en capas**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 330" role="img" aria-label="Cuatro capas: percepción con DHT22 y ESP32, red con router Wi-Fi, procesamiento con API Flask y SQLite, aplicación con navegador">
<rect x="0" y="10" width="840" height="70" rx="10" fill="#e1bee7" opacity=".45"/>
<rect x="0" y="90" width="840" height="70" rx="10" fill="#ffe0b2" opacity=".45"/>
<rect x="0" y="170" width="840" height="70" rx="10" fill="#bbdefb" opacity=".45"/>
<rect x="0" y="250" width="840" height="70" rx="10" fill="#c8e6c9" opacity=".45"/>
<text x="14" y="50" font-size="16" font-weight="700">Aplicación</text>
<text x="14" y="130" font-size="16" font-weight="700">Procesamiento</text>
<text x="14" y="210" font-size="16" font-weight="700">Red</text>
<text x="14" y="290" font-size="16" font-weight="700">Percepción</text>
<path id="cx-s03-a" class="cx-ruta" d="M260,285 H470 V125 H680"/>
<path id="cx-s03-b" class="cx-ruta" d="M680,125 C680,45 600,45 470,45"/>
<text class="cx-etq" x="480" y="252" font-size="13">Wi-Fi</text>
<text class="cx-etq" x="480" y="172" font-size="13">HTTP POST · JSON</text>
<text class="cx-etq" x="575" y="118" font-size="13" text-anchor="middle">SQL</text>
<circle class="cx-paquete" r="7"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#cx-s03-a"/></animateMotion></circle>
<circle class="cx-paquete" r="7"><animateMotion dur="5s" repeatCount="indefinite" begin="-2.5s"><mpath href="#cx-s03-a"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="3s" repeatCount="indefinite"><mpath href="#cx-s03-b"/></animateMotion></circle>
<g transform="translate(260,285)"><g class="cx-nodo" data-orden="1" data-tit="DHT22 (percepción)" data-info="Mide la temperatura y la humedad del aire."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🌡️</text><text class="cx-tit" y="19" text-anchor="middle">DHT22</text></g></g>
<g transform="translate(470,285)"><g class="cx-nodo" data-orden="2" data-tit="conecta-nodo (percepción)" data-info="La ESP32 lee el sensor cada 10 s, arma un mensaje JSON y lo envía por Wi-Fi."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📟</text><text class="cx-tit" y="19" text-anchor="middle">ESP32</text></g></g>
<g transform="translate(470,205)"><g class="cx-nodo" data-orden="3" data-tit="Router Wi-Fi (red)" data-info="Lleva el mensaje desde el nodo hasta la PC usando direcciones IP. La ESP32 solo usa redes de 2,4 GHz."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📶</text><text class="cx-tit" y="19" text-anchor="middle">Router</text></g></g>
<g transform="translate(470,125)"><g class="cx-nodo" data-orden="4" data-tit="API Flask (procesamiento)" data-info="Un programa en Python recibe el mensaje, revisa que tenga los campos necesarios y le pone la hora de llegada."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🐍</text><text class="cx-tit" y="19" text-anchor="middle">API Flask</text></g></g>
<g transform="translate(680,125)"><g class="cx-nodo" data-orden="5" data-tit="SQLite (procesamiento)" data-info="Guarda cada lectura como una fila de la tabla lecturas. Si el nodo se apaga, los datos siguen ahí."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🗄️</text><text class="cx-tit" y="19" text-anchor="middle">SQLite</text></g></g>
<g transform="translate(470,45)"><g class="cx-nodo" data-orden="6" data-tit="Navegador (aplicación)" data-info="Consulta las últimas lecturas en /api/lecturas. En la S7 se convertirá en un dashboard."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🌐</text><text class="cx-tit" y="19" text-anchor="middle">Navegador</text></g></g>
</svg>
<div class="cx-leyenda">El dato <b>sube</b> de capa en capa hasta guardarse; la aplicación lo <b>consulta</b>. Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: cada franja es una capa. Lo que faltaba en el caso de la Figura 1 es la capa de procesamiento con una base de datos siempre encendida.

### 2.2 Modelos de arquitectura en capas del IoT

Una **arquitectura de referencia** es un modelo que divide un sistema en capas, cada una con una función. Sirve para diseñar, para repartir el trabajo del equipo y para encontrar fallas: si sabes en qué capa está el problema, sabes dónde buscar. La Figura 4 compara los tres modelos más usados.

**Figura 4. Tres modelos de arquitectura en capas**

<div class="cx-figura cx-escalonado">
<div class="cx-pilas">
<div class="cx-pila">
<h4>Tres capas</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:0"><b>Percepción</b></div>
<div class="cx-capa cx-k2 cx-a" style="--i:1"><b>Red</b></div>
<div class="cx-capa cx-k4 cx-a" style="--i:2"><b>Aplicación</b></div>
</div>
<div class="cx-pila">
<h4>Cuatro capas (este curso)</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:3"><b>Percepción</b></div>
<div class="cx-capa cx-k2 cx-a" style="--i:4"><b>Red</b></div>
<div class="cx-capa cx-k3 cx-a" style="--i:5"><b>Procesamiento</b></div>
<div class="cx-capa cx-k4 cx-a" style="--i:6"><b>Aplicación</b></div>
</div>
<div class="cx-pila">
<h4>UIT-T Y.2060</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:7"><b>Dispositivo</b></div>
<div class="cx-capa cx-k2 cx-a" style="--i:8"><b>Red</b></div>
<div class="cx-capa cx-k3 cx-a" style="--i:9"><b>Soporte de servicios y aplicaciones</b></div>
<div class="cx-capa cx-k4 cx-a" style="--i:10"><b>Aplicación</b></div>
<div class="cx-capa cx-k5 cx-a" style="--i:11"><b>Gestión y seguridad</b>Atraviesan todas las capas.</div>
</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Adaptado de Sethi y Sarangi (2017) e ITU-T (2012).</div>
</div>

El modelo de tres capas es el más simple, pero esconde dónde se guarda y analiza el dato. Por eso este curso usa **cuatro capas**: separa el procesamiento, que es donde vivirán la base de datos (hoy) y la inteligencia artificial (Unidad 3).

### 2.3 Funciones de cada capa: percepción, red, procesamiento y aplicación

**Tabla 2. Qué hace cada capa**

| Capa | Función | Pregunta de diseño | En `CONECTA` |
|---|---|---|---|
| Percepción | Medir o actuar sobre el mundo físico. | ¿Qué mido, con qué precisión y cada cuánto? | `DHT22` y `ESP32`; una lectura cada 5 minutos en campo. |
| Red | Transportar el dato. | ¿Qué distancia, cuánto consumo, qué pasa si se corta? | Wi-Fi hasta el gateway (S6: ESP-NOW). |
| Procesamiento | Recibir, validar, guardar y analizar. | ¿Dónde se guarda y quién decide? | API `Flask` y `SQLite`; luego el modelo de heladas. |
| Aplicación | Entregar valor a una persona. | ¿Quién usa el dato y para qué decisión? | Dashboard y alerta al celular. |

*Nota.* Elaboración propia a partir de ITU-T (2012).

**Viaje del dato.** En cada capa el dato cambia de forma. Recórrelo en la Figura 5.

**Figura 5. El mismo dato en cada capa**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 150" role="img" aria-label="Un número en la ESP32 se convierte en JSON, viaja en una petición HTTP, se guarda como fila SQL y se consulta como respuesta JSON">
<path id="cx-s03-c" class="cx-ruta" d="M80,75 H760"/>
<circle class="cx-paquete" r="7"><animateMotion dur="6s" repeatCount="indefinite"><mpath href="#cx-s03-c"/></animateMotion></circle>
<g transform="translate(80,75)"><g class="cx-nodo" data-orden="1" data-tit="Número (ESP32)" data-info="La lectura es una variable de tipo float en la memoria: t = 4.0. Solo la ESP32 la entiende."><rect x="-62" y="-32" width="124" height="64"/><text class="cx-ico" y="-6" text-anchor="middle">🔢</text><text class="cx-tit" y="18" text-anchor="middle">4.0</text></g></g>
<g transform="translate(250,75)"><g class="cx-nodo" data-orden="2" data-tit="Mensaje JSON" data-info="Texto con formato estándar que cualquier sistema entiende: {&quot;nodo&quot;:&quot;conecta-01&quot;,&quot;t&quot;:4.0,&quot;h&quot;:81.2}"><rect x="-62" y="-32" width="124" height="64"/><text class="cx-ico" y="-6" text-anchor="middle">📝</text><text class="cx-tit" y="18" text-anchor="middle">JSON</text></g></g>
<g transform="translate(420,75)"><g class="cx-nodo" data-orden="3" data-tit="Petición HTTP" data-info="El JSON viaja dentro de una petición POST a la dirección http://IP-de-la-PC:5000/api/lecturas. La red no entiende el contenido: solo lo transporta."><rect x="-62" y="-32" width="124" height="64"/><text class="cx-ico" y="-6" text-anchor="middle">✉️</text><text class="cx-tit" y="18" text-anchor="middle">HTTP POST</text></g></g>
<g transform="translate(590,75)"><g class="cx-nodo" data-orden="4" data-tit="Fila de la base de datos" data-info="El servidor agrega la hora de llegada y guarda: id = 1 · nodo = conecta-01 · temperatura = 4.0 · humedad = 81.2 · recibido_en = 2027-03-30T22:48:10"><rect x="-62" y="-32" width="124" height="64"/><text class="cx-ico" y="-6" text-anchor="middle">🗄️</text><text class="cx-tit" y="18" text-anchor="middle">Fila SQL</text></g></g>
<g transform="translate(760,75)"><g class="cx-nodo" data-orden="5" data-tit="Respuesta a la aplicación" data-info="Cuando el navegador pide /api/lecturas, recibe la lista de filas convertida otra vez a JSON. En la S7 la dibujarás en un gráfico."><rect x="-62" y="-32" width="124" height="64"/><text class="cx-ico" y="-6" text-anchor="middle">🌐</text><text class="cx-tit" y="18" text-anchor="middle">Consulta</text></g></g>
</svg>
<div class="cx-leyenda">Pulsa <b>▶ Reproducir recorrido</b> para ver cómo se transforma el dato.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

**Pon a prueba la idea.** ¿En qué capa está?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Percepción|Red|Procesamiento|Aplicación" data-resp="Red"><div class="cx-enun">1. El router Wi-Fi de la casa del productor.</div><div class="cx-fb">Solo transporta paquetes: no mide, no guarda y no decide.</div></div>
<div class="cx-preg" data-ops="Percepción|Red|Procesamiento|Aplicación" data-resp="Procesamiento"><div class="cx-enun">2. Una regla en el servidor: "si la temperatura baja de 2 °C, generar alerta".</div><div class="cx-fb">Decidir con el dato es procesamiento; mostrar la alerta sería aplicación.</div></div>
<div class="cx-preg" data-ops="Percepción|Red|Procesamiento|Aplicación" data-resp="Percepción"><div class="cx-enun">3. Una sonda DS18B20 enterrada a 10 cm.</div><div class="cx-fb">Mide el mundo físico.</div></div>
<div class="cx-preg" data-ops="Percepción|Red|Procesamiento|Aplicación" data-resp="Aplicación"><div class="cx-enun">4. El gráfico de temperatura en el celular del productor.</div><div class="cx-fb">Es donde la persona usa el dato.</div></div>
<div class="cx-preg" data-ops="Percepción|Red|Procesamiento|Aplicación" data-resp="Procesamiento"><div class="cx-enun">5. La base de datos SQLite.</div><div class="cx-fb">Guardar es parte del procesamiento: es lo que faltó en el caso de la Figura 1.</div></div>
<div class="cx-marcador"></div>
</div>

### 2.4 Diseño de la arquitectura de un sistema IoT propio

Para diagramar tu invención, dibuja las cuatro franjas de la Figura 3 y responde en el diagrama:

1. **Qué componente** va en cada capa (con su modelo: `DHT22`, `ESP32`…).
2. **Qué protocolo** une cada par de componentes (escríbelo sobre la flecha).
3. **Dónde se guarda** el dato y **dónde se decide** (en el nodo o en el servidor).
4. **Qué pasa si se corta la red**: ¿se pierde el dato o se guarda para después?

!!! tip "Idea clave"
    Si tu diagrama no responde la pregunta 4, tiene el mismo defecto que el caso de la Figura 1.

**Ejemplo del proyecto.** La arquitectura completa de `CONECTA` está en la página de inicio del curso. Hoy implementarás su versión mínima: una franja por capa.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Diseñar la arquitectura de tu invención e implementar la cadena sensor, microcontrolador, red y base de datos (Producto de la sesión en 1.4).

**Propósito de la actividad:** que la primera lectura de tu nodo quede guardada en una base de datos y que tu equipo tenga el plano de su sistema.

**Orientaciones metodológicas:** en parejas. Un integrante levanta el servidor en su laptop; el otro programa el nodo. Luego intercambian roles.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Diseñar la arquitectura en capas de la invención.
- **3.3** Levantar `conecta-datalogger` (Flask y SQLite).
- **3.4** Enviar las lecturas desde la ESP32.
- **3.5** Comprobar la persistencia.

### 3.1 Verificar el punto de partida

- El nodo de la S2 lee el `DHT22`.
- En la laptop, `python --version` muestra 3.11 o superior y `pip install flask` terminó sin errores.
- La laptop y la `ESP32` están en la **misma red Wi-Fi de 2,4 GHz**. Si la red de la universidad no permite que los equipos se vean entre sí, usa el punto de acceso de tu celular.

**Producto del paso:** los tres requisitos cumplidos.

### 3.2 Diseñar la arquitectura en capas de la invención

Con las preguntas de 2.4, dibuja en equipo la arquitectura de **tu** invención (papel o draw.io). Hazlo a nivel general: componentes y flechas, sin describir lo que la hace novedosa.

**Producto del paso:** diagrama en cuatro capas con protocolos sobre las flechas.

### 3.3 Levantar `conecta-datalogger` (Flask y SQLite)

Crea una carpeta `conecta-datalogger` y, dentro, el archivo:

```python title="servidor.py"
import sqlite3
from datetime import datetime
from flask import Flask, request, jsonify

app = Flask(__name__)
BD = "conecta.db"

def conectar():
    con = sqlite3.connect(BD)
    con.row_factory = sqlite3.Row
    return con

with conectar() as con:
    con.execute("""CREATE TABLE IF NOT EXISTS lecturas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nodo TEXT NOT NULL,
        temperatura REAL NOT NULL,
        humedad REAL,
        recibido_en TEXT NOT NULL)""")

@app.post("/api/lecturas")
def guardar():
    d = request.get_json(silent=True)
    if not d or "nodo" not in d or "t" not in d:
        return jsonify(error="faltan los campos nodo y t"), 400
    with conectar() as con:
        con.execute(
            "INSERT INTO lecturas (nodo, temperatura, humedad, recibido_en) VALUES (?, ?, ?, ?)",
            (d["nodo"], d["t"], d.get("h"), datetime.now().isoformat(timespec="seconds")),
        )
    print("Guardado:", d)
    return jsonify(ok=True), 201

@app.get("/api/lecturas")
def listar():
    with conectar() as con:
        filas = con.execute("SELECT * FROM lecturas ORDER BY id DESC LIMIT 20").fetchall()
    return jsonify([dict(f) for f in filas])

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)   # 0.0.0.0: acepta conexiones de la red, no solo de la PC
```

Ejecuta `python servidor.py` y anota la IP de tu laptop (en Windows: `ipconfig`, línea **Dirección IPv4** del adaptador Wi-Fi). Abre `http://localhost:5000/api/lecturas`: debe mostrar `[]`, una lista vacía.

**Producto del paso:** servidor encendido y archivo `conecta.db` creado.

### 3.4 Enviar las lecturas desde la ESP32

Reemplaza la red, la clave y la IP por las tuyas:

```cpp title="S03_nodo_v02.ino"
#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>

const char* WIFI_SSID  = "TU_RED";
const char* WIFI_CLAVE = "TU_CLAVE";
const char* URL  = "http://192.168.1.50:5000/api/lecturas";   // IP de tu laptop
const char* NODO = "conecta-01";

DHT dht(4, DHT22);

void conectarWiFi() {
  WiFi.begin(WIFI_SSID, WIFI_CLAVE);
  Serial.print("Conectando a Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.printf("\nConectado. IP del nodo: %s\n", WiFi.localIP().toString().c_str());
}

void setup() {
  Serial.begin(115200);
  dht.begin();
  conectarWiFi();
}

void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  if (isnan(t) || isnan(h)) { Serial.println("Error de lectura"); delay(2000); return; }

  if (WiFi.status() != WL_CONNECTED) conectarWiFi();

  char json[96];
  snprintf(json, sizeof(json), "{\"nodo\":\"%s\",\"t\":%.1f,\"h\":%.1f}", NODO, t, h);

  HTTPClient http;
  http.begin(URL);
  http.addHeader("Content-Type", "application/json");
  int codigo = http.POST(json);           // 201 = guardado
  Serial.printf("%s -> HTTP %d\n", json, codigo);
  http.end();

  delay(10000);                           // cada 10 s en clase; cada 5 min en campo
}
```

En el Monitor serie debes ver `HTTP 201` y, en la terminal del servidor, `Guardado: {...}`.

**Producto del paso:** lecturas llegando cada 10 segundos.

**Error frecuente:** `HTTP -1`. El nodo no llega al servidor: la IP está mal, el Firewall de Windows bloquea a Python (permite el acceso en **redes privadas** cuando aparezca el aviso) o la red aísla a los equipos (usa el punto de acceso del celular). Si el nodo se queda en `Conectando a Wi-Fi....`, la red es de 5 GHz o la clave está mal.

!!! warning "No subas tu clave a GitHub"
    Antes de hacer *commit*, cambia la clave por `TU_CLAVE`. En la S8 aprenderás a guardarla en un archivo aparte.

### 3.5 Comprobar la persistencia

1. Abre `http://localhost:5000/api/lecturas`: verás las últimas 20 lecturas con su hora de llegada.
2. Detén el servidor (`Ctrl + C`) durante un minuto y observa el Monitor serie. Vuelve a encenderlo.
3. Consulta otra vez: las lecturas anteriores siguen ahí, pero **las de ese minuto no están**.

**Producto del paso:** captura de la consulta antes y después de reiniciar el servidor.

**Evidencia de aprendizaje:** diagrama de arquitectura de la invención, captura del Monitor serie con `HTTP 201` y captura de `/api/lecturas` con al menos 20 lecturas (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Dataset inicial:** deja tu nodo enviando datos durante al menos una hora y exporta la tabla `lecturas` a CSV.
2. **Lectura crítica:** lee Sethi y Sarangi (2017), secciones 2 y 3, y compara su modelo de capas con el diagrama de tu equipo: ¿qué capa les falta o les sobra?
3. **Ficha de problema técnico** (una página), con esta estructura:

    ```text
    1. Título provisional (sin revelar la solución)
    2. Contexto: dónde ocurre y a quién afecta
    3. Problema técnico: qué falla hoy, de forma medible
    4. Causa técnica del problema
    5. Soluciones existentes y su limitación (cita los antecedentes)
    6. Resultado técnico esperado (sin decir cómo se logra)
    7. Indicador para comprobar el resultado
    ```

4. **Tabla de quince antecedentes** del estado de la técnica, con estas columnas:

    ```text
    N. | Número de publicación | Título | Solicitante | Año | CIP | Qué resuelve | Diferencia con nuestra idea
    ```

### 4.2 Propósito

Contar con datos propios guardados y con una descripción precisa del problema técnico, base de la elección de la idea en la S4.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S03_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
En el paso 3.5 perdiste las lecturas de un minuto. ¿En qué capa ocurrió la pérdida
y qué cambiarías en la arquitectura de tu invención para que no ocurra en campo?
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
- Incluye el CSV con al menos una hora de lecturas de tu propio nodo.
- El diagrama de arquitectura tiene cuatro capas, protocolos sobre las flechas y responde qué pasa si se corta la red.
- La ficha de problema técnico ocupa una página y sigue las siete partes.
- La tabla tiene quince antecedentes con número de publicación verificable.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué el servidor, y no la `ESP32`, pone la hora de cada lectura?
2. Señala en tu diagrama dónde se guarda el dato y qué pasa con él si se corta la red.
3. ¿Cuál de tus quince antecedentes resuelve el problema de forma más parecida a tu idea y cuál es su limitación?

### 4.6 Rúbrica de evaluación

**Tabla 3. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Claridad y precisión | 25 | Diagrama completo en cuatro capas; ficha con un problema técnico medible y delimitado. | Diagrama o ficha con omisiones menores. | Diagrama incompleto o problema técnico vago. | Sin diagrama o sin ficha. | |
| 2. Rigor técnico | 25 | Cadena funcionando con datos propios; quince antecedentes verificables y bien clasificados. | Cadena funcionando; antecedentes con datos incompletos. | Cadena parcial o menos de diez antecedentes. | Sin datos propios o antecedentes no verificables. | |
| 3. Creatividad y presentación | 25 | Informe ordenado, capturas válidas y diagrama claro y legible. | Informe ordenado con detalles menores. | Informe desordenado o capturas incompletas. | Sin estructura o sin capturas válidas. | |
| 4. Comprensión de la arquitectura en capas* | 25 | Ubica cada componente en su capa y justifica dónde se guarda y se decide. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** percepción mide, red transporta, procesamiento guarda y decide, aplicación entrega valor. Tu dato ya llega a una base de datos.

**Dinámica participativa:** "¿Dónde falló?": el docente describe una falla (sin datos de noche, alerta tardía, sensor desconectado) y los equipos dicen en qué capa buscarían.

**Metacognición:** ¿Qué capa de tu invención es la que menos conoces todavía?

**Proyección:** en la S4 compararás HTTP con MQTT, el protocolo más usado en IoT, y defenderás la idea elegida por tu equipo.

## Bibliografía

- ITU-T. (2012). *Recommendation Y.2060: Overview of the Internet of things*. International Telecommunication Union.
- Pallets. (2024). *Flask documentation*. <https://flask.palletsprojects.com>
- Pizarro, J. (2023). *Internet de las cosas IoT con ESP. Manual práctico*. Paraninfo.
- Sethi, P. y Sarangi, S. R. (2017). Internet of Things: Architectures, protocols, and applications. *Journal of Electrical and Computer Engineering, 2017*, Artículo 9324035. <https://doi.org/10.1155/2017/9324035>
