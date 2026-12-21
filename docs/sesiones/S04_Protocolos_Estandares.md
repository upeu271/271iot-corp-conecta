# S4 - Protocolos y estándares de comunicación

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Tu dato ya llega a una base de datos. Pero llegar no basta: tiene que llegar **a tiempo**, gastando poca batería y sin perderse en el camino. La forma en que dos equipos se ponen de acuerdo para conversar decide las tres cosas. Hoy compararás dos formas de conversar, medirás cuál le conviene a tu invención y defenderás la idea que tu equipo eligió.

### 1.2 Índice

1. Protocolos MQTT, CoAP y HTTP.
2. Estándares de comunicación en IoT.
3. Comparativa de características: latencia, consumo y fiabilidad.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Configurar y comparar** el envío de datos de un dispositivo IoT con MQTT y HTTP **y seleccionar** el protocolo adecuado a tu invención según su latencia, consumo y fiabilidad.

### 1.4 Producto de sesión

- `conecta-nodo` versión 0.3: la `ESP32` publica cada lectura por `MQTT` (Message Queuing Telemetry Transport) en el topic `conecta/conecta-01/lecturas` y avisa si se desconecta.
- Broker `Mosquitto` en la laptop y `suscriptor.py`, que guarda los mensajes en la misma base `SQLite` de la S3.
- Tabla comparativa de protocolos con mediciones propias, aplicada al caso de tu equipo.
- Idea de invención elegida y defendida ante el docente, con su matriz de novedad.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Instala Mosquitto (<https://mosquitto.org/download>), ejecuta `pip install paho-mqtt` e instala en el Arduino IDE la librería `PubSubClient` de Nick O'Leary. Lleva funcionando el servidor y el nodo de la S3, y tu tabla de quince antecedentes. | Al-Fuqaha et al. (2015), apartado de protocolos de aplicación; OASIS (2014), capítulos 1 y 4. |
| Clase presencial | Caso de la alerta tardía, comparación de protocolos, montaje de MQTT en parejas, medición frente a HTTP y defensa de la idea por equipos. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa | Revisión de la tabla comparativa medida y de la matriz de novedad; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la alerta que llegó tarde

Un equipo terminó su estación: el nodo guarda cada lectura en el servidor y una aplicación del celular avisa cuando la temperatura baja de 2 °C. Para no gastar los datos móviles del productor, la aplicación **pregunta al servidor cada 30 minutos**. Esa noche la temperatura cruzó los 2 °C a las 23:05, pero la aplicación recién preguntó a las 23:30 (Figura 1). El servidor tenía el dato. Nadie se lo **llevó** al celular a tiempo.

**Figura 1. Veinticinco minutos entre el dato y la alerta**

<div class="cx-figura cx-helada" data-duracion="8" data-horas="18:00,18:30,19:00,19:30,20:00,20:30,21:00,21:30,22:00,22:30,23:00,23:30,00:00,00:30,01:00">
<svg viewBox="0 0 620 270" role="img" aria-label="La temperatura cruza el umbral de 2 °C a las 23:05; la aplicación, que consulta cada 30 minutos, recién avisa a las 23:30">
<rect class="cx-zona-helada" x="50" y="164" width="540" height="72"/>
<line class="cx-rejilla" x1="50" y1="44" x2="590" y2="44"/><line class="cx-rejilla" x1="50" y1="104" x2="590" y2="104"/><line class="cx-rejilla" x1="50" y1="224" x2="590" y2="224"/>
<line class="cx-cero" x1="50" y1="164" x2="590" y2="164"/>
<line x1="50" y1="140" x2="590" y2="140" stroke="#f9a825" stroke-width="2" stroke-dasharray="7 5"/>
<line class="cx-eje" x1="50" y1="20" x2="50" y2="236"/><line class="cx-eje" x1="50" y1="236" x2="590" y2="236"/>
<text class="cx-etq" x="44" y="48" text-anchor="end">10 °C</text><text class="cx-etq" x="44" y="108" text-anchor="end">5 °C</text><text class="cx-etq" x="44" y="168" text-anchor="end">0 °C</text><text class="cx-etq" x="44" y="228" text-anchor="end">−5 °C</text>
<text class="cx-etq" x="50" y="254" text-anchor="middle">18:00</text><text class="cx-etq" x="127.1" y="254" text-anchor="middle">19:00</text><text class="cx-etq" x="204.3" y="254" text-anchor="middle">20:00</text><text class="cx-etq" x="281.4" y="254" text-anchor="middle">21:00</text><text class="cx-etq" x="358.6" y="254" text-anchor="middle">22:00</text><text class="cx-etq" x="435.7" y="254" text-anchor="middle">23:00</text><text class="cx-etq" x="512.9" y="254" text-anchor="middle">00:00</text><text class="cx-etq" x="590" y="254" text-anchor="middle">01:00</text>
<text class="cx-etq" x="56" y="156">umbral de alerta: 2 °C</text>
<text class="cx-etq" x="585" y="230" text-anchor="end">❄ zona de helada</text>
<g font-size="10"><text x="50" y="32" text-anchor="middle">📱</text><text x="88.6" y="32" text-anchor="middle">📱</text><text x="127.1" y="32" text-anchor="middle">📱</text><text x="165.7" y="32" text-anchor="middle">📱</text><text x="204.3" y="32" text-anchor="middle">📱</text><text x="242.9" y="32" text-anchor="middle">📱</text><text x="281.4" y="32" text-anchor="middle">📱</text><text x="320" y="32" text-anchor="middle">📱</text><text x="358.6" y="32" text-anchor="middle">📱</text><text x="397.1" y="32" text-anchor="middle">📱</text><text x="435.7" y="32" text-anchor="middle">📱</text></g>
<path class="cx-curva" d="M50,56 L127.1,80 L204.3,99.2 L281.4,114.8 L358.6,128 L435.7,138.8 L512.9,152 L590,164"/>
<g class="cx-marca" data-t="0.73"><line x1="442.7" y1="40" x2="442.7" y2="236" stroke="#c62828" stroke-width="2"/><circle cx="442.7" cy="140" r="5" fill="#c62828"/><text x="436" y="72" font-size="12" font-weight="700" text-anchor="end" fill="#c62828">23:05 · cruza 2 °C</text><text x="436" y="88" font-size="11" text-anchor="end">el servidor ya lo sabe</text></g>
<g class="cx-marca" data-t="0.79"><line x1="474.3" y1="40" x2="474.3" y2="236" stroke="#f9a825" stroke-width="2"/><text x="474.3" y="32" font-size="13" text-anchor="middle">🔔</text><text x="481" y="72" font-size="12" font-weight="700">23:30 · 📱 pregunta</text><text x="481" y="88" font-size="11">y recién avisa</text></g>
<g class="cx-marca" data-t="0.86"><line x1="442.7" y1="196" x2="474.3" y2="196" stroke="#111" stroke-width="2"/><line x1="442.7" y1="190" x2="442.7" y2="202" stroke="#111" stroke-width="2"/><line x1="474.3" y1="190" x2="474.3" y2="202" stroke="#111" stroke-width="2"/><text x="481" y="201" font-size="12" font-weight="700">25 min tarde</text></g>
<text class="cx-reloj" x="590" y="16" text-anchor="end">🕒 18:00</text>
</svg>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Ver la noche otra vez</button></div>
<div class="cx-nota"><i>Nota.</i> 📱 = la aplicación pregunta al servidor (cada 30 minutos). Datos ilustrativos, elaborados para explicar el caso.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S3, ¿quién iniciaba cada conversación: el nodo o el servidor?

**Comprensión**

1. ¿De qué depende el retraso de la alerta?
2. Si la aplicación preguntara cada minuto, ¿qué ganas y qué pierdes?

### 1.7 Ubicación en el curso

- Unidad: U1 - Fundamentos de Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Datalogger funcional con los sensores de la invención, dataset propio persistido en base de datos y reporte de búsqueda de antecedentes con la idea elegida.
- Avance del producto en esta sesión: el datalogger recibe las lecturas por MQTT; el equipo elige y defiende su idea de invención.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S1</span></div><div class="cx-txt"><b>Reto, equipo y titularidad</b>Equipo, repositorio, acuerdo de titularidad y cuaderno de laboratorio.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S2</span></div><div class="cx-txt"><b>Sensores en la ESP32 y búsqueda de patentes</b>Primer sensor leído por la ESP32; tres ideas candidatas.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S3</span></div><div class="cx-txt"><b>Cadena sensor, red y base de datos</b>El dato llega a una base de datos; ficha de problema técnico.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S4</span></div><div class="cx-txt"><b>MQTT y HTTP y elección de la idea</b>Envío por protocolos IoT; defensa del espacio libre de novedad.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S5</span></div><div class="cx-txt"><b>Datalogger y reporte de antecedentes</b>Producto de la Unidad 1.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. Dos caminos para el mismo dato**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 330" role="img" aria-label="La ESP32 envía por HTTP al servidor Flask, que guarda en SQLite, y por MQTT al broker Mosquitto, que reparte el mensaje a un suscriptor Python que guarda en SQLite y a un celular">
<path id="cx-s04-a" class="cx-ruta" d="M90,165 C190,165 200,60 330,60 H760 V150"/>
<path id="cx-s04-b" class="cx-ruta" d="M90,165 C190,165 200,215 330,215 H760 V150"/>
<path id="cx-s04-c" class="cx-ruta" d="M330,215 V295 H560"/>
<text class="cx-etq" x="172" y="92" font-size="13" text-anchor="end">HTTP POST</text>
<text class="cx-etq" x="545" y="50" font-size="13" text-anchor="middle">guarda y responde 201</text>
<text class="cx-etq" x="182" y="240" font-size="13" text-anchor="middle">MQTT publish</text>
<text class="cx-etq" x="445" y="205" font-size="13" text-anchor="middle">reenvía</text>
<text class="cx-etq" x="690" y="205" font-size="13" text-anchor="middle">SQL</text>
<text class="cx-etq" x="445" y="287" font-size="13" text-anchor="middle">al instante</text>
<circle class="cx-paquete" r="7"><animateMotion dur="6s" repeatCount="indefinite"><mpath href="#cx-s04-a"/></animateMotion></circle>
<circle class="cx-paquete" r="7"><animateMotion dur="3.5s" repeatCount="indefinite"><mpath href="#cx-s04-b"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="3.5s" repeatCount="indefinite" begin="-1.5s"><mpath href="#cx-s04-c"/></animateMotion></circle>
<g transform="translate(90,165)"><g class="cx-nodo" data-orden="1" data-tit="conecta-nodo v0.3 (ESP32)" data-info="Lee el DHT22 cada 10 s. En modo comparación alterna: una lectura por HTTP y la siguiente por MQTT, y mide cuánto tarda cada envío."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📟</text><text class="cx-tit" y="19" text-anchor="middle">ESP32</text></g></g>
<g transform="translate(330,60)"><g class="cx-nodo" data-orden="2" data-tit="API Flask (camino de la S3)" data-info="El nodo pregunta y espera la respuesta 201: sabe que el dato se guardó, pero abre una conexión nueva en cada envío."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🐍</text><text class="cx-tit" y="19" text-anchor="middle">API Flask</text></g></g>
<g transform="translate(330,215)"><g class="cx-nodo" data-orden="3" data-tit="Broker Mosquitto" data-info="El cartero de MQTT. Recibe cada mensaje publicado en un topic y lo reparte a todos los suscritos a ese topic. El nodo y los receptores no se conocen entre sí."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📮</text><text class="cx-tit" y="19" text-anchor="middle">Broker</text></g></g>
<g transform="translate(560,215)"><g class="cx-nodo" data-orden="4" data-tit="suscriptor.py" data-info="Programa en Python suscrito a conecta/+/lecturas. Guarda cada mensaje en la misma tabla lecturas de la S3."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🐍</text><text class="cx-tit" y="19" text-anchor="middle">Suscriptor</text></g></g>
<g transform="translate(760,150)"><g class="cx-nodo" data-orden="5" data-tit="SQLite" data-info="La misma base conecta.db: llegan filas por los dos caminos."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🗄️</text><text class="cx-tit" y="19" text-anchor="middle">SQLite</text></g></g>
<g transform="translate(560,295)"><g class="cx-nodo" data-orden="6" data-tit="Celular o MQTT Explorer" data-info="Otro suscriptor. Recibe el mismo mensaje al instante, sin preguntar: así se resuelve el caso de la Figura 1."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📱</text><text class="cx-tit" y="19" text-anchor="middle">Celular</text></g></g>
</svg>
<div class="cx-leyenda">Arriba, el camino de la S3 (<b>HTTP</b>); abajo, el nuevo (<b>MQTT</b>). Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: con HTTP, el nodo habla directamente con quien guarda el dato y espera su respuesta. Con MQTT, el nodo solo habla con el **broker**, y el broker reparte el mensaje a todos los interesados, incluido el celular.

### 2.2 Protocolos MQTT, CoAP y HTTP

Un **protocolo de aplicación** define las reglas del mensaje: quién habla primero, qué formato tiene y cómo se confirma que llegó. En IoT hay dos modelos:

- **Petición-respuesta:** el cliente pregunta y el servidor responde. Lo usan HTTP (Hypertext Transfer Protocol) y CoAP (Constrained Application Protocol).
- **Publicación-suscripción:** el que tiene el dato lo **publica** en un tema (*topic*) y el broker lo entrega a quienes se **suscribieron** a ese tema. Lo usa MQTT.

Gira las tarjetas de la Figura 4.

**Figura 4. Los tres protocolos de aplicación más usados en IoT**

<div class="cx-figura">
<div class="cx-tarjetas">
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🌐</div><b>HTTP</b><small>petición-respuesta · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Viaja sobre:</b> TCP, puerto 80 (443 con cifrado).</span><span><b>Cabecera:</b> texto, cientos de bytes.</span><span><b>Fuerte en:</b> web, APIs y consultas de historial.</span><span><b>Débil en:</b> avisar al instante: el cliente tiene que preguntar.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">📮</div><b>MQTT</b><small>publicación-suscripción · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Viaja sobre:</b> TCP, puerto 1883 (8883 con cifrado).</span><span><b>Cabecera:</b> desde 2 bytes.</span><span><b>Fuerte en:</b> muchos nodos, un dato para muchos receptores, avisos al instante.</span><span><b>Ojo:</b> necesita un broker siempre encendido.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🪶</div><b>CoAP</b><small>un HTTP ligero · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Viaja sobre:</b> UDP, puerto 5683.</span><span><b>Cabecera:</b> 4 bytes.</span><span><b>Fuerte en:</b> equipos muy limitados con batería y redes de bajo consumo.</span><span><b>Ojo:</b> menos librerías y herramientas que MQTT.</span></div></div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Adaptado de Fielding et al. (2022), OASIS (2014) y Shelby et al. (2014).</div>
</div>

**Topics de MQTT.** Un topic es una ruta de niveles separados por `/`. En `CONECTA`: `conecta/conecta-01/lecturas` y `conecta/conecta-01/estado`. Para suscribirte a varios a la vez hay dos comodines: `+` reemplaza **un** nivel y `#` reemplaza **todos** los niveles que siguen.

**Pon a prueba la idea.** En la red hay tres topics: `conecta/conecta-01/lecturas`, `conecta/conecta-01/estado` y `conecta/conecta-02/lecturas`. ¿Qué recibe cada suscripción?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Lecturas de ambos nodos|Todo|Todo de conecta-01|Nada" data-resp="Lecturas de ambos nodos"><div class="cx-enun">1. <code>conecta/+/lecturas</code></div><div class="cx-fb">El <code>+</code> acepta cualquier nodo, pero el último nivel debe ser <code>lecturas</code>. Así se suscribe <code>suscriptor.py</code>.</div></div>
<div class="cx-preg" data-ops="Lecturas de ambos nodos|Todo|Todo de conecta-01|Nada" data-resp="Todo"><div class="cx-enun">2. <code>conecta/#</code></div><div class="cx-fb">El <code>#</code> acepta todos los niveles que siguen: lecturas y estado de todos los nodos.</div></div>
<div class="cx-preg" data-ops="Lecturas de ambos nodos|Todo|Todo de conecta-01|Nada" data-resp="Todo de conecta-01"><div class="cx-enun">3. <code>conecta/conecta-01/+</code></div><div class="cx-fb">Fija el nodo y deja libre el último nivel: lecturas y estado de <code>conecta-01</code>.</div></div>
<div class="cx-preg" data-ops="Lecturas de ambos nodos|Todo|Todo de conecta-01|Nada" data-resp="Nada"><div class="cx-enun">4. <code>conecta/+</code></div><div class="cx-fb">El <code>+</code> cubre exactamente un nivel y los tres topics tienen tres niveles. Es el error más común al suscribirse.</div></div>
<div class="cx-marcador"></div>
</div>

**Calidad de servicio (QoS).** MQTT deja elegir cuánto esfuerzo poner en que el mensaje llegue (Tabla 2).

**Tabla 2. Niveles de calidad de servicio de MQTT**

| Nivel | Garantía | Cómo lo logra | En `CONECTA` |
|---|---|---|---|
| QoS 0 | A lo más una vez. | Envía y olvida. | Lecturas cada 10 s: si se pierde una, llega la siguiente. |
| QoS 1 | Al menos una vez. | El receptor confirma; si no, se reenvía. Puede llegar duplicado. | Alertas de helada. |
| QoS 2 | Exactamente una vez. | Cuatro mensajes de ida y vuelta. | Órdenes que no deben ejecutarse dos veces. |

*Nota.* Adaptado de OASIS (2014).

Dos funciones más que usarás hoy: un mensaje **retenido** (*retained*) queda guardado en el broker para quien se suscriba después, y el **último deseo** (LWT, Last Will and Testament) es un mensaje que el broker publica en nombre del nodo si este desaparece sin despedirse.

### 2.3 Estándares de comunicación en IoT

Un protocolo nunca viaja solo: va sobre otros, cada uno definido por un organismo de estandarización. Los principales son el IETF (Internet Engineering Task Force), que publica sus estándares como RFC (*Request for Comments*); el IEEE (Institute of Electrical and Electronics Engineers), que define las redes físicas, y OASIS, que mantiene MQTT. La Figura 5 muestra las pilas completas.

**Figura 5. Sobre qué viaja cada protocolo**

<div class="cx-figura cx-escalonado">
<div class="cx-pilas">
<div class="cx-pila">
<h4>HTTP (camino de la S3)</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:0"><b>Wi-Fi</b>Enlace · IEEE 802.11</div>
<div class="cx-capa cx-k2 cx-a" style="--i:1"><b>IP</b>Red · IETF</div>
<div class="cx-capa cx-k3 cx-a" style="--i:2"><b>TCP</b>Transporte · IETF</div>
<div class="cx-capa cx-k4 cx-a" style="--i:3"><b>HTTP</b>Aplicación · IETF RFC 9110</div>
</div>
<div class="cx-pila">
<h4>MQTT (hoy)</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:4"><b>Wi-Fi</b>Enlace · IEEE 802.11</div>
<div class="cx-capa cx-k2 cx-a" style="--i:5"><b>IP</b>Red · IETF</div>
<div class="cx-capa cx-k3 cx-a" style="--i:6"><b>TCP</b>Transporte · IETF</div>
<div class="cx-capa cx-k4 cx-a" style="--i:7"><b>MQTT</b>Aplicación · OASIS</div>
</div>
<div class="cx-pila">
<h4>CoAP (referencia)</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:8"><b>IEEE 802.15.4</b>Enlace de bajo consumo</div>
<div class="cx-capa cx-k2 cx-a" style="--i:9"><b>IPv6 y 6LoWPAN</b>Red · IETF</div>
<div class="cx-capa cx-k3 cx-a" style="--i:10"><b>UDP</b>Transporte · IETF</div>
<div class="cx-capa cx-k4 cx-a" style="--i:11"><b>CoAP</b>Aplicación · IETF RFC 7252</div>
</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Adaptado de Al-Fuqaha et al. (2015). 6LoWPAN: IPv6 sobre redes inalámbricas de área personal de bajo consumo.</div>
</div>

TCP (Transmission Control Protocol) entrega los datos en orden y reenvía lo perdido, pero antes abre una conexión. UDP (User Datagram Protocol) envía sin abrir conexión ni confirmar: es más liviano, y por eso CoAP agrega sus propias confirmaciones. Cada estándar nació para resolver un problema concreto (Figura 6; haz clic en cada hito).

**Figura 6. Cómo nacieron los estándares que usarás**

<div class="cx-figura">
<div class="cx-timeline">
<div class="cx-th"><span class="cx-anio">1997</span>El IETF publica HTTP/1.1, el protocolo de la web.<div class="cx-det">Se diseñó para documentos y personas frente a un navegador, no para sensores con batería.</div></div>
<div class="cx-th"><span class="cx-anio">1999</span>Andy Stanford-Clark (IBM) y Arlen Nipper (Arcom) crean MQTT para vigilar oleoductos por enlaces satelitales.<div class="cx-det">Los enlaces eran caros, lentos y se cortaban: por eso MQTT ahorra cada byte y tolera desconexiones, igual que una chacra con mala señal.</div></div>
<div class="cx-th"><span class="cx-anio">2003</span>El IEEE publica el estándar 802.15.4 de redes de bajo consumo.<div class="cx-det">Es la base física de Zigbee y Thread, que verás en la S6.</div></div>
<div class="cx-th"><span class="cx-anio">2014</span>MQTT 3.1.1 se vuelve estándar de OASIS y el IETF publica CoAP (RFC 7252).<div class="cx-det">El IoT pasa a tener protocolos abiertos que cualquier fabricante puede implementar sin pagar licencias.</div></div>
<div class="cx-th"><span class="cx-anio">2016</span>MQTT se adopta como norma internacional ISO/IEC 20922.<div class="cx-det">Un estándar ISO facilita su uso en industria, energía y gobierno.</div></div>
<div class="cx-th"><span class="cx-anio">2019</span>OASIS publica MQTT 5.0.<div class="cx-det">Agrega códigos de error, expiración de mensajes y propiedades de usuario. Mosquitto lo soporta; en el curso basta con 3.1.1.</div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Adaptado de OASIS (2014), Shelby et al. (2014) y Light (2017).</div>
</div>

### 2.4 Comparativa de características: latencia, consumo y fiabilidad

- **Latencia:** tiempo desde que existe el dato hasta que llega a quien lo necesita.
- **Consumo:** energía que gasta el nodo, sobre todo mientras la radio transmite. Más bytes y más esperas implican más consumo.
- **Fiabilidad:** certeza de que el dato llegó y de que el sistema se entera si algo falla.

La Figura 7 compara el tamaño de un mismo mensaje en los tres protocolos.

**Figura 7. Bytes que viajan por una lectura de 46 bytes**

<div class="cx-figura cx-escalonado">
<div class="cx-barras">
<div class="cx-barra cx-r"><b>HTTP</b><div class="cx-pista"><i style="--i:0;--v:72%"></i><span class="cx-val" style="--i:0">≈ 460 B + conexión nueva</span></div></div>
<div class="cx-barra cx-v"><b>MQTT</b><div class="cx-pista"><i style="--i:1;--v:12%"></i><span class="cx-val" style="--i:1">≈ 77 B, por una conexión que queda abierta</span></div></div>
<div class="cx-barra cx-m"><b>CoAP</b><div class="cx-pista"><i style="--i:2;--v:11%"></i><span class="cx-val" style="--i:2">≈ 70 B, sin conexión</span></div></div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Elaboración propia: cálculo aproximado para el mensaje JSON de la S3 (petición y respuesta en HTTP), sin contar las cabeceras de TCP/IP. HTTP, además, abre y cierra una conexión TCP en cada envío. En el paso 3.5 medirás el tiempo de envío en tu propio nodo.</div>
</div>

**Tabla 3. Comparativa de protocolos**

| Característica | HTTP | MQTT | CoAP |
|---|---|---|---|
| Latencia | Media: abre una conexión por envío y el receptor debe preguntar. | Baja: la conexión queda abierta y el broker reparte al instante. | Baja: sin conexión que abrir. |
| Consumo | Alto: más bytes y más tiempo con la radio encendida. | Bajo por mensaje; mantener la conexión exige un breve aviso periódico (*keep alive*). | Muy bajo: pensado para baterías. |
| Fiabilidad | La respuesta `201` confirma que el dato se guardó. | Se elige con QoS 0, 1 o 2; el LWT avisa si el nodo cae. | Mensajes confirmables con reintentos. |
| En `CONECTA` | Consultar el historial (dashboard, S7). | Lecturas y alertas de los nodos. | No se usa: la red es Wi-Fi. |

*Nota.* Elaboración propia a partir de Al-Fuqaha et al. (2015), OASIS (2014) y Shelby et al. (2014).

!!! tip "Idea clave"
    No hay un protocolo "mejor": hay uno adecuado a cada mensaje. En una misma invención conviven MQTT para lo que el nodo **avisa** y HTTP para lo que una persona **consulta**.

**Pon a prueba la idea.** ¿Qué protocolo usarías?

<div class="cx-quiz">
<div class="cx-preg" data-ops="HTTP|MQTT|CoAP" data-resp="MQTT"><div class="cx-enun">1. Cada lectura debe llegar a la vez a la base de datos, al dashboard y al celular.</div><div class="cx-fb">Un mensaje, muchos receptores: es publicación-suscripción.</div></div>
<div class="cx-preg" data-ops="HTTP|MQTT|CoAP" data-resp="HTTP"><div class="cx-enun">2. El productor abre la web para ver la temperatura de la semana pasada.</div><div class="cx-fb">Una persona hace una consulta y espera una respuesta: petición-respuesta sobre la web.</div></div>
<div class="cx-preg" data-ops="HTTP|MQTT|CoAP" data-resp="CoAP"><div class="cx-enun">3. Un sensor con pila de botón, en una red 6LoWPAN, envía un dato cada hora.</div><div class="cx-fb">Equipo muy limitado sobre UDP y una red de bajo consumo: es el terreno de CoAP.</div></div>
<div class="cx-preg" data-ops="HTTP|MQTT|CoAP" data-resp="MQTT"><div class="cx-enun">4. El sistema debe enterarse de que un nodo se apagó, sin que nadie le pregunte.</div><div class="cx-fb">El último deseo (LWT) del broker lo resuelve.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Configurar y probar el nodo con MQTT y HTTP, compararlos con mediciones propias y defender la idea de invención (Producto de la sesión en 1.4).

**Propósito de la actividad:** decidir el protocolo de tu invención con datos medidos por ti, no por intuición, y cerrar la elección de la idea.

**Orientaciones metodológicas:** en parejas para los pasos 3.2 a 3.5 (uno levanta el broker y el suscriptor; el otro programa el nodo). En equipo para 3.6 y 3.7. El docente atiende las defensas mientras las parejas miden.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Levantar el broker `Mosquitto`.
- **3.3** Publicar desde la `ESP32` (`conecta-nodo` v0.3).
- **3.4** Guardar los mensajes con `suscriptor.py`.
- **3.5** Medir y comparar HTTP y MQTT.
- **3.6** Elaborar la tabla comparativa aplicada a tu caso.
- **3.7** Defender el espacio libre de novedad y la idea elegida.

### 3.1 Verificar el punto de partida

- `servidor.py` de la S3 funciona y `/api/lecturas` muestra lecturas.
- Mosquitto está instalado en `C:\Program Files\mosquitto`, `pip show paho-mqtt` muestra la versión 2 o superior y la librería `PubSubClient` aparece en el Arduino IDE.
- Tu equipo tiene la tabla de quince antecedentes y la ficha de problema técnico de la S3.

**Producto del paso:** los tres requisitos cumplidos.

### 3.2 Levantar el broker `Mosquitto`

En la carpeta `conecta-datalogger` crea el archivo de configuración:

```text title="mosquitto.conf"
listener 1883
allow_anonymous true
```

En una terminal de PowerShell, dentro de esa carpeta:

```powershell
& "C:\Program Files\mosquitto\mosquitto.exe" -c mosquitto.conf -v
```

En una **segunda** terminal, suscríbete a todo; en una **tercera**, publica una prueba:

```powershell
& "C:\Program Files\mosquitto\mosquitto_sub.exe" -h localhost -t "conecta/#" -v
& "C:\Program Files\mosquitto\mosquitto_pub.exe" -h localhost -t "conecta/prueba" -m "hola"
```

**Producto del paso:** la segunda terminal muestra `conecta/prueba hola`.

**Error frecuente:** `Error: Only one usage of each socket address`. Ya hay un servicio de Mosquitto usando el puerto 1883: detén el servicio **Mosquitto Broker** en *Servicios* de Windows y vuelve a ejecutar el comando.

!!! warning "Solo para el laboratorio"
    `allow_anonymous true` deja entrar a cualquiera. En la S8 agregarás usuario, contraseña y cifrado.

### 3.3 Publicar desde la `ESP32` (`conecta-nodo` v0.3)

El nodo publica sus lecturas y, con `COMPARAR = true`, alterna HTTP y MQTT para medirlos. Reemplaza la red, la clave y la IP:

```cpp title="S04_nodo_v03.ino"
#include <WiFi.h>
#include <HTTPClient.h>
#include <PubSubClient.h>
#include <DHT.h>

const char* WIFI_SSID  = "TU_RED";
const char* WIFI_CLAVE = "TU_CLAVE";
const char* PC_IP      = "192.168.1.50";   // IP de tu laptop: broker y Flask
const char* NODO       = "conecta-01";
const bool  COMPARAR   = true;             // true: alterna HTTP y MQTT; false: solo MQTT

DHT dht(4, DHT22);
WiFiClient red;
PubSubClient mqtt(red);
char topicLecturas[48], topicEstado[48];
unsigned long ciclo = 0;

void conectarWiFi() {
  WiFi.begin(WIFI_SSID, WIFI_CLAVE);
  Serial.print("Conectando a Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.printf("\nConectado. IP del nodo: %s\n", WiFi.localIP().toString().c_str());
}

void conectarMQTT() {
  while (!mqtt.connected()) {
    Serial.print("Conectando al broker... ");
    // Último deseo: si el nodo desaparece, el broker publica "offline" por él (retenido)
    if (mqtt.connect(NODO, topicEstado, 1, true, "offline")) {
      mqtt.publish(topicEstado, "online", true);
      Serial.println("ok");
    } else {
      Serial.printf("falló (estado %d). Reintento en 3 s\n", mqtt.state());
      delay(3000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  dht.begin();
  snprintf(topicLecturas, sizeof(topicLecturas), "conecta/%s/lecturas", NODO);
  snprintf(topicEstado,   sizeof(topicEstado),   "conecta/%s/estado",   NODO);
  conectarWiFi();
  mqtt.setServer(PC_IP, 1883);
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) conectarWiFi();
  if (!mqtt.connected()) conectarMQTT();
  mqtt.loop();                                   // mantiene viva la conexión

  static unsigned long ultimo = 0;
  if (millis() - ultimo < 10000) return;         // cada 10 s, sin bloquear con delay()
  ultimo = millis();

  float t = dht.readTemperature(), h = dht.readHumidity();
  if (isnan(t) || isnan(h)) { Serial.println("Error de lectura"); return; }

  char json[96];
  snprintf(json, sizeof(json), "{\"nodo\":\"%s\",\"t\":%.1f,\"h\":%.1f}", NODO, t, h);

  unsigned long t0 = micros();
  if (COMPARAR && ciclo % 2 == 0) {
    char url[64];
    snprintf(url, sizeof(url), "http://%s:5000/api/lecturas", PC_IP);
    HTTPClient http;
    http.begin(url);
    http.addHeader("Content-Type", "application/json");
    int codigo = http.POST(json);
    http.end();
    Serial.printf("[HTTP] %d en %.1f ms\n", codigo, (micros() - t0) / 1000.0);
  } else {
    bool ok = mqtt.publish(topicLecturas, json);  // QoS 0
    Serial.printf("[MQTT] %s en %.1f ms\n", ok ? "enviado" : "fallo", (micros() - t0) / 1000.0);
  }
  ciclo++;
}
```

En la terminal de `mosquitto_sub` deben aparecer `conecta/conecta-01/estado online` y, cada 20 s, una línea de `conecta/conecta-01/lecturas`.

**Producto del paso:** Monitor serie con líneas `[HTTP] 201` y `[MQTT] enviado` alternadas.

**Error frecuente:** `falló (estado -2)`. El nodo no llega al broker: la IP está mal, el Firewall de Windows bloquea el puerto 1883 (permite `mosquitto.exe` en **redes privadas**) o Mosquitto se inició sin `-c mosquitto.conf`. Sin ese archivo, Mosquitto 2 solo acepta conexiones de la propia laptop.

### 3.4 Guardar los mensajes con `suscriptor.py`

Este programa hace, para MQTT, el trabajo que Flask hacía para HTTP: se suscribe a las lecturas de todos los nodos y las guarda en la tabla de la S3. Créalo en la misma carpeta que `conecta.db`:

```python title="suscriptor.py"
import json
import sqlite3
from datetime import datetime
import paho.mqtt.client as mqtt

BD = "conecta.db"   # la misma base de datos de la S3

with sqlite3.connect(BD) as con:
    con.execute("""CREATE TABLE IF NOT EXISTS lecturas (
        id INTEGER PRIMARY KEY AUTOINCREMENT, nodo TEXT NOT NULL,
        temperatura REAL NOT NULL, humedad REAL, recibido_en TEXT NOT NULL)""")

def al_conectar(cliente, userdata, flags, reason_code, properties):
    print("Conectado al broker:", reason_code)
    cliente.subscribe([("conecta/+/lecturas", 0), ("conecta/+/estado", 0)])

def al_recibir(cliente, userdata, msg):
    nodo = msg.topic.split("/")[1]              # conecta/<nodo>/...
    if msg.topic.endswith("/estado"):
        print(f"[ESTADO] {nodo}: {msg.payload.decode()}")
        return
    try:
        d = json.loads(msg.payload)
        with sqlite3.connect(BD) as con:
            con.execute(
                "INSERT INTO lecturas (nodo, temperatura, humedad, recibido_en) VALUES (?, ?, ?, ?)",
                (nodo, d["t"], d.get("h"), datetime.now().isoformat(timespec="seconds")),
            )
        print("Guardado:", msg.topic, d)
    except (ValueError, KeyError) as e:
        print("Mensaje inválido:", msg.payload, e)

cliente = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
cliente.on_connect = al_conectar
cliente.on_message = al_recibir
cliente.connect("localhost", 1883)
cliente.loop_forever()
```

Deja corriendo a la vez `mosquitto`, `servidor.py` y `suscriptor.py`. En `/api/lecturas` verás filas que llegan por los dos caminos.

**Producto del paso:** terminal de `suscriptor.py` con líneas `Guardado:` y `/api/lecturas` con una lectura nueva cada 10 s.

**Error frecuente:** `TypeError: al_conectar() missing 1 required positional argument`. Tienes instalada la versión 1 de `paho-mqtt`, que llama a estas funciones con otros argumentos: ejecuta `pip install --upgrade paho-mqtt`.

### 3.5 Medir y comparar HTTP y MQTT

Con el nodo en `COMPARAR = true` durante 5 minutos, completa la Tabla 4:

1. **Tiempo de envío:** promedia diez valores `[HTTP]` y diez `[MQTT]` del Monitor serie.
2. **Receptor apagado:** detén `servidor.py` un minuto y luego `suscriptor.py` otro minuto. Observa el Monitor serie y cuenta las filas que faltan.
3. **Nodo desconectado:** desconecta el cable USB de la `ESP32`. Unos 20 segundos después, `mosquitto_sub` mostrará `conecta/conecta-01/estado offline`.

**Tabla 4. Medición propia de HTTP y MQTT**

| Prueba | HTTP | MQTT |
|---|---|---|
| Tiempo promedio de envío (ms) | | |
| ¿El nodo sabe si el dato se guardó? | | |
| Si el receptor se apaga, ¿qué ve el nodo y qué se pierde? | | |
| ¿El sistema se entera de que el nodo se desconectó? | | |
| Bytes por lectura (Figura 7) | ≈ 460 | ≈ 77 |

*Nota.* Elaboración propia. Completa las celdas vacías con tus mediciones.

Lo que debes notar: MQTT es mucho más rápido porque, con QoS 0, **no espera confirmación**. Por eso, cuando apagaste `suscriptor.py`, el nodo siguió diciendo `enviado` y esas lecturas se perdieron: **enviado no es lo mismo que guardado**. HTTP tarda más, pero su `201` confirma que el dato se guardó.

**Producto del paso:** Tabla 4 completa y captura del mensaje `offline`.

### 3.6 Elaborar la tabla comparativa aplicada a tu caso

En equipo, copia las filas de la Tabla 3 y agrega una columna: **"¿Qué necesita nuestra invención?"**. Para cada característica, escribe un requisito medible (por ejemplo: "la alerta debe llegar en menos de 30 s"; "el nodo funciona una semana con batería"). Cierra con una fila **Protocolo elegido** y justifícalo con tus mediciones de la Tabla 4.

**Producto del paso:** tabla comparativa del equipo con el protocolo elegido.

### 3.7 Defender el espacio libre de novedad y la idea elegida

Una invención es **nueva** si ningún documento anterior describe **todas** sus características técnicas juntas. Para mostrarlo se arma una **matriz de novedad**: en las filas, los antecedentes más parecidos de tu tabla de quince; en las columnas, las características de tu idea. El **espacio libre** es la característica, o la combinación, que ningún antecedente cubre completa (Tabla 5).

**Tabla 5. Ejemplo de matriz de novedad**

| Antecedente | C1. Mide aire y suelo | C2. Predice la helada en el propio nodo | C3. Avisa sin internet, por red local | C4. Activa una protección |
|---|:---:|:---:|:---:|:---:|
| A. Estación meteorológica comercial | ✔ | ✘ | ✘ | ✘ |
| B. Sistema de riego antiheladas | ✔ | ✘ | ✘ | ✔ |
| C. Aplicación de pronóstico agrícola | ✘ | ✔ | ✘ | ✘ |
| D. Red de sensores con alerta por SMS | ✔ | ✘ | ✔ | ✘ |

*Nota.* Ejemplo ilustrativo. Ningún antecedente reúne C1, C2 y C3 a la vez: ese es el espacio libre. En tu matriz usa los números de publicación reales de tu tabla de quince antecedentes.

Cada equipo defiende ante el docente en **5 minutos**:

1. El problema técnico (ficha de la S3) en una frase.
2. La matriz de novedad con al menos cinco antecedentes.
3. La idea elegida entre las tres candidatas de la S2, y por qué es viable con el kit.

El docente aprueba la idea o pide ajustes, que el equipo anota con fecha en el cuaderno de laboratorio.

!!! warning "La matriz no va al repositorio público"
    La matriz describe lo que hace nueva a tu invención. Si la publicas antes de postular, podrías afectar su novedad. Entrégala solo en el PDF al docente y guárdala en el cuaderno de laboratorio.

**Producto del paso:** idea aprobada o con observaciones, registrada en el cuaderno de laboratorio.

**Evidencia de aprendizaje:** Monitor serie con envíos HTTP y MQTT, terminal de `suscriptor.py` guardando, mensaje `offline`, Tabla 4 medida, tabla comparativa del equipo y matriz de novedad (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Datalogger definitivo:** cambia el `DHT22` por los sensores definitivos de **tu** invención y publica por MQTT en `<proyecto>/<nodo>/lecturas`. Adapta la tabla y `al_recibir()` a tus variables (una columna por variable).
2. **Dataset propio:** registra al menos 12 horas continuas, idealmente una noche completa, y exporta la tabla a CSV. Si no puedes dejar la laptop encendida, guarda las lecturas en la microSD del kit y cárgalas luego a la base de datos.
3. **Tabla comparativa final** del equipo (paso 3.6), con las observaciones de la clase.
4. **Acta de elección de la idea:** idea elegida, matriz de novedad corregida con las observaciones del docente y fecha de aprobación.

### 4.2 Propósito

Contar con el datalogger definitivo de tu invención y con su primer dataset largo: serán la evidencia de experimentación del producto de la Unidad 1 y la base del modelo de inteligencia artificial de la Unidad 3.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S04_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
En el paso 3.5 el nodo dijo "enviado" mientras las lecturas se perdían. ¿Qué mensaje de
tu invención no puede perderse y qué harías (protocolo, QoS o respaldo) para garantizarlo?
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
- El datalogger usa los sensores definitivos de la invención y guarda por MQTT en la base de datos.
- El CSV tiene al menos 12 horas continuas de lecturas del nodo propio.
- La tabla comparativa tiene requisitos medibles y justifica el protocolo con mediciones propias.
- El acta incluye la matriz de novedad con al menos cinco antecedentes con número de publicación.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué el nodo y `suscriptor.py` no necesitan conocer la IP del otro?
2. Con tu Tabla 4: ¿por qué MQTT tardó menos y qué sacrificó para lograrlo?
3. ¿Qué característica de tu matriz de novedad no cubre ningún antecedente?

### 4.6 Rúbrica de evaluación

**Tabla 6. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Claridad y precisión | 25 | Requisitos medibles en la tabla comparativa; espacio libre de novedad delimitado con precisión. | Tabla o matriz con omisiones menores. | Requisitos vagos o espacio libre poco claro. | Sin tabla comparativa o sin matriz. | |
| 2. Rigor técnico | 25 | Datalogger con los sensores definitivos y 12 horas de datos; mediciones propias; antecedentes verificables. | Datalogger funcional con menos datos o mediciones incompletas. | Datalogger parcial o sin mediciones propias. | Sin datalogger funcional. | |
| 3. Creatividad y presentación | 25 | Informe ordenado, capturas válidas y tablas claras. | Informe ordenado con detalles menores. | Informe desordenado o capturas incompletas. | Sin estructura o sin capturas válidas. | |
| 4. Comprensión de los protocolos de comunicación* | 25 | Explica publicación-suscripción, QoS y LWT, y justifica su protocolo con datos. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** HTTP pregunta y espera; MQTT publica y el broker reparte. Elige según latencia, consumo y fiabilidad, y recuerda que enviado no es lo mismo que guardado.

**Dinámica participativa:** "¿Pregunta o avisa?": el docente nombra un mensaje del proyecto (lectura, alerta, historial, orden al relé) y los equipos responden con los dedos: uno para HTTP, dos para MQTT.

**Metacognición:** ¿Qué parte de tu decisión de protocolo se basó en tus mediciones y cuál en suposiciones?

**Proyección:** en la S5 presentarás el datalogger con los sensores de tu invención, su dataset y el reporte de antecedentes con la idea elegida.

## Bibliografía

- Al-Fuqaha, A., Guizani, M., Mohammadi, M., Aledhari, M. y Ayyash, M. (2015). Internet of Things: A survey on enabling technologies, protocols, and applications. *IEEE Communications Surveys & Tutorials, 17*(4), 2347-2376. <https://doi.org/10.1109/COMST.2015.2444095>
- Fielding, R., Nottingham, M. y Reschke, J. (Eds.). (2022). *HTTP semantics* (RFC 9110). Internet Engineering Task Force. <https://doi.org/10.17487/RFC9110>
- Light, R. A. (2017). Mosquitto: Server and client implementation of the MQTT protocol. *Journal of Open Source Software, 2*(13), 265. <https://doi.org/10.21105/joss.00265>
- OASIS. (2014). *MQTT version 3.1.1*. OASIS Standard. <http://docs.oasis-open.org/mqtt/mqtt/v3.1.1/mqtt-v3.1.1.html>
- O'Leary, N. (2020). *PubSubClient* (versión 2.8) [Software]. <https://github.com/knolleary/pubsubclient>
- Shelby, Z., Hartke, K. y Bormann, C. (2014). *The Constrained Application Protocol (CoAP)* (RFC 7252). Internet Engineering Task Force. <https://doi.org/10.17487/RFC7252>
