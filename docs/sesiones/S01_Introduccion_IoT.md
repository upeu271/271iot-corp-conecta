# S1 - Introducción a IoT y contextualización

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Imagina a una familia productora de papa en una comunidad del altiplano. Una noche despejada de junio la temperatura cae por debajo de cero grados y, al amanecer, las hojas del cultivo están quemadas. La familia sabía que "podía helar", pero nadie le avisó *cuándo* ni *cuánto*, y no tuvo tiempo de proteger la chacra. El problema no es la falta de conocimiento sobre las heladas, sino la falta de **datos medidos en el propio campo, en el momento justo, que lleguen a quien debe actuar**.

Este semestre vas a resolver un problema de ese tipo: conectar el mundo físico (lo que pasa en una chacra, una casa, un aula o una fábrica) con sistemas que miden, transmiten, analizan y actúan. Y no solo vas a construir un prototipo: vas a convertirlo en una **invención propia** que tu equipo postulará al Programa Patenta.

### 1.2 Índice

1. Definición y evolución histórica del Internet de las Cosas.
2. Aplicaciones y tendencias actuales del Internet de las Cosas.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Explicar y ejemplificar** qué es el Internet de las Cosas (IoT, *Internet of Things*), cómo evolucionó y en qué sectores se aplica hoy, **y organizar** a tu equipo para el reto del semestre: una invención IoT propia, postulable al Programa Patenta del INDECOPI.

### 1.4 Producto de sesión

Al terminar la sesión, tu equipo tendrá:

- El **equipo conformado** (dos o tres integrantes) con roles asignados.
- El **repositorio del proyecto** creado en GitHub a partir de la plantilla del curso (`271iot-corp-<proyecto>`), con sus `topics`.
- El **acuerdo de titularidad y compromiso de confidencialidad** firmado por todos los integrantes.
- El **cuaderno de laboratorio fechado** abierto (`docs/cuaderno.md` en el repositorio y su versión en papel).
- Un **mapa IoT** del sistema de referencia `CONECTA`, que identifica sus elementos: sensores, `ESP32`, red, nube, aplicación y actuador.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lee la sumilla y el Anexo del sílabo (articulación con el Programa Patenta). Anota un problema de tu entorno que creas que podría resolverse midiendo algo. | Sílabo 2027-1; sitio del Programa Patenta (<https://www.patenta.pe>); Recomendación ITU-T Y.2060 (secciones 3 y 6). |
| Clase presencial | Exposición dialogada con el caso de las heladas, análisis del sistema `CONECTA` y trabajo en equipos para organizar el proyecto del semestre. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Revisión del mapa IoT y del acuerdo firmado al cierre de la clase; entrega del informe de la actividad autónoma. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la helada que nadie midió

En las zonas altoandinas del Perú, las heladas son un fenómeno recurrente entre mayo y agosto. El Servicio Nacional de Meteorología e Hidrología del Perú (SENAMHI) emite avisos meteorológicos regionales que anuncian descensos de temperatura; sin embargo, esos avisos cubren áreas amplias, mientras que la temperatura que realmente afecta al cultivo puede variar de una parcela a otra según la altitud, la pendiente o la cercanía a un río o a un lago.

Un productor que recibe un aviso general no sabe si su parcela, en particular, llegará a temperaturas dañinas esa noche. Si tuviera un pequeño dispositivo en su chacra que midiera temperatura y humedad cada pocos minutos, enviara esos datos a internet y le avisara al celular cuando la tendencia anuncia una helada, podría activar una medida de protección a tiempo (riego, cobertura o calefacción).

Ese dispositivo, la red que lo conecta, el servidor que guarda los datos, el modelo que predice y el aviso que llega al productor forman, juntos, **un sistema IoT**. En este curso lo llamamos `CONECTA` y lo construiremos sesión a sesión como ejemplo; tú harás lo mismo con tu propia invención.

Observa en la Figura 1 qué pasa durante una noche de helada cuando la chacra **sí** tiene un sensor conectado.

**Figura 1. Una noche de helada medida por CONECTA**

<div class="cx-figura cx-helada" data-duracion="8" data-horas="18:00,19:00,20:00,21:00,22:00,23:00,00:00,01:00,02:00,03:00,04:00,05:00,06:00">
<svg viewBox="0 0 620 270" role="img" aria-label="Curva de temperatura de 18:00 a 06:00 que baja de 10 °C a menos 3,6 °C; CONECTA avisa a las 22:48 y la helada empieza a la 01:12">
<rect class="cx-zona-helada" x="50" y="164" width="540" height="72"/>
<line class="cx-rejilla" x1="50" y1="44" x2="590" y2="44"/><line class="cx-rejilla" x1="50" y1="104" x2="590" y2="104"/><line class="cx-rejilla" x1="50" y1="224" x2="590" y2="224"/>
<line class="cx-umbral" x1="50" y1="140" x2="590" y2="140"/>
<line class="cx-cero" x1="50" y1="164" x2="590" y2="164"/>
<line class="cx-eje" x1="50" y1="20" x2="50" y2="236"/><line class="cx-eje" x1="50" y1="236" x2="590" y2="236"/>
<text class="cx-etq" x="44" y="48" text-anchor="end">10 °C</text><text class="cx-etq" x="44" y="108" text-anchor="end">5 °C</text><text class="cx-etq" x="44" y="144" text-anchor="end">2 °C</text><text class="cx-etq" x="44" y="168" text-anchor="end">0 °C</text><text class="cx-etq" x="44" y="228" text-anchor="end">−5 °C</text>
<text class="cx-etq" x="50" y="254" text-anchor="middle">18:00</text><text class="cx-etq" x="140" y="254" text-anchor="middle">20:00</text><text class="cx-etq" x="230" y="254" text-anchor="middle">22:00</text><text class="cx-etq" x="320" y="254" text-anchor="middle">00:00</text><text class="cx-etq" x="410" y="254" text-anchor="middle">02:00</text><text class="cx-etq" x="500" y="254" text-anchor="middle">04:00</text><text class="cx-etq" x="590" y="254" text-anchor="middle">06:00</text>
<text class="cx-etq" x="585" y="157" text-anchor="end">umbral de aviso: 2 °C</text>
<text class="cx-etq" x="585" y="230" text-anchor="end">❄ zona de helada</text>
<path class="cx-curva" d="M50,44 L95,74 L140,98 L185,116 L230,130.4 L275,142.4 L320,152 L365,161.6 L410,173.6 L455,186.8 L500,200 L545,207.2 L590,202.4"/>
<g class="cx-marca" data-t="0.4"><circle cx="266" cy="140" r="7" fill="#f9a825"/><text x="276" y="100" font-size="13" font-weight="700">📲 22:48 · CONECTA avisa: riesgo de helada</text></g>
<g class="cx-marca" data-t="0.6"><circle cx="374" cy="164" r="7" fill="#1565c0"/><text x="388" y="128" font-size="13" font-weight="700">❄ 01:12 · la temperatura llega a 0 °C</text></g>
<g class="cx-marca" data-t="0.64"><line x1="266" y1="70" x2="374" y2="70" stroke="#2e7d32" stroke-width="3"/><line x1="266" y1="62" x2="266" y2="78" stroke="#2e7d32" stroke-width="3"/><line x1="374" y1="62" x2="374" y2="78" stroke="#2e7d32" stroke-width="3"/><text x="320" y="58" font-size="12" font-weight="700" text-anchor="middle" fill="#2e7d32">⏱ 2 h 24 min para proteger el cultivo</text></g>
<g class="cx-marca" data-t="0.95"><circle cx="545" cy="207.2" r="6" fill="#c62828"/><text x="535" y="196" font-size="12" font-weight="700" text-anchor="end">mínima: −3,6 °C (05:00)</text></g>
<text class="cx-reloj" x="590" y="22" text-anchor="end">🕒 18:00</text>
</svg>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Ver la noche otra vez</button></div>
<div class="cx-nota"><i>Nota.</i> Datos ilustrativos, elaborados para explicar el caso; no corresponden a una medición real.</div>
</div>

Sin el sensor, la familia solo habría visto la helada al amanecer. Con el sensor, tuvo más de dos horas para actuar. **Esa diferencia es el valor del IoT.**

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Qué objetos de tu casa o de tu entorno ya están "conectados" a internet? ¿Qué miden o qué controlan?

**Comprensión**

1. En el caso, ¿por qué un aviso regional no basta para proteger una parcela concreta? ¿Qué aporta medir en el mismo lugar?
2. Identifica en el caso qué parte *mide*, qué parte *transmite*, qué parte *decide* y qué parte *actúa*.

### 1.7 Ubicación en el curso

- Unidad: U1 - Fundamentos de Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Datalogger funcional con los sensores de la invención, dataset propio persistido en base de datos y reporte de búsqueda de antecedentes con la idea elegida.
- Avance del producto en esta sesión: equipo conformado, repositorio creado, titularidad y confidencialidad acordadas, cuaderno de laboratorio abierto y primera lista de problemas candidatos.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S1</span></div><div class="cx-txt"><b>Reto, equipo y titularidad</b>Equipo, repositorio, acuerdo de titularidad y cuaderno de laboratorio.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S2</span></div><div class="cx-txt"><b>Sensores en la ESP32 y búsqueda de patentes</b>Primer sensor leído por la ESP32; tres ideas candidatas.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S3</span></div><div class="cx-txt"><b>Cadena sensor, red y base de datos</b>El dato llega a una base de datos; ficha de problema técnico.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S4</span></div><div class="cx-txt"><b>MQTT y HTTP y elección de la idea</b>Envío por protocolos IoT; defensa del espacio libre de novedad.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S5</span></div><div class="cx-txt"><b>Datalogger y reporte de antecedentes</b>Producto de la Unidad 1.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. Recorrido de un dato en el sistema CONECTA**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 260" role="img" aria-label="Ciclo del dato: mundo físico, sensor, conecta-nodo, gateway, nube, inteligencia artificial, aplicación, actuador y de vuelta al mundo físico">
<path id="cx-ruta-s01" class="cx-ruta" d="M70,130 V60 H760 V200 H70 Z"/>
<circle class="cx-paquete" r="7"><animateMotion dur="10s" repeatCount="indefinite" begin="0s"><mpath href="#cx-ruta-s01"/></animateMotion></circle>
<circle class="cx-paquete" r="7"><animateMotion dur="10s" repeatCount="indefinite" begin="-3.3s"><mpath href="#cx-ruta-s01"/></animateMotion></circle>
<circle class="cx-paquete" r="7"><animateMotion dur="10s" repeatCount="indefinite" begin="-6.6s"><mpath href="#cx-ruta-s01"/></animateMotion></circle>
<g transform="translate(70,130)"><g class="cx-nodo" data-orden="1" data-tit="Mundo físico" data-info="Todo empieza aquí: durante la noche la temperatura del aire baja en la chacra. Es el fenómeno que queremos medir."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🌱</text><text class="cx-tit" y="19" text-anchor="middle">Mundo físico</text></g></g>
<g transform="translate(230,60)"><g class="cx-nodo" data-orden="2" data-tit="Sensor" data-info="Convierte la temperatura y la humedad en una señal eléctrica que el microcontrolador puede leer. Lo verás en la S2."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🌡️</text><text class="cx-tit" y="19" text-anchor="middle">Sensor</text></g></g>
<g transform="translate(400,60)"><g class="cx-nodo" data-orden="3" data-tit="conecta-nodo (ESP32)" data-info="El microcontrolador lee el sensor cada pocos minutos, le agrega la fecha y la hora y empaqueta el dato para enviarlo. S2 y S3."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📟</text><text class="cx-tit" y="19" text-anchor="middle">ESP32</text></g></g>
<g transform="translate(570,60)"><g class="cx-nodo" data-orden="4" data-tit="Gateway" data-info="Recibe los datos de uno o varios nodos por Wi-Fi o ESP-NOW y los pasa a internet. Lo verás en la S6."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📶</text><text class="cx-tit" y="19" text-anchor="middle">Gateway</text></g></g>
<g transform="translate(760,60)"><g class="cx-nodo" data-orden="5" data-tit="Nube" data-info="Un servidor recibe el dato (por ejemplo, con MQTT o HTTP) y lo guarda en una base de datos. S3, S4 y S7."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">☁️</text><text class="cx-tit" y="19" text-anchor="middle">Nube</text></g></g>
<g transform="translate(760,200)"><g class="cx-nodo" data-orden="6" data-tit="Inteligencia artificial" data-info="Un modelo analiza la tendencia de la temperatura y estima si habrá helada en las próximas horas. S11 y S12."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🧠</text><text class="cx-tit" y="19" text-anchor="middle">IA</text></g></g>
<g transform="translate(520,200)"><g class="cx-nodo" data-orden="7" data-tit="Aplicación" data-info="El dashboard muestra los datos en tiempo real y envía la alerta al celular del productor. Lo verás en la S7."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📱</text><text class="cx-tit" y="19" text-anchor="middle">Aplicación</text></g></g>
<g transform="translate(280,200)"><g class="cx-nodo" data-orden="8" data-tit="Actuador" data-info="Un relé enciende el riego o la calefacción para proteger el cultivo: el sistema vuelve a actuar sobre el mundo físico y el ciclo se cierra. S9."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">💧</text><text class="cx-tit" y="19" text-anchor="middle">Actuador</text></g></g>
</svg>
<div class="cx-leyenda">Los puntos amarillos son <b>datos</b> que viajan por el sistema. Pulsa <b>▶ Reproducir recorrido</b> o haz clic en cualquier bloque para saber qué hace.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: el sistema empieza y termina en el mundo físico. Los **sensores** convierten un fenómeno (la temperatura) en una señal; el **microcontrolador** la lee y la empaqueta; la **red** la lleva hasta internet; la **nube** la guarda y la procesa; la **aplicación** la muestra a las personas y el **análisis** decide si hay riesgo; finalmente, el **actuador** devuelve una acción al mundo físico. Hoy no programaremos nada de esto: aprenderás a reconocer cada pieza, porque durante el semestre construirás una por una.

### 2.2 Definición y evolución histórica del Internet de las Cosas

**Definición.** La Unión Internacional de Telecomunicaciones (UIT) define el IoT como una infraestructura global para la sociedad de la información que permite ofrecer servicios avanzados interconectando cosas, físicas y virtuales, mediante tecnologías de la información y la comunicación interoperables (ITU-T, 2012). En palabras simples: **objetos físicos que miden o actúan, conectados a una red, cuyos datos se usan para tomar decisiones sin que una persona tenga que intervenir en cada paso**.

Para que algo sea "IoT" deben estar presentes tres ingredientes a la vez (Figura 4).

**Figura 4. Los tres ingredientes del IoT**

<div class="cx-figura cx-venn">
<svg viewBox="0 0 420 300" role="img" aria-label="Tres círculos superpuestos: mide o actúa, se conecta y usa el dato; en la intersección de los tres está el IoT">
<circle class="cx-c1" cx="160" cy="115" r="95"/>
<circle class="cx-c2" cx="260" cy="115" r="95"/>
<circle class="cx-c3" cx="210" cy="200" r="95"/>
<text class="cx-lbl l1" x="118" y="95" text-anchor="middle">🌡️ Mide o actúa</text>
<text class="cx-lbl l2" x="302" y="95" text-anchor="middle">📶 Se conecta</text>
<text class="cx-lbl l3" x="210" y="262" text-anchor="middle">🧠 Usa el dato</text>
<g class="cx-centro"><circle cx="210" cy="148" r="27" fill="#ffffff" stroke="#111" stroke-width="2"/><text x="210" y="155" font-size="19" text-anchor="middle">IoT</text></g>
</svg>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir animación</button></div>
<div class="cx-nota"><i>Nota.</i> Elaboración propia a partir de ITU-T (2012).</div>
</div>

**Tabla 2. Rasgos que definen un sistema IoT**

| Rasgo | Qué significa | Ejemplo en `CONECTA` |
|---|---|---|
| Percepción o acción física | El objeto mide una magnitud del mundo real o actúa sobre él. | Un sensor mide la temperatura del aire a nivel del cultivo. |
| Conectividad | El objeto se comunica con otros sistemas por una red. | La ESP32 envía la lectura por Wi-Fi o ESP-NOW. |
| Uso inteligente del dato | El dato se almacena, se analiza y genera una decisión o un servicio. | Si la tendencia anuncia una helada, se envía una alerta. |

*Nota.* Elaboración propia a partir de ITU-T (2012).

Un *smartphone* que solo navega por internet no es, por sí mismo, un sistema IoT; un termómetro digital que no se conecta a nada tampoco. El IoT aparece cuando **lo físico, la red y el dato** se juntan.

!!! tip "Idea clave"
    Si le falta uno de los tres ingredientes, no es IoT: es un aparato electrónico, una computadora conectada o una base de datos, pero no un sistema IoT.

**Pon a prueba la idea.** Decide si cada caso es o no un sistema IoT:

<div class="cx-quiz">
<div class="cx-preg" data-ops="Sí es IoT|No es IoT" data-resp="No es IoT"><div class="cx-enun">1. Un termómetro digital de cocina que muestra la temperatura en su pantalla.</div><div class="cx-fb">Mide, pero no se conecta a ninguna red y nadie usa sus datos en otro sistema.</div></div>
<div class="cx-preg" data-ops="Sí es IoT|No es IoT" data-resp="Sí es IoT"><div class="cx-enun">2. Un medidor de agua que envía cada hora el consumo a la empresa, y la empresa detecta fugas automáticamente.</div><div class="cx-fb">Mide (consumo), se conecta (envía cada hora) y usa el dato (detecta fugas): tiene los tres ingredientes.</div></div>
<div class="cx-preg" data-ops="Sí es IoT|No es IoT" data-resp="No es IoT"><div class="cx-enun">3. Una laptop con la que ves videos por internet.</div><div class="cx-fb">Está conectada, pero no mide ni actúa sobre el mundo físico: es una computadora en red.</div></div>
<div class="cx-preg" data-ops="Sí es IoT|No es IoT" data-resp="Sí es IoT"><div class="cx-enun">4. Una estación CONECTA que mide la temperatura en la chacra, la envía por Wi-Fi y alerta si hay riesgo de helada.</div><div class="cx-fb">Es el ejemplo completo: percepción, conectividad y uso inteligente del dato.</div></div>
<div class="cx-preg" data-ops="Sí es IoT|No es IoT" data-resp="No es IoT"><div class="cx-enun">5. Una cámara que graba en su memoria interna y nunca se conecta a una red.</div><div class="cx-fb">Percibe el mundo físico, pero sin conectividad sus datos no salen del aparato.</div></div>
<div class="cx-marcador"></div>
</div>

**Evolución histórica.** El IoT no nació de un día para otro; es la suma de varias tecnologías que maduraron en distintos momentos. Recorre la línea de tiempo de la Figura 5 y haz clic en cada hito para saber por qué importa.

**Figura 5. Hitos en la evolución del IoT**

<div class="cx-timeline">
<div class="cx-th"><span class="cx-anio">1969</span>Primera conexión de ARPANET, antecesora de internet.<div class="cx-det">Nace la idea de redes de computadoras que intercambian datos.</div></div>
<div class="cx-th"><span class="cx-anio">1982</span>En la Universidad Carnegie Mellon conectan una máquina expendedora de bebidas a la red para consultar si tenía latas frías.<div class="cx-det">Es uno de los primeros "objetos conectados" documentados: una cosa que informa su estado sin que alguien vaya a verla.</div></div>
<div class="cx-th"><span class="cx-anio">1999</span>Kevin Ashton usa la expresión <i>Internet of Things</i> en una presentación sobre etiquetas de identificación por radiofrecuencia (RFID) en la cadena de suministro.<div class="cx-det">Se pone nombre al concepto: que las cosas generen datos sin que una persona tenga que digitarlos.</div></div>
<div class="cx-th"><span class="cx-anio">1998-2012</span>Se estandariza y despliega el Protocolo de Internet versión 6 (IPv6).<div class="cx-det">Ofrece direcciones suficientes para conectar miles de millones de dispositivos.</div></div>
<div class="cx-th"><span class="cx-anio">2008-2009</span>Según Cisco, el número de dispositivos conectados supera al de personas en el planeta.<div class="cx-det">Se considera el "nacimiento" práctico del IoT.</div></div>
<div class="cx-th"><span class="cx-anio">2012</span>La UIT publica la Recomendación Y.2060 con una definición y un modelo de referencia del IoT.<div class="cx-det">El IoT se vuelve un campo con estándares formales.</div></div>
<div class="cx-th"><span class="cx-anio">2016 en adelante</span>Microcontroladores baratos con Wi-Fi y Bluetooth integrados (como la ESP32), redes de bajo consumo (LoRaWAN, NB-IoT) y nubes con servicios IoT.<div class="cx-det">Cualquier estudiante puede construir un prototipo IoT con pocos recursos: es lo que harás este semestre.</div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Adaptado de Ashton (2009), Evans (2011) e ITU-T (2012).</div>

**Ejemplo del proyecto.** `CONECTA` es posible gracias a esa evolución: hace veinte años, una estación de monitoreo en campo necesitaba equipos caros y un técnico que descargara los datos a mano. Hoy una ESP32 de bajo costo, un par de sensores y una conexión inalámbrica bastan para tener datos en tiempo real en el celular.

### 2.3 Aplicaciones y tendencias actuales del Internet de las Cosas

**Aplicaciones.** El IoT está presente en casi todos los sectores. Lo que cambia de uno a otro es *qué* se mide y *qué decisión* se toma con el dato.

Pasa el cursor (o toca, en el celular) cada tarjeta de la Figura 6 para darle la vuelta.

**Figura 6. Aplicaciones del IoT por sector**

<div class="cx-tarjetas">
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🌾</div><b>Agricultura</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Mide:</b> temperatura, humedad del suelo, radiación.</span><span><b>Decide:</b> cuándo regar o proteger el cultivo.</span><span><b>Ejemplo:</b> alerta de heladas, riego automático.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🏠</div><b>Hogar</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Mide:</b> puertas, movimiento, consumo eléctrico.</span><span><b>Decide:</b> encender luces, avisar de una intrusión.</span><span><b>Ejemplo:</b> domótica y vigilancia de viviendas.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🩺</div><b>Salud</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Mide:</b> pulso, oxigenación, caídas.</span><span><b>Decide:</b> avisar a un familiar o a un centro de salud.</span><span><b>Ejemplo:</b> monitoreo remoto de adultos mayores.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🏙️</div><b>Ciudad</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Mide:</b> tráfico, calidad del aire, nivel de contenedores.</span><span><b>Decide:</b> ajustar semáforos, programar rutas de recojo.</span><span><b>Ejemplo:</b> ciudades inteligentes.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🏭</div><b>Industria</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Mide:</b> vibración y temperatura de motores, consumo.</span><span><b>Decide:</b> programar un mantenimiento antes de una falla.</span><span><b>Ejemplo:</b> mantenimiento predictivo (IoT industrial).</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🌊</div><b>Medio ambiente</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Mide:</b> nivel de ríos, calidad del agua.</span><span><b>Decide:</b> emitir una alerta temprana.</span><span><b>Ejemplo:</b> monitoreo de cuencas y desbordes.</span></div></div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Elaboración propia.</div>

En la Universidad Peruana Unión ya se han desarrollado tesis con este enfoque, por ejemplo, sistemas domóticos para la vigilancia remota de viviendas (Mamani, 2019) y sistemas de control de accesos mediante IoT (Ccamerccoa, 2019).

**Tendencias actuales.** Las siguientes tendencias marcarán los temas del curso:

- **Inteligencia en el borde (*edge computing*) y TinyML:** el microcontrolador ya no solo mide; también analiza y decide sin esperar a la nube (lo verás en S7 y S12).
- **Redes de bajo consumo y largo alcance (LPWAN):** tecnologías como LoRaWAN y NB-IoT permiten nodos que funcionan meses con una batería y a kilómetros de distancia (S6).
- **IoT con inteligencia artificial:** modelos de aprendizaje automático que predicen eventos a partir de los datos de los sensores (S11 a S13).
- **Seguridad desde el diseño:** cada dispositivo conectado es una posible puerta de entrada para un atacante; la autenticación y el cifrado dejan de ser opcionales (S8).
- **Interoperabilidad y estándares:** iniciativas como el estándar Matter para el hogar buscan que dispositivos de distintas marcas hablen el mismo "idioma" (S4).
- **Regulación y ética:** las leyes de protección de datos personales y de inteligencia artificial alcanzan a los sistemas IoT (S14).

**Ejemplo del proyecto.** `CONECTA` combina varias tendencias: un nodo de bajo consumo en el campo, comunicación inalámbrica, nube, un modelo de inteligencia artificial que predice la helada y una alerta que llega al productor. Tu invención no tiene que ser sobre heladas, pero sí debe tener esa misma estructura: **medir, conectar, analizar y actuar**.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Organizar al equipo para el reto del semestre y analizar el sistema de referencia `CONECTA` (Producto de la sesión en 1.4).

**Propósito de la actividad:** que tu equipo arranque el semestre con las condiciones legales, técnicas y de organización que exige una invención postulable: quién es titular, qué se mantiene en reserva, dónde se registra cada avance y qué problema se quiere resolver.

**Orientaciones metodológicas:** se trabaja en equipos de dos o tres integrantes. El docente presenta el reto y cada paso; los equipos avanzan en paralelo y muestran su producto al final de cada paso antes de continuar.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Conformar el equipo y asignar roles.
- **3.3** Crear el repositorio del proyecto.
- **3.4** Firmar el acuerdo de titularidad y confidencialidad y abrir el cuaderno de laboratorio.
- **3.5** Elaborar el mapa IoT de `CONECTA` y listar problemas candidatos.

### 3.1 Verificar el punto de partida

Antes de empezar, cada integrante comprueba que tiene:

- Una cuenta de GitHub activa con foto de perfil o nombre real visible.
- Acceso al sitio del curso y al sílabo.
- Un cuaderno físico exclusivo para el curso (será el cuaderno de laboratorio).

**Producto del paso:** lista de verificación completa de cada integrante, anotada en la primera página del cuaderno.

### 3.2 Conformar el equipo y asignar roles

Formen equipos de dos o tres integrantes. Cada integrante asume un rol principal, sin dejar de participar en todo el proyecto:

**Tabla 3. Roles del equipo**

| Rol | Responsabilidad principal |
|---|---|
| Responsable de hardware | Sensores, microcontrolador, conexiones y montaje del prototipo. |
| Responsable de software y datos | Firmware, comunicación, base de datos y dashboard. |
| Responsable de documentación y patente | Cuaderno de laboratorio, búsqueda de antecedentes, ficha de postulación y documento técnico. |

En equipos de dos, un integrante asume dos roles.

**Producto del paso:** nombre provisional del proyecto y tabla de roles con los nombres de los integrantes.

### 3.3 Crear el repositorio del proyecto

1. Un integrante crea el repositorio en la organización del curso a partir de la plantilla, con el nombre `271iot-corp-<proyecto>` (por ejemplo, `271iot-corp-conecta`).
2. Invita a los demás integrantes como colaboradores.
3. Agrega los `topics` indicados en la Guía del Proyecto Sello (`semestre-2027-1`, `iot`, `tipo-ps`, `seccion-g<n>`, `grupo-<numero>-<nombre-proyecto>`, entre otros).
4. Cada integrante clona el repositorio y hace un primer *commit* con su nombre en la sección **Equipo** del `README.md`.

**Producto del paso:** repositorio creado, con un *commit* de cada integrante.

**Error frecuente:** el *commit* aparece con un usuario desconocido o sin foto. La causa es que `git config user.email` no coincide con el correo de tu cuenta de GitHub; corrígelo antes de seguir, porque los *commits* son parte de la evidencia de tu aporte individual.

### 3.4 Firmar el acuerdo de titularidad y confidencialidad y abrir el cuaderno de laboratorio

Una invención solo puede patentarse si **no se ha divulgado antes** de presentar la solicitud. Por eso, desde hoy:

- **Acuerdo de titularidad:** documento breve que indica quiénes son los inventores, en qué proporción participan y cómo se tomarán las decisiones sobre la invención. Lo firman todos los integrantes.
- **Compromiso de confidencialidad:** los detalles técnicos de la invención (en especial, lo que la hace novedosa) no se publican en redes sociales, ferias ni repositorios públicos hasta que el equipo y el docente lo indiquen. El repositorio público muestra el avance del curso, no el secreto de la invención.
- **Cuaderno de laboratorio:** cada página lleva fecha, firma de quien escribe y descripción de lo que se hizo, se probó o se decidió. No se arrancan hojas ni se borra; lo que está mal se tacha con una línea y se explica. Es la prueba de **cuándo** y **quién** tuvo cada idea.

**Producto del paso:** acuerdo firmado por todos y primera entrada fechada del cuaderno ("S1: conformación del equipo y reglas del proyecto").

**Error frecuente:** subir al repositorio público la descripción detallada de la idea. Si ocurre, avisa al docente de inmediato; la divulgación puede afectar la novedad de la invención.

### 3.5 Elaborar el mapa IoT de `CONECTA` y listar problemas candidatos

1. En una hoja, dibuja el sistema `CONECTA` siguiendo la Figura 3 y escribe en cada bloque qué hace y qué tecnología usaría.
2. Clasifica cada elemento según el rasgo IoT que cumple (Tabla 2): percepción o acción, conectividad o uso inteligente del dato.
3. En equipo, propongan **cinco problemas de su entorno** (hogar, campo, universidad, salud, ciudad) que podrían resolverse con el mismo esquema: medir, conectar, analizar y actuar. Para cada uno, indiquen qué se mediría y qué decisión se tomaría.

**Producto del paso:** mapa IoT de `CONECTA` y tabla de cinco problemas candidatos.

**Evidencia de aprendizaje:** fotografía del mapa IoT y del acuerdo firmado, enlace al repositorio con los *commits* de todos y la tabla de problemas candidatos (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Investiga cómo se está aplicando el IoT en el mundo real y relaciona esos casos con los problemas candidatos de tu equipo.

1. Busca **tres noticias o artículos actuales** (de 2024 en adelante) sobre implementaciones de IoT en sectores distintos. Para cada uno, completa: sector, problema que resuelve, qué mide, cómo se conecta, qué decisión se toma y fuente (en formato APA 7).
2. Elabora el mapa IoT de **uno** de tus tres casos, con la misma estructura de la Figura 3.
3. Revisa los cinco problemas candidatos de tu equipo y elige los **tres** con más potencial. Justifica tu elección en dos o tres líneas por problema.
4. Sube al repositorio el acuerdo firmado (escaneado) en una carpeta privada o entrégalo al docente, según se indique, y registra en el cuaderno de laboratorio la entrada de esta actividad.

### 4.2 Propósito

Que reconozcas los elementos de un sistema IoT en casos reales y empieces a delimitar el problema técnico que tu invención resolverá, con evidencia de que la idea nace de tu equipo.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S01_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
De los tres casos que investigaste, ¿cuál se parece más al problema que quiere resolver tu
equipo? ¿Qué elemento de ese sistema (sensor, red, nube, análisis o actuador) crees que será
el más difícil de construir en tu propio prototipo y por qué?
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
- Presenta tres casos de sectores distintos, de 2024 en adelante, con su fuente en APA 7.
- Incluye el mapa IoT de un caso con los elementos de la Figura 3 identificados.
- Presenta los tres problemas candidatos elegidos con su justificación.
- Muestra el enlace al repositorio del equipo con un *commit* propio.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué un termómetro digital que no se conecta a nada no es un sistema IoT? ¿Qué le faltaría para serlo?
2. En uno de tus casos investigados, señala qué elemento mide, cuál transmite, cuál decide y cuál actúa.
3. ¿Por qué tu equipo no debe publicar todavía los detalles de su idea en el repositorio público?

### 4.6 Rúbrica de evaluación

**Tabla 4. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Claridad y precisión | 25 | Describe los tres casos y el mapa IoT con todos sus elementos correctamente identificados y delimita con claridad los problemas candidatos. | Describe los casos y el mapa con uno o dos elementos imprecisos. | Describe los casos de forma general; el mapa omite varios elementos. | Descripción confusa o incompleta; no presenta el mapa. | |
| 2. Rigor técnico | 25 | Usa la terminología IoT con precisión y cita todas las fuentes en APA 7; las fuentes son actuales y confiables. | Terminología correcta con errores menores de cita. | Terminología imprecisa o fuentes sin formato. | Sin fuentes o con conceptos errados. | |
| 3. Creatividad y presentación | 25 | Informe ordenado, con capturas válidas (reloj y usuario), mapa claro y problemas candidatos originales y bien justificados. | Informe ordenado con detalles menores de presentación. | Informe desordenado o con capturas incompletas. | Informe sin estructura o sin capturas válidas. | |
| 4. Comprensión del concepto de IoT y del reto del semestre* | 25 | Responde las preguntas de defensa con seguridad y explica la importancia de la confidencialidad y del cuaderno de laboratorio. | Responde con errores menores. | Responde de forma parcial o memorística. | No logra responder. | |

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

**Resumen breve:** el IoT une tres cosas: objetos que miden o actúan, una red que los conecta y un uso inteligente del dato. Es el resultado de décadas de evolución (internet, RFID, IPv6, microcontroladores baratos) y hoy se aplica en agricultura, salud, hogar, industria y ciudades. Tu equipo ya tiene repositorio, roles, acuerdo de titularidad y cuaderno de laboratorio para empezar su invención.

**Dinámica participativa:** "Medir, conectar, decidir": cada equipo dice en voz alta uno de sus problemas candidatos en una sola frase con esa estructura (por ejemplo: "medir la humedad del suelo, enviarla por Wi-Fi y decidir cuándo regar").

**Metacognición:** ¿Qué parte del sistema IoT entiendes mejor hoy y cuál todavía te resulta abstracta?

**Proyección:** en la S2 abrirás la "caja" del nodo: conocerás los sensores, actuadores y microcontroladores, conectarás tu primer sensor a la ESP32 y aprenderás a buscar antecedentes en bases de patentes para saber si tu idea ya existe.

## Bibliografía

- Ashton, K. (2009, 22 de junio). That "Internet of Things" thing. *RFID Journal*. <https://www.rfidjournal.com/that-internet-of-things-thing>
- Ccamerccoa, V. (2019). *Implementación de un sistema automatizado para gestionar la seguridad de accesos en viviendas juliaqueñas mediante aplicativo móvil e internet de las cosas* [Tesis de pregrado, Universidad Peruana Unión].
- Evans, D. (2011). *The Internet of Things: How the next evolution of the Internet is changing everything*. Cisco Internet Business Solutions Group.
- ITU-T. (2012). *Recommendation Y.2060: Overview of the Internet of things*. International Telecommunication Union.
- Mamani, A. (2019). *Desarrollo de un sistema domótico controlado mediante dispositivos móviles para la vigilancia remota de viviendas familiares* [Tesis de pregrado, Universidad Peruana Unión].
- Pizarro, J. (2023). *Internet de las cosas IoT con ESP. Manual práctico*. Paraninfo.
