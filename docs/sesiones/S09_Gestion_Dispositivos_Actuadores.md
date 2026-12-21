# S9 - Gestión de dispositivos y actuadores

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Hasta hoy tu sistema solo observaba. Desde hoy **actúa**: enciende una bomba, abre una válvula, mueve un motor. Y un sistema que actúa puede hacer daño si una orden se pierde o si nadie se entera de que algo falló. Hoy controlarás actuadores a distancia con reglas a prueba de fallos, vigilarás la salud de tus equipos y los actualizarás sin ir a la parcela.

### 1.2 Índice

1. Gestión de dispositivos: gestión remota, actualización de firmware (OTA), monitoreo y escalabilidad.
2. Actuadores y control: relés, PWM y lazo de control.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Controlar** actuadores a distancia con confirmación de estado y protección ante fallos, **actualizar** el firmware por OTA **y monitorear** el estado de tus dispositivos.

### 1.4 Producto de sesión

- `conecta-gateway` versión 0.4 con `conecta-actuador`: relé controlado por MQTT con QoS 1, confirmación del estado real, apagado por tiempo máximo y modo automático con histéresis.
- Actualización OTA del gateway y latido (*heartbeat*) cada minuto con versión, señal, memoria libre y tiempo encendido.
- `conecta-web` versión 0.3: botones de control y estado real del actuador.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lleva el gateway de la S8, el módulo de relé del kit y un LED con su resistencia (simulará la bomba). En HiveMQ Cloud crea la credencial `operador`, con permiso para publicar órdenes. | Åström y Murray (2021), capítulo 1; Espressif Systems (2024), guía de OTA. |
| Clase presencial | Caso del riego que no se apagó, gestión de dispositivos, actuadores y control, montaje del control remoto, OTA y monitoreo. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Prueba de la orden perdida y de la actualización OTA; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el riego que no se apagó

Un equipo agregó a su estación una bomba de riego por aspersión: mojar el cultivo antes de la helada lo protege. A las 23:30 el productor la encendió desde el dashboard. A las 23:45 se cayó el Wi-Fi del gateway, y la orden de apagado que el productor envió a la 01:00 nunca llegó. Observa el reservorio (Figura 1).

**Figura 1. El reservorio durante la noche**

<div class="cx-figura cx-secuencia" data-duracion="8" data-horas="23:30,00:00,00:30,01:00,01:30,02:00,02:30,03:00,03:30,04:00,04:30,05:00,05:30">
<div class="cx-reloj">🕒 23:30</div>
<div class="cx-dos">
<div>
<svg viewBox="0 0 260 290" role="img" aria-label="Reservorio de agua que se vacía durante la noche hasta quedar vacío a las 04:30">
<text x="130" y="24" font-size="14" font-weight="700" text-anchor="middle">Reservorio</text>
<rect x="60" y="40" width="140" height="220" rx="10" fill="none" stroke="#455a64" stroke-width="4"/>
<rect class="cx-agua" data-desde="1" data-hasta="-0.21" x="64" y="44" width="132" height="212" rx="7" fill="#4fc3f7"/>
<line x1="56" y1="150" x2="64" y2="150" stroke="#455a64" stroke-width="2"/><text x="50" y="154" font-size="11" text-anchor="end">50 %</text>
<text x="230" y="250" font-size="26" text-anchor="middle">⚙️</text><text x="230" y="275" font-size="11" text-anchor="middle">bomba</text>
</svg>
</div>
<div class="cx-consola">
<span class="cx-marca" data-t="0">23:30 ▶ ON desde el dashboard · bomba encendida</span>
<span class="cx-marca cx-err" data-t="0.04">23:45 ✘ el gateway pierde el Wi-Fi</span>
<span class="cx-marca cx-err" data-t="0.25">01:00 ⏹ el productor envía OFF… no llega</span>
<span class="cx-marca cx-av" data-t="0.25">01:00 el dashboard muestra "OFF": muestra el botón, no la bomba</span>
<span class="cx-marca cx-err" data-t="0.83">04:30 reservorio vacío · la bomba trabaja en seco</span>
<span class="cx-marca cx-err" data-t="0.92">05:00 ❄ −3 °C, la hora más fría: ya no hay agua para proteger</span>
</div>
</div>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Ver la noche otra vez</button></div>
<div class="cx-nota"><i>Nota.</i> Caso ilustrativo, elaborado para explicar el tema.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S4, ¿qué nivel de QoS usaba el nodo y qué garantizaba?

**Comprensión**

1. ¿Qué regla, dentro del propio gateway, habría evitado que la bomba trabajara toda la noche?
2. ¿Por qué el dashboard mostraba "OFF" si la bomba seguía encendida?

### 1.7 Ubicación en el curso

- Unidad: U2 - Tecnologías y servicios en Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Red de sensores y dispositivos con visualización web y postulación de la invención al Programa Patenta, con su constancia.
- Avance del producto en esta sesión: actuador controlado desde la web con protección ante fallos; actualización y monitoreo remotos.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S6</span></div><div class="cx-txt"><b>Enlace inalámbrico y gateway</b>El nodo llega a la parcela; descripción de la invención.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S7</span></div><div class="cx-txt"><b>Nube y dashboard web</b>Los datos se ven desde cualquier lugar; evidencia del prototipo.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S8</span></div><div class="cx-txt"><b>Seguridad y postulación</b>Autenticación y cifrado; postulación al Programa Patenta.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S9</span></div><div class="cx-txt"><b>Actuadores, OTA y monitoreo</b>Control remoto y actualización a distancia.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S10</span></div><div class="cx-txt"><b>Red de sensores con web y constancia</b>Producto de la Unidad 2.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. La orden va y el estado vuelve**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 230" role="img" aria-label="El dashboard envía una orden al broker; el gateway la recibe, mueve el relé y devuelve el estado real; la laptop actualiza el gateway por OTA">
<path id="cx-s09-a" class="cx-ruta" d="M90,70 H330 H570 V160 H760"/>
<path id="cx-s09-b" class="cx-ruta" d="M570,160 V70 H330 H90"/>
<path id="cx-s09-c" class="cx-ruta" d="M330,190 H570"/>
<text class="cx-etq" x="210" y="58" font-size="13" text-anchor="middle">orden · QoS 1</text>
<text class="cx-etq" x="450" y="58" font-size="13" text-anchor="middle">estado real · latido</text>
<text class="cx-etq" x="665" y="150" font-size="13" text-anchor="middle">relé</text>
<text class="cx-etq" x="450" y="210" font-size="13" text-anchor="middle">firmware nuevo por Wi-Fi</text>
<circle class="cx-paquete" r="7"><animateMotion dur="4s" repeatCount="indefinite"><mpath href="#cx-s09-a"/></animateMotion></circle>
<circle class="cx-paquete" r="6" style="fill:#2e7d32"><animateMotion dur="4s" repeatCount="indefinite" begin="-2s"><mpath href="#cx-s09-b"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="3s" repeatCount="indefinite"><mpath href="#cx-s09-c"/></animateMotion></circle>
<g transform="translate(90,70)"><g class="cx-nodo" data-orden="1" data-tit="conecta-web v0.3" data-info="Tiene botones ON, OFF y AUTO, pero lo que muestra como estado es lo que informa el gateway, no el último botón pulsado."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📊</text><text class="cx-tit" y="19" text-anchor="middle">Dashboard</text></g></g>
<g transform="translate(330,70)"><g class="cx-nodo" data-orden="2" data-tit="Broker privado" data-info="Entrega la orden con QoS 1: confirma cada entrega mientras el gateway está conectado. Si el gateway está desconectado, la orden no se guarda para después: por eso el gateway necesita su propio tiempo máximo."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🏰</text><text class="cx-tit" y="19" text-anchor="middle">Broker</text></g></g>
<g transform="translate(570,160)"><g class="cx-nodo" data-orden="3" data-tit="conecta-gateway v0.4" data-info="Ejecuta la orden, publica el estado real (retenido) y apaga el actuador solo si pasa el tiempo máximo. Cada minuto envía su latido."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🧠</text><text class="cx-tit" y="19" text-anchor="middle">Gateway</text></g></g>
<g transform="translate(760,160)"><g class="cx-nodo" data-orden="4" data-tit="Relé y bomba" data-info="El relé es un interruptor que la ESP32 mueve con 3,3 V para encender una carga de 12 V o 220 V. En clase, un LED simula la bomba."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🚿</text><text class="cx-tit" y="19" text-anchor="middle">Relé</text></g></g>
<g transform="translate(330,190)"><g class="cx-nodo" data-orden="5" data-tit="Laptop (OTA)" data-info="Envía el firmware nuevo al gateway por Wi-Fi, con contraseña. Así se corrige un error sin ir a la parcela."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">💻</text><text class="cx-tit" y="19" text-anchor="middle">OTA</text></g></g>
</svg>
<div class="cx-leyenda">El punto ámbar es la orden; el verde, el estado que vuelve. Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: ninguna orden se da por cumplida hasta que vuelve el estado real. Si la orden no llega, el gateway igual se protege por tiempo.

### 2.2 Gestión de dispositivos: gestión remota, actualización de firmware (OTA), monitoreo y escalabilidad

Con un nodo puedes ir a revisarlo; con cien, no. La **gestión de dispositivos** es lo que permite operar una red sin tocar cada equipo. Gira las tarjetas de la Figura 4.

**Figura 4. Las cuatro tareas de la gestión de dispositivos**

<div class="cx-figura">
<div class="cx-tarjetas">
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🎛️</div><b>Gestión remota</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué es:</b> enviar órdenes y cambiar la configuración a distancia.</span><span><b>En CONECTA:</b> topic <code>cmd/riego</code>.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">⬆️</div><b>OTA</b><small>Over The Air · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué es:</b> actualizar el firmware por la red, sin cable.</span><span><b>En CONECTA:</b> <code>ArduinoOTA</code> con contraseña.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">💓</div><b>Monitoreo</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué es:</b> saber si cada equipo está vivo y sano.</span><span><b>En CONECTA:</b> latido cada minuto y LWT <code>offline</code>.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">📈</div><b>Escalabilidad</b><small>gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué es:</b> crecer de 1 a 100 equipos sin rehacer el sistema.</span><span><b>En CONECTA:</b> un topic por dispositivo (Tabla 2).</span></div></div></div>
</div>
</div>

**OTA por dentro.** La memoria de la `ESP32` tiene dos espacios para programas. El firmware nuevo se escribe en el que **no** se está usando; solo si llega completo y verificado, la placa reinicia desde él (Figura 5). Si algo falla a mitad de camino, sigue funcionando la versión anterior.

**Figura 5. Una actualización OTA paso a paso**

<div class="cx-figura cx-escalonado">
<div class="cx-cadena">
<div class="cx-eslabon cx-a" style="--i:0"><span class="cx-emoji">🅰️</span><b>Funciona A</b>Versión 0.4.0 en el espacio A.</div>
<div class="cx-flecha cx-a" style="--i:1">→</div>
<div class="cx-eslabon cx-a" style="--i:1"><span class="cx-emoji">📥</span><b>Llega B</b>La 0.4.1 se escribe en el espacio B, por Wi-Fi.</div>
<div class="cx-flecha cx-a" style="--i:2">→</div>
<div class="cx-eslabon cx-a" style="--i:2"><span class="cx-emoji">✅</span><b>Verifica</b>Comprueba que llegó completa.</div>
<div class="cx-flecha cx-a" style="--i:3">→</div>
<div class="cx-eslabon cx-a" style="--i:3"><span class="cx-emoji">🔄</span><b>Cambia</b>Reinicia desde B. Si falló, sigue en A.</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Adaptado de Espressif Systems (2024).</div>
</div>

**Tabla 2. Topics de `CONECTA` preparados para crecer**

| Topic | Quién publica | Para qué |
|---|---|---|
| `<dispositivo>/lecturas` | Cada nodo (vía gateway) | Datos de los sensores. |
| `<dispositivo>/estado` | Dispositivo o broker (LWT) | `online` u `offline`. |
| `<dispositivo>/latido` | Cada dispositivo, cada minuto | Versión, señal, memoria y tiempo encendido. |
| `<dispositivo>/cmd/<actuador>` | Dashboard (usuario `operador`) | Órdenes: `ON`, `OFF`, `AUTO`. |
| `<dispositivo>/estado/<actuador>` | Dispositivo, retenido | Estado real del actuador. |

*Nota.* Elaboración propia. Todos los topics empiezan con el prefijo del equipo (`upeu271/equipo07/`). Agregar un dispositivo nuevo no cambia ningún programa: solo aparece un `<dispositivo>` más.

### 2.3 Actuadores y control: relés, PWM y lazo de control

- **Relé:** interruptor electromecánico. Con 3,3 V de la `ESP32` enciende o apaga una carga de 12 V o 220 V, aislada del microcontrolador. Solo conoce dos estados.
- **PWM** (*Pulse Width Modulation*, modulación por ancho de pulso): la salida se prende y apaga muy rápido; el porcentaje del tiempo encendido (**ciclo de trabajo**) regula la potencia media. Sirve para el brillo de un LED, la velocidad de un ventilador o la posición de un servo (Figura 6).

**Figura 6. PWM: misma frecuencia, distinto ciclo de trabajo**

<div class="cx-figura">
<div class="cx-ondas">
<div class="cx-onda"><b>25 %</b> · <span class="cx-hilos">potencia baja</span>
<svg viewBox="0 0 220 26" aria-hidden="true"><g class="cx-tren" style="--cx-periodo:1.2s"><path d="M40,18 V6 H50 V18 H80 V6 H90 V18 H120 V6 H130 V18 H160 V6 H170 V18 H200 V6 H210 V18 H240 V6 H250 V18 H280 V6 H290 V18 H320 V6 H330 V18 H360" stroke="#1565c0"/></g><rect x="0" y="0" width="38" height="26" style="fill:var(--cx-fondo)"/><text x="3" y="16">LED</text></svg>
El LED brilla poco.</div>
<div class="cx-onda"><b>50 %</b> · <span class="cx-hilos">potencia media</span>
<svg viewBox="0 0 220 26" aria-hidden="true"><g class="cx-tren" style="--cx-periodo:1.2s"><path d="M40,18 V6 H60 V18 H80 V6 H100 V18 H120 V6 H140 V18 H160 V6 H180 V18 H200 V6 H220 V18 H240 V6 H260 V18 H280 V6 H300 V18 H320 V6 H340 V18 H360" stroke="#f9a825"/></g><rect x="0" y="0" width="38" height="26" style="fill:var(--cx-fondo)"/><text x="3" y="16">LED</text></svg>
Brillo medio.</div>
<div class="cx-onda"><b>75 %</b> · <span class="cx-hilos">potencia alta</span>
<svg viewBox="0 0 220 26" aria-hidden="true"><g class="cx-tren" style="--cx-periodo:1.2s"><path d="M40,18 V6 H70 V18 H80 V6 H110 V18 H120 V6 H150 V18 H160 V6 H190 V18 H200 V6 H230 V18 H240 V6 H270 V18 H280 V6 H310 V18 H320 V6 H350 V18 H360" stroke="#c62828"/></g><rect x="0" y="0" width="38" height="26" style="fill:var(--cx-fondo)"/><text x="3" y="16">LED</text></svg>
Brillo alto.</div>
</div>
</div>

- **Lazo de control:** en **lazo abierto** se actúa sin medir el resultado ("riega 30 minutos"). En **lazo cerrado** se mide y se corrige ("riega mientras la temperatura esté bajo 1 °C"). El control más simple de lazo cerrado es el **todo o nada con histéresis**: enciende bajo un umbral y apaga sobre otro más alto, para que el relé no se prenda y apague a cada décima de grado (Figura 7).

**Figura 7. Control todo o nada con histéresis**

<div class="cx-figura cx-helada" data-duracion="6">
<svg viewBox="0 0 620 290" role="img" aria-label="La temperatura baja hasta 1 °C, el relé enciende y la temperatura sube hasta 3 °C, donde el relé apaga; el ciclo se repite">
<line class="cx-rejilla" x1="50" y1="40" x2="590" y2="40"/><line class="cx-rejilla" x1="50" y1="220" x2="590" y2="220"/>
<line class="cx-umbral" x1="50" y1="184" x2="590" y2="184"/><line class="cx-umbral" x1="50" y1="112" x2="590" y2="112"/>
<line class="cx-eje" x1="50" y1="30" x2="50" y2="220"/>
<text class="cx-etq" x="44" y="44" text-anchor="end">5 °C</text><text class="cx-etq" x="44" y="116" text-anchor="end">3 °C</text><text class="cx-etq" x="44" y="188" text-anchor="end">1 °C</text><text class="cx-etq" x="44" y="224" text-anchor="end">0 °C</text>
<text class="cx-etq" x="585" y="106" text-anchor="end">apaga sobre 3 °C</text><text class="cx-etq" x="585" y="200" text-anchor="end">enciende bajo 1 °C</text>
<text class="cx-etq" x="44" y="246" text-anchor="end">ON</text><text class="cx-etq" x="44" y="268" text-anchor="end">OFF</text>
<path class="cx-curva" d="M50,76 L130,148 L190,184 L250,148 L310,112 L370,148 L430,184 L490,148 L550,112 L590,130"/>
<path class="cx-curva cx-b" d="M50,264 H190 V242 H310 V264 H430 V242 H550 V264 H590"/>
<g class="cx-marca" data-t="0.27"><circle cx="190" cy="184" r="6" fill="#1565c0"/><text x="196" y="204" font-size="12" font-weight="700">relé ON</text></g>
<g class="cx-marca" data-t="0.5"><circle cx="310" cy="112" r="6" fill="#1565c0"/><text x="316" y="102" font-size="12" font-weight="700">relé OFF</text></g>
</svg>
<div class="cx-chips"><span class="cx-chip">Temperatura</span><span class="cx-chip cx-b">Estado del relé</span></div>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Datos ilustrativos. Adaptado de Åström y Murray (2021).</div>
</div>

**Pon a prueba la idea.** ¿Relé o PWM?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Relé|PWM" data-resp="Relé"><div class="cx-enun">1. Encender una bomba de 220 V.</div><div class="cx-fb">Carga de alta tensión y solo dos estados: relé.</div></div>
<div class="cx-preg" data-ops="Relé|PWM" data-resp="PWM"><div class="cx-enun">2. Regular la velocidad de un ventilador de 5 V del invernadero.</div><div class="cx-fb">Potencia variable: PWM (con un transistor si el motor consume mucho).</div></div>
<div class="cx-preg" data-ops="Relé|PWM" data-resp="PWM"><div class="cx-enun">3. Que el LED de alerta brille más mientras más frío haga.</div><div class="cx-fb">Brillo proporcional: PWM.</div></div>
<div class="cx-preg" data-ops="Relé|PWM" data-resp="Relé"><div class="cx-enun">4. Abrir una electroválvula de 12 V que solo abre o cierra.</div><div class="cx-fb">Dos estados y otra tensión: relé.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Controlar un actuador desde la web con protección ante fallos, actualizar el gateway por OTA y monitorear su estado (Producto de la sesión en 1.4).

**Propósito de la actividad:** que tu invención actúe sobre el mundo sin que una orden perdida se convierta en un daño.

**Orientaciones metodológicas:** en equipo. Un integrante cablea y programa el actuador, otro actualiza el dashboard y el tercero prepara la prueba de la orden perdida. Margen al final para las postulaciones pendientes de la S8.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Controlar el relé con confirmación y tiempo máximo.
- **3.3** Agregar el control desde el dashboard.
- **3.4** Actualizar por OTA y monitorear con el latido.
- **3.5** Probar la orden perdida.

### 3.1 Verificar el punto de partida

- El gateway de la S8 se conecta al broker privado con TLS.
- Módulo de relé conectado: `VCC` a 5 V (`VIN`), `GND` a `GND`, `IN` al GPIO 26. En la salida del relé, un LED con su resistencia y su propia fuente simula la bomba.
- La credencial `operador` existe en HiveMQ Cloud.

**Producto del paso:** los tres requisitos cumplidos.

!!! warning "220 V solo con el docente"
    En clase el relé conmuta un LED o una carga de 12 V. Conectar 220 V exige caja aislada, fusible y la supervisión del docente.

### 3.2 Controlar el relé con confirmación y tiempo máximo

Agrega al gateway de la S8 estas piezas. Las tres ideas clave están comentadas: **QoS 1**, **estado real retenido** y **tiempo máximo**.

```cpp title="S09_gateway_v04.ino (agregados a la v0.3)"
#include <ArduinoOTA.h>

const char* VERSION = "0.4.0";
const int   RELE = 26;
const bool  RELE_ON = LOW;                          // la mayoría de módulos de relé se activan con LOW
const unsigned long TIEMPO_MAX = 60UL * 1000;       // en clase, 1 min; en campo, por ejemplo, 2 h
bool riego = false, automatico = false;
unsigned long encendidoEn = 0;
char estadoActual[48] = "OFF (inicio)";

void armarTopic(char* destino, size_t n, const char* sufijo) {
  snprintf(destino, n, "%s/conecta-gw/%s", PREFIJO, sufijo);
}

void ponerRiego(bool on, const char* motivo) {
  riego = on;
  digitalWrite(RELE, on ? RELE_ON : !RELE_ON);
  if (on) encendidoEn = millis();
  char t[64];
  armarTopic(t, sizeof(t), "estado/riego");
  snprintf(estadoActual, sizeof(estadoActual), "%s (%s)", on ? "ON" : "OFF", motivo);
  mqtt.publish(t, estadoActual, true);              // estado REAL y retenido (si hay conexión)
  Serial.printf("Riego %s\n", estadoActual);
}

void alRecibirOrden(char* tema, byte* datos, unsigned int largo) {
  char orden[8];
  largo = min(largo, (unsigned int)sizeof(orden) - 1);
  memcpy(orden, datos, largo);
  orden[largo] = '\0';
  if (!strcmp(orden, "ON"))   { automatico = false; ponerRiego(true,  "manual"); }
  if (!strcmp(orden, "OFF"))  { automatico = false; ponerRiego(false, "manual"); }
  if (!strcmp(orden, "AUTO")) { automatico = true;  Serial.println("Modo automático"); }
}

void controlar(float t) {                           // lazo cerrado con histéresis
  if (!automatico) return;
  if (!riego && t < 1.0) ponerRiego(true,  "auto");
  if (riego  && t > 3.0) ponerRiego(false, "auto");
}

// en setup():
  pinMode(RELE, OUTPUT);
  digitalWrite(RELE, !RELE_ON);                     // arranca apagado
  mqtt.setCallback(alRecibirOrden);

// en reconectar(), si mqtt.connect(...) tuvo éxito:
  char t[64];
  armarTopic(t, sizeof(t), "cmd/riego");
  mqtt.subscribe(t, 1);                             // QoS 1: entrega confirmada mientras haya conexión
  armarTopic(t, sizeof(t), "estado/riego");
  mqtt.publish(t, estadoActual, true);              // al volver, informa lo que pasó sin red

// en loop():
  if (riego && millis() - encendidoEn > TIEMPO_MAX)
    ponerRiego(false, "tiempo maximo");             // a prueba de fallos: no depende de la red
// y, donde se procesa cada lectura, después de decidirEnElBorde():
  controlar(ultima.t);
```

Prueba desde la terminal con la credencial `operador`:

```powershell
& "C:\Program Files\mosquitto\mosquitto_pub.exe" -h abc123.s1.eu.hivemq.cloud -p 8883 --cafile isrgrootx1.pem -u operador -P "clave-del-operador" -q 1 -t "upeu271/equipo07/conecta-gw/cmd/riego" -m "ON"
```

**Producto del paso:** el LED se enciende, el Monitor serie dice `Riego ON (manual)` y, un minuto después, `Riego OFF (tiempo maximo)`.

**Error frecuente:** el relé hace todo al revés: arranca encendido y se apaga con `ON`. Tu módulo se activa con `HIGH`: cambia `RELE_ON` a `HIGH`.

### 3.3 Agregar el control desde el dashboard

En `index.html`, el usuario que inicia sesión ahora es `operador`. Agrega los botones y muestra el estado que **informa el gateway**:

```html title="index.html (agregados a la v0.2)"
<p>Riego: <b id="riego">desconocido</b></p>
<button onclick="ordenar('ON')">Encender</button>
<button onclick="ordenar('OFF')">Apagar</button>
<button onclick="ordenar('AUTO')">Automático</button>
<p id="latido"></p>
```

```javascript
const GW = PREFIJO + "/conecta-gw";
function ordenar(orden) { cliente.publish(GW + "/cmd/riego", orden, { qos: 1 }); }

// dentro de cliente.on("connect", ...):
cliente.subscribe(GW + "/estado/riego");
cliente.subscribe(GW + "/latido");

// al inicio de cliente.on("message", ...):
if (topic === GW + "/estado/riego") { document.getElementById("riego").textContent = texto; return; }
if (topic === GW + "/latido") {
  const l = JSON.parse(texto);
  document.getElementById("latido").textContent =
    `Gateway v${l.v} · encendido hace ${Math.round(l.uptime / 60)} min · señal ${l.rssi} dBm`;
  return;
}
```

**Producto del paso:** el dashboard enciende y apaga el LED, y el estado cambia solo cuando el gateway lo confirma.

### 3.4 Actualizar por OTA y monitorear con el latido

Agrega la OTA y el latido:

```cpp title="S09_gateway_v04.ino (OTA y latido)"
void latido() {                                     // "sigo vivo y así estoy"
  static unsigned long ultimo = 0;
  if (millis() - ultimo < 60000) return;
  ultimo = millis();
  char t[64], json[128];
  armarTopic(t, sizeof(t), "latido");
  snprintf(json, sizeof(json), "{\"v\":\"%s\",\"uptime\":%lu,\"rssi\":%d,\"heap\":%u}",
           VERSION, millis() / 1000, WiFi.RSSI(), ESP.getFreeHeap());
  mqtt.publish(t, json);
}

// en setup(), al final:
  ArduinoOTA.setHostname("conecta-gw");
  ArduinoOTA.setPassword(OTA_CLAVE);                // agrégala a secretos.h
  ArduinoOTA.begin();

// en loop():
  ArduinoOTA.handle();
  latido();
```

Carga esta versión **por cable** una última vez. Luego:

1. Cambia `VERSION` a `"0.4.1"`.
2. En el Arduino IDE, **Herramientas → Puerto**: aparece un puerto de red `conecta-gw`. Elígelo y carga el programa; te pedirá `OTA_CLAVE`.
3. El latido del dashboard debe mostrar `v0.4.1` y un tiempo encendido de 0 minutos.

**Producto del paso:** captura del dashboard con la versión nueva, cargada sin cable.

**Error frecuente:** el puerto de red no aparece o la carga termina en `No response from device`. La laptop y el gateway deben estar en la misma red y el Firewall de Windows debe permitir al Arduino IDE en **redes privadas**.

### 3.5 Probar la orden perdida

1. Envía `ON` desde el dashboard.
2. Apaga el router o el punto de acceso **antes** de enviar `OFF`, y envía `OFF`.
3. Observa: el dashboard **no** cambia a `OFF`, porque el gateway no lo confirmó, y un minuto después el gateway apaga solo el LED por tiempo máximo.
4. Devuelve la red: al reconectarse, el gateway publica su estado y el dashboard muestra `OFF (tiempo maximo)`. La orden `OFF` que enviaste sin red se perdió: el broker no la guarda para un gateway desconectado.

**Producto del paso:** video de la prueba completa.

**Evidencia de aprendizaje:** video de la orden perdida, captura del dashboard con estado real y latido, y captura de la carga por OTA (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Actuador de tu invención:** integra al prototipo el actuador que tu invención necesita (relé, PWM o servo), con su lógica de control (manual, automática con histéresis o ambas) y su tiempo máximo.
2. **Tabla de seguridad del actuador:** para cada actuador, qué pasa si la orden no llega, si el sensor falla y si se corta la energía, y qué hace tu sistema en cada caso.
3. **Postulación:** si tu equipo no la completó en la S8, termínala y adjunta la constancia.

### 4.2 Propósito

Que tu invención llegue a la evaluación de la Unidad 2 como una red de sensores **y dispositivos**: que mide, decide y actúa con seguridad.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S09_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Cuál es el peor daño que podría causar el actuador de tu invención si quedara encendido?
¿Qué valor de tiempo máximo elegiste y cómo lo justificas?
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
- El actuador de la invención se controla desde la web y tiene tiempo máximo.
- El dashboard muestra el estado real y el latido del equipo.
- La tabla de seguridad del actuador cubre los tres escenarios.
- Incluye la constancia de postulación (o el expediente listo, con la razón del retraso).
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué el dashboard no cambia a `OFF` al pulsar el botón?
2. La orden `OFF` iba con QoS 1. ¿Por qué igual se perdió y qué protegió al sistema?
3. ¿Qué ventaja tiene la histéresis frente a un solo umbral?

### 4.6 Rúbrica de evaluación

**Tabla 3. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Dominio técnico | 25 | Actuador controlado desde la web con QoS 1, estado real, tiempo máximo, OTA y latido. | Funciona sin uno de los elementos. | Control remoto sin protección ante fallos. | Sin control remoto. | |
| 2. Documentación y soporte | 25 | Tabla de seguridad completa, esquema de conexión del actuador y constancia de postulación. | Documentos con omisiones menores. | Falta uno de los documentos. | Sin documentación. | |
| 3. Resolución de problemas | 25 | Diagnostica un error real (relé invertido, OTA, orden perdida) con evidencia y lo resuelve. | Diagnostica y resuelve con ayuda. | Describe el error sin resolverlo. | No reporta errores. | |
| 4. Comprensión de la gestión de dispositivos y el control* | 25 | Explica QoS 1, estado real, tiempo máximo e histéresis con su propio prototipo. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** una orden no está cumplida hasta que vuelve el estado real; todo actuador necesita un límite que no dependa de la red; y una red de equipos se opera con OTA, latidos y topics ordenados.

**Dinámica participativa:** "¿Y si se corta?": el docente nombra un actuador (bomba, calefactor, cerradura, alarma) y cada equipo dice cuál debe ser su estado seguro cuando se pierde la comunicación.

**Metacognición:** ¿En qué parte de tu invención confiabas en que "la orden siempre llega"?

**Proyección:** en la S10 presentarás la red de sensores y dispositivos con su visualización web y la constancia de postulación: el producto de la Unidad 2.

## Bibliografía

- Åström, K. J. y Murray, R. M. (2021). *Feedback systems: An introduction for scientists and engineers* (2.ª ed.). Princeton University Press.
- Espressif Systems. (2024). *Over the air updates (OTA)* [Guía de programación de ESP-IDF]. <https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/system/ota.html>
- OASIS. (2014). *MQTT version 3.1.1*. OASIS Standard. <http://docs.oasis-open.org/mqtt/mqtt/v3.1.1/mqtt-v3.1.1.html>
