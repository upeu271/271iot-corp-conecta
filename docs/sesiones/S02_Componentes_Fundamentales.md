# S2 - Componentes y elementos fundamentales de IoT

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un sistema IoT es tan bueno como el dato que lo alimenta. Si el componente que mide no es el adecuado, o está mal conectado, todo lo que viene después (red, nube, inteligencia artificial) trabaja con un dato equivocado. Hoy abrirás la "caja" del nodo: qué mide, cómo se conecta y qué lo hace funcionar.

### 1.2 Índice

1. Sensores, actuadores y microcontroladores.
2. Buses de conexión: I²C, SPI, UART, 1-Wire y señales analógicas.
3. Dispositivos de comunicación y elementos de software.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Seleccionar y conectar** sensores a un microcontrolador a partir de su hoja de datos (rango, precisión e interfaz), **y buscar** antecedentes de tu idea en bases de patentes.

### 1.4 Producto de sesión

- `conecta-nodo` versión 0.1: una `ESP32` que lee un `DHT22` y un `BME280` y muestra los valores en la pantalla `OLED` y en el Monitor serie.
- Tabla de hojas de datos de los sensores de tu kit.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Instala en Arduino IDE 2 las bibliotecas del paso 3.1. Ubica en internet la hoja de datos (*datasheet*) del `DHT22` y del `BME280`. | Hojas de datos del DHT22 (Aosong) y del BME280 (Bosch Sensortec); Pizarro (2023). |
| Clase presencial | Exposición con el caso del sensor equivocado, lectura guiada de hojas de datos y montaje en parejas con el kit. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Revisión del nodo funcionando y de la tabla de hojas de datos; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el sensor que no vio la helada

Un equipo arma su estación de heladas con el sensor más barato del kit, el `DHT11`, y lo instala junto a otro con un `DHT22`. Esa noche la temperatura baja a −3,6 °C. A la mañana siguiente, el registro del `DHT11` nunca bajó de 0 °C: según sus datos, **no hubo helada** (Figura 1). El sensor no estaba roto. Su hoja de datos lo decía: su rango de medición empieza en 0 °C.

**Figura 1. La misma noche medida por dos sensores**

<div class="cx-figura cx-helada" data-duracion="8" data-horas="18:00,19:00,20:00,21:00,22:00,23:00,00:00,01:00,02:00,03:00,04:00,05:00,06:00">
<svg viewBox="0 0 620 270" role="img" aria-label="Dos curvas: el DHT22 baja hasta menos 3,6 °C y el DHT11 se queda en 0 °C desde la 01:12">
<rect class="cx-zona-helada" x="50" y="164" width="540" height="72"/>
<line class="cx-rejilla" x1="50" y1="44" x2="590" y2="44"/><line class="cx-rejilla" x1="50" y1="104" x2="590" y2="104"/><line class="cx-rejilla" x1="50" y1="224" x2="590" y2="224"/>
<line class="cx-cero" x1="50" y1="164" x2="590" y2="164"/>
<line class="cx-eje" x1="50" y1="20" x2="50" y2="236"/><line class="cx-eje" x1="50" y1="236" x2="590" y2="236"/>
<text class="cx-etq" x="44" y="48" text-anchor="end">10 °C</text><text class="cx-etq" x="44" y="108" text-anchor="end">5 °C</text><text class="cx-etq" x="44" y="168" text-anchor="end">0 °C</text><text class="cx-etq" x="44" y="228" text-anchor="end">−5 °C</text>
<text class="cx-etq" x="50" y="254" text-anchor="middle">18:00</text><text class="cx-etq" x="140" y="254" text-anchor="middle">20:00</text><text class="cx-etq" x="230" y="254" text-anchor="middle">22:00</text><text class="cx-etq" x="320" y="254" text-anchor="middle">00:00</text><text class="cx-etq" x="410" y="254" text-anchor="middle">02:00</text><text class="cx-etq" x="500" y="254" text-anchor="middle">04:00</text><text class="cx-etq" x="590" y="254" text-anchor="middle">06:00</text>
<text class="cx-etq" x="585" y="230" text-anchor="end">❄ zona de helada</text>
<path class="cx-curva" d="M50,44 L95,74 L140,98 L185,116 L230,130.4 L275,142.4 L320,152 L365,161.6 L410,173.6 L455,186.8 L500,200 L545,207.2 L590,202.4"/>
<path class="cx-curva cx-b" d="M50,46 L95,76 L140,100 L185,118 L230,132.4 L275,144.4 L320,154 L365,162.6 L374,164 L590,164"/>
<g class="cx-marca" data-t="0.62"><circle cx="374" cy="164" r="7" fill="#1565c0"/><text x="392" y="140" font-size="13" font-weight="700">DHT11: no mide bajo 0 °C</text></g>
<g class="cx-marca" data-t="0.95"><circle cx="545" cy="207.2" r="6" fill="#c62828"/><text x="535" y="196" font-size="12" font-weight="700" text-anchor="end">DHT22: −3,6 °C</text></g>
<text class="cx-reloj" x="590" y="22" text-anchor="end">🕒 18:00</text>
</svg>
<div class="cx-chips"><span class="cx-chip">DHT22 (rango −40 a 80 °C)</span><span class="cx-chip cx-b">DHT11 (rango 0 a 50 °C)</span></div>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Ver la noche otra vez</button></div>
<div class="cx-nota"><i>Nota.</i> Datos ilustrativos. Rangos tomados de las hojas de datos de Aosong para el DHT11 y el DHT22.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Qué sensores de tu kit reconoces y qué crees que mide cada uno?

**Comprensión**

1. ¿Qué dato de la hoja de datos debió revisar el equipo antes de elegir el sensor?
2. ¿Qué consecuencia tendría este error si el sistema activara la calefacción solo cuando "hay helada"?

### 1.7 Ubicación en el curso

- Unidad: U1 - Fundamentos de Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Datalogger funcional con los sensores de la invención, dataset propio persistido en base de datos y reporte de búsqueda de antecedentes con la idea elegida.
- Avance del producto en esta sesión: primer nodo que lee sensores reales y los muestra; tres ideas candidatas con sus antecedentes; brief técnico.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S1</span></div><div class="cx-txt"><b>Reto, equipo y titularidad</b>Equipo, repositorio, acuerdo de titularidad y cuaderno de laboratorio.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S2</span></div><div class="cx-txt"><b>Sensores en la ESP32 y búsqueda de patentes</b>Primer sensor leído por la ESP32; tres ideas candidatas.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S3</span></div><div class="cx-txt"><b>Cadena sensor, red y base de datos</b>El dato llega a una base de datos; ficha de problema técnico.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S4</span></div><div class="cx-txt"><b>MQTT y HTTP y elección de la idea</b>Envío por protocolos IoT; defensa del espacio libre de novedad.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S5</span></div><div class="cx-txt"><b>Datalogger y reporte de antecedentes</b>Producto de la Unidad 1.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. El nodo de hoy: sensores, buses y salidas**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 300" role="img" aria-label="Cuatro sensores conectados a la ESP32 por distintos buses; la ESP32 muestra los datos en una pantalla OLED y en el Monitor serie de la PC">
<path id="cx-s02-a" class="cx-ruta" d="M170,40 C290,40 290,140 360,140"/>
<path id="cx-s02-b" class="cx-ruta" d="M170,110 C280,110 280,145 360,145"/>
<path id="cx-s02-c" class="cx-ruta" d="M170,185 C280,185 280,150 360,150"/>
<path id="cx-s02-d" class="cx-ruta" d="M170,260 C290,260 290,155 360,155"/>
<path id="cx-s02-e" class="cx-ruta" d="M500,140 C600,140 600,80 690,80"/>
<path id="cx-s02-f" class="cx-ruta" d="M500,155 C600,155 600,215 690,215"/>
<text class="cx-etq" x="262" y="62" font-size="13" text-anchor="middle">1 hilo (propio)</text>
<text class="cx-etq" x="250" y="106" font-size="13" text-anchor="middle">1-Wire</text>
<text class="cx-etq" x="250" y="200" font-size="13" text-anchor="middle">I²C</text>
<text class="cx-etq" x="262" y="250" font-size="13" text-anchor="middle">analógica</text>
<text class="cx-etq" x="600" y="98" font-size="13" text-anchor="middle">I²C</text>
<text class="cx-etq" x="600" y="200" font-size="13" text-anchor="middle">USB (UART)</text>
<circle class="cx-paquete" r="6"><animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#cx-s02-a"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="2.4s" repeatCount="indefinite" begin="-0.6s"><mpath href="#cx-s02-b"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="2.4s" repeatCount="indefinite" begin="-1.2s"><mpath href="#cx-s02-c"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="2.4s" repeatCount="indefinite" begin="-1.8s"><mpath href="#cx-s02-d"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="2.4s" repeatCount="indefinite" begin="-0.3s"><mpath href="#cx-s02-e"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="2.4s" repeatCount="indefinite" begin="-1.5s"><mpath href="#cx-s02-f"/></animateMotion></circle>
<g transform="translate(110,40)"><g class="cx-nodo" data-orden="1" data-tit="DHT22" data-info="Temperatura (−40 a 80 °C, ±0,5 °C) y humedad relativa. Usa un protocolo digital propio de un solo hilo; va al GPIO 4."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🌡️</text><text class="cx-tit" y="19" text-anchor="middle">DHT22</text></g></g>
<g transform="translate(110,110)"><g class="cx-nodo" data-orden="2" data-tit="DS18B20" data-info="Temperatura (−55 a 125 °C). Bus 1-Wire: varios sensores comparten un pin (GPIO 16), cada uno con una dirección única de 64 bits."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🧪</text><text class="cx-tit" y="19" text-anchor="middle">DS18B20</text></g></g>
<g transform="translate(110,185)"><g class="cx-nodo" data-orden="3" data-tit="BME280" data-info="Temperatura, humedad y presión. Bus I²C: SDA en GPIO 21 y SCL en GPIO 22; dirección 0x76 o 0x77."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🌬️</text><text class="cx-tit" y="19" text-anchor="middle">BME280</text></g></g>
<g transform="translate(110,260)"><g class="cx-nodo" data-orden="4" data-tit="LDR" data-info="Resistencia que cambia con la luz. Con un divisor de tensión entrega un voltaje que el convertidor analógico-digital (ADC) de la ESP32 transforma en un número de 0 a 4095 (GPIO 34)."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">💡</text><text class="cx-tit" y="19" text-anchor="middle">LDR</text></g></g>
<g transform="translate(430,147)"><g class="cx-nodo" data-orden="5" data-tit="ESP32 (conecta-nodo)" data-info="Lee cada sensor por su bus, convierte las lecturas a unidades físicas y decide qué mostrar o enviar. Trabaja a 3,3 V: sus pines no toleran 5 V."><rect x="-70" y="-40" width="140" height="80"/><text class="cx-ico" y="-6" text-anchor="middle">📟</text><text class="cx-tit" y="22" text-anchor="middle">ESP32</text></g></g>
<g transform="translate(750,80)"><g class="cx-nodo" data-orden="6" data-tit="Pantalla OLED" data-info="Pantalla I²C (dirección 0x3C) que comparte los dos cables del bus con el BME280: cada dispositivo responde solo a su dirección."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🖥️</text><text class="cx-tit" y="19" text-anchor="middle">OLED</text></g></g>
<g transform="translate(750,215)"><g class="cx-nodo" data-orden="7" data-tit="Monitor serie" data-info="La ESP32 envía texto a la PC por USB a 115200 baudios. Es tu herramienta principal para depurar."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">💻</text><text class="cx-tit" y="19" text-anchor="middle">Monitor serie</text></g></g>
</svg>
<div class="cx-leyenda">Cada sensor llega a la ESP32 por un <b>bus distinto</b>. Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: a la izquierda, lo que se mide; al centro, quien decide; a la derecha, donde se ve el dato. Las etiquetas sobre los cables son los buses que estudiarás en 2.3.

### 2.2 Sensores, actuadores y microcontroladores

**Sensor:** convierte una magnitud física (temperatura, luz, presión) en una señal eléctrica. **Actuador:** hace lo contrario, convierte una señal eléctrica en una acción física (encender, mover, sonar). **Microcontrolador:** una computadora pequeña en un solo chip que lee sensores, decide y controla actuadores.

**Figura 4. Del fenómeno al número**

<div class="cx-figura cx-escalonado">
<div class="cx-cadena">
<div class="cx-eslabon cx-a" style="--i:0"><span class="cx-emoji">🌡️</span><b>Fenómeno</b>El aire está a 4&nbsp;°C.</div>
<div class="cx-flecha cx-a" style="--i:1">→</div>
<div class="cx-eslabon cx-a" style="--i:1"><span class="cx-emoji">🧲</span><b>Transductor</b>Una propiedad eléctrica cambia con la temperatura.</div>
<div class="cx-flecha cx-a" style="--i:2">→</div>
<div class="cx-eslabon cx-a" style="--i:2"><span class="cx-emoji">🎚️</span><b>Acondiciona&shy;miento</b>Se amplifica y filtra la señal.</div>
<div class="cx-flecha cx-a" style="--i:3">→</div>
<div class="cx-eslabon cx-a" style="--i:3"><span class="cx-emoji">🔢</span><b>Conversión</b>El ADC vuelve número el voltaje.</div>
<div class="cx-flecha cx-a" style="--i:4">→</div>
<div class="cx-eslabon cx-a" style="--i:4"><span class="cx-emoji">📟</span><b>Dato</b>La ESP32 tiene <code>4.0</code>.</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir animación</button></div>
<div class="cx-nota"><i>Nota.</i> En un sensor <b>digital</b> (DHT22, BME280, DS18B20) los pasos 2 a 4 ocurren dentro del módulo y la ESP32 recibe el número listo. En uno <b>analógico</b> (LDR), la conversión la hace la ESP32.</div>
</div>

La **hoja de datos** es el contrato del sensor. Antes de elegirlo, revisa cuatro datos: **rango** (qué valores puede medir), **precisión** (cuánto se puede equivocar), **interfaz** (cómo se conecta) y **alimentación** (con qué voltaje funciona). La Tabla 2 muestra por qué el caso de la Figura 1 se podía prever.

**Tabla 2. Lo que dicen las hojas de datos del DHT11 y del DHT22**

| Dato | `DHT11` | `DHT22` |
|---|---|---|
| Rango de temperatura | 0 a 50 °C | −40 a 80 °C |
| Precisión de temperatura | ±2 °C | ±0,5 °C |
| Rango de humedad | 20 a 90 % | 0 a 100 % |
| Interfaz | Digital, un hilo (protocolo propio) | Digital, un hilo (protocolo propio) |
| Alimentación | 3,3 a 5,5 V | 3,3 a 6 V |
| Lecturas | 1 por segundo | 1 cada 2 segundos |

*Nota.* Adaptado de las hojas de datos de Aosong Electronics para el DHT11 y el DHT22 (AM2302).

**Microcontroladores.** Gira las tarjetas de la Figura 5 para comparar las tres placas más usadas en prototipos IoT.

**Figura 5. Tres placas para prototipos IoT**

<div class="cx-tarjetas">
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🟦</div><b>Arduino UNO</b><small>microcontrolador · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Chip:</b> ATmega328P, 16 MHz.</span><span><b>Memoria:</b> 2 KB de RAM.</span><span><b>Conectividad:</b> ninguna integrada.</span><span><b>Trabaja a:</b> 5 V.</span><span><b>Úsalo para:</b> aprender electrónica básica.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">📟</div><b>ESP32</b><small>microcontrolador · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Chip:</b> dos núcleos hasta 240 MHz.</span><span><b>Memoria:</b> 520 KB de RAM.</span><span><b>Conectividad:</b> Wi-Fi y Bluetooth integrados.</span><span><b>Trabaja a:</b> 3,3 V.</span><span><b>Úsalo para:</b> nodos IoT. Es la placa del curso.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🍓</div><b>Raspberry Pi</b><small>microcomputadora · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Chip:</b> cuatro núcleos, más de 1 GHz.</span><span><b>Memoria:</b> 1 a 8 GB de RAM.</span><span><b>Sistema:</b> Linux completo.</span><span><b>Ojo:</b> no tiene entradas analógicas.</span><span><b>Úsalo para:</b> gateway, servidor local, visión.</span></div></div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Adaptado de las especificaciones de Arduino, Espressif Systems y Raspberry Pi Ltd.</div>

**Ejemplo del proyecto.** `CONECTA` usa una `ESP32` en cada nodo de campo (barata, con Wi-Fi y bajo consumo) y elige el `DHT22` porque su rango cubre las heladas.

### 2.3 Buses de conexión: I²C, SPI, UART, 1-Wire y señales analógicas

Un **bus** es el conjunto de cables y reglas con que el microcontrolador conversa con un dispositivo. Cada uno resuelve un problema distinto: pocos cables, mucha velocidad o muchos sensores en un solo pin. Observa las señales en movimiento de la Figura 6.

**Figura 6. Los buses en movimiento**

<div class="cx-ondas">
<div class="cx-onda"><b>I²C</b> · <span class="cx-hilos">2 hilos: SDA (datos) y SCL (reloj)</span>
<svg viewBox="0 0 220 50" aria-hidden="true"><g class="cx-tren" style="--cx-periodo:1.6s"><path d="M40,6 H55 V18 H75 V6 H80 H95 V18 H115 V6 H120 H135 V18 H155 V6 H160 H175 V18 H195 V6 H200 H215 V18 H235 V6 H240 H255 V18 H275 V6 H280 H295 V18 H315 V6 H320 H335 V18 H355 V6 H360" stroke="#1565c0"/><path d="M40,28 H50 V40 H60 V28 H70 V40 H80 V28 H90 V40 H100 V28 H110 V40 H120 V28 H130 V40 H140 V28 H150 V40 H160 V28 H170 V40 H180 V28 H190 V40 H200 V28 H210 V40 H220 V28 H230 V40 H240 V28 H250 V40 H260 V28 H270 V40 H280 V28 H290 V40 H300 V28 H310 V40 H320 V28 H330 V40 H340 V28 H350 V40 H360" stroke="#f9a825"/></g><rect x="0" y="0" width="38" height="50" style="fill:var(--cx-fondo)"/><text x="3" y="16">SDA</text><text x="3" y="38">SCL</text></svg>
Muchos dispositivos en los mismos 2 cables; cada uno tiene una <b>dirección</b> (0x3C, 0x76…). Ej.: BME280, OLED.</div>
<div class="cx-onda"><b>SPI</b> · <span class="cx-hilos">4 hilos: MOSI, MISO, SCK y CS</span>
<svg viewBox="0 0 220 94" aria-hidden="true"><g class="cx-tren" style="--cx-periodo:0.8s"><path d="M40,6 H45 V18 H50 V6 H55 V18 H60 V6 H65 V18 H70 V6 H75 V18 H80 V6 H85 V18 H90 V6 H95 V18 H100 V6 H105 V18 H110 V6 H115 V18 H120 V6 H125 V18 H130 V6 H135 V18 H140 V6 H145 V18 H150 V6 H155 V18 H160 V6 H165 V18 H170 V6 H175 V18 H180 V6 H185 V18 H190 V6 H195 V18 H200 V6 H205 V18 H210 V6 H215 V18 H220 V6 H225 V18 H230 V6 H235 V18 H240 V6 H245 V18 H250 V6 H255 V18 H260 V6 H265 V18 H270 V6 H275 V18 H280 V6 H285 V18 H290 V6 H295 V18 H300 V6 H305 V18 H310 V6 H315 V18 H320 V6 H325 V18 H330 V6 H335 V18 H340 V6 H345 V18 H350 V6 H355 V18 H360" stroke="#f9a825"/><path d="M40,28 H50 V40 H70 V28 H80 H90 V40 H110 V28 H120 H130 V40 H150 V28 H160 H170 V40 H190 V28 H200 H210 V40 H230 V28 H240 H250 V40 H270 V28 H280 H290 V40 H310 V28 H320 H330 V40 H350 V28 H360" stroke="#1565c0"/><path d="M40,62 H50 V50 H60 V62 H70 V50 H80 V62 H90 V50 H100 V62 H110 V50 H120 V62 H130 V50 H140 V62 H150 V50 H160 V62 H170 V50 H180 V62 H190 V50 H200 V62 H210 V50 H220 V62 H230 V50 H240 V62 H250 V50 H260 V62 H270 V50 H280 V62 H290 V50 H300 V62 H310 V50 H320 V62 H330 V50 H340 V62 H350 V50 H360" stroke="#2e7d32"/><path d="M40,84 H80 H120 H160 H200 H240 H280 H320 H360" stroke="#c62828"/></g><rect x="0" y="0" width="38" height="94" style="fill:var(--cx-fondo)"/><text x="3" y="16">SCK</text><text x="3" y="38">MOSI</text><text x="3" y="60">MISO</text><text x="3" y="82">CS</text></svg>
El más rápido. Un cable CS por dispositivo para elegir con quién se habla. Ej.: microSD.</div>
<div class="cx-onda"><b>UART</b> · <span class="cx-hilos">2 hilos cruzados: TX → RX</span>
<svg viewBox="0 0 220 50" aria-hidden="true"><g class="cx-tren" style="--cx-periodo:2.2s"><path d="M40,6 H50 V18 H60 V6 H65 V18 H80 V6 H90 V18 H100 V6 H105 V18 H120 V6 H130 V18 H140 V6 H145 V18 H160 V6 H170 V18 H180 V6 H185 V18 H200 V6 H210 V18 H220 V6 H225 V18 H240 V6 H250 V18 H260 V6 H265 V18 H280 V6 H290 V18 H300 V6 H305 V18 H320 V6 H330 V18 H340 V6 H345 V18 H360" stroke="#1565c0"/><path d="M40,28 H65 V40 H70 V28 H80 H105 V40 H110 V28 H120 H145 V40 H150 V28 H160 H185 V40 H190 V28 H200 H225 V40 H230 V28 H240 H265 V40 H270 V28 H280 H305 V40 H310 V28 H320 H345 V40 H350 V28 H360" stroke="#2e7d32"/></g><rect x="0" y="0" width="38" height="50" style="fill:var(--cx-fondo)"/><text x="3" y="16">TX</text><text x="3" y="38">RX</text></svg>
Sin reloj: ambos lados acuerdan la velocidad (115200 baudios). Ej.: Monitor serie, GPS.</div>
<div class="cx-onda"><b>1-Wire</b> · <span class="cx-hilos">1 hilo de datos (DQ) + tierra</span>
<svg viewBox="0 0 220 28" aria-hidden="true"><g class="cx-tren" style="--cx-periodo:2.4s"><path d="M40,6 H48 V18 H70 V6 H76 V18 H80 V6 H88 V18 H110 V6 H116 V18 H120 V6 H128 V18 H150 V6 H156 V18 H160 V6 H168 V18 H190 V6 H196 V18 H200 V6 H208 V18 H230 V6 H236 V18 H240 V6 H248 V18 H270 V6 H276 V18 H280 V6 H288 V18 H310 V6 H316 V18 H320 V6 H328 V18 H350 V6 H356 V18 H360" stroke="#1565c0"/></g><rect x="0" y="0" width="38" height="28" style="fill:var(--cx-fondo)"/><text x="3" y="16">DQ</text></svg>
Varios sensores en un solo pin, cada uno con dirección única de 64 bits. Necesita una resistencia de 4,7 kΩ. Ej.: DS18B20.</div>
<div class="cx-onda"><b>Analógica</b> · <span class="cx-hilos">1 hilo: un voltaje continuo</span>
<svg viewBox="0 0 220 28" aria-hidden="true"><g class="cx-tren" style="--cx-periodo:2.8s"><path d="M40,12.0 L42,10.1 L44,8.5 L46,7.1 L48,6.3 L50,6.0 L52,6.3 L54,7.1 L56,8.5 L58,10.1 L60,12.0 L62,13.9 L64,15.5 L66,16.9 L68,17.7 L70,18.0 L72,17.7 L74,16.9 L76,15.5 L78,13.9 L80,12.0 L82,10.1 L84,8.5 L86,7.1 L88,6.3 L90,6.0 L92,6.3 L94,7.1 L96,8.5 L98,10.1 L100,12.0 L102,13.9 L104,15.5 L106,16.9 L108,17.7 L110,18.0 L112,17.7 L114,16.9 L116,15.5 L118,13.9 L120,12.0 L122,10.1 L124,8.5 L126,7.1 L128,6.3 L130,6.0 L132,6.3 L134,7.1 L136,8.5 L138,10.1 L140,12.0 L142,13.9 L144,15.5 L146,16.9 L148,17.7 L150,18.0 L152,17.7 L154,16.9 L156,15.5 L158,13.9 L160,12.0 L162,10.1 L164,8.5 L166,7.1 L168,6.3 L170,6.0 L172,6.3 L174,7.1 L176,8.5 L178,10.1 L180,12.0 L182,13.9 L184,15.5 L186,16.9 L188,17.7 L190,18.0 L192,17.7 L194,16.9 L196,15.5 L198,13.9 L200,12.0 L202,10.1 L204,8.5 L206,7.1 L208,6.3 L210,6.0 L212,6.3 L214,7.1 L216,8.5 L218,10.1 L220,12.0 L222,13.9 L224,15.5 L226,16.9 L228,17.7 L230,18.0 L232,17.7 L234,16.9 L236,15.5 L238,13.9 L240,12.0 L242,10.1 L244,8.5 L246,7.1 L248,6.3 L250,6.0 L252,6.3 L254,7.1 L256,8.5 L258,10.1 L260,12.0 L262,13.9 L264,15.5 L266,16.9 L268,17.7 L270,18.0 L272,17.7 L274,16.9 L276,15.5 L278,13.9 L280,12.0 L282,10.1 L284,8.5 L286,7.1 L288,6.3 L290,6.0 L292,6.3 L294,7.1 L296,8.5 L298,10.1 L300,12.0 L302,13.9 L304,15.5 L306,16.9 L308,17.7 L310,18.0 L312,17.7 L314,16.9 L316,15.5 L318,13.9 L320,12.0 L322,10.1 L324,8.5 L326,7.1 L328,6.3 L330,6.0 L332,6.3 L334,7.1 L336,8.5 L338,10.1 L340,12.0 L342,13.9 L344,15.5 L346,16.9 L348,17.7 L350,18.0 L352,17.7 L354,16.9 L356,15.5 L358,13.9 L360,12.0" stroke="#c62828"/></g><rect x="0" y="0" width="38" height="28" style="fill:var(--cx-fondo)"/><text x="3" y="16">V</text></svg>
El ADC de 12 bits convierte 0 a 3,3 V en 0 a 4095. Usa pines ADC1 (GPIO 32 a 39): el ADC2 no funciona con el Wi-Fi activo. Ej.: LDR.</div>
</div>
<div class="cx-nota"><i>Nota.</i> Formas de onda simplificadas. Adaptado de Espressif Systems (2023).</div>

**Pon a prueba la idea.** ¿Qué bus usarías?

<div class="cx-quiz">
<div class="cx-preg" data-ops="I²C|SPI|UART|1-Wire|Analógica" data-resp="1-Wire"><div class="cx-enun">1. Leer cinco sondas de temperatura a distintas profundidades del suelo usando un solo pin.</div><div class="cx-fb">1-Wire permite varios DS18B20 en el mismo pin, cada uno con su dirección.</div></div>
<div class="cx-preg" data-ops="I²C|SPI|UART|1-Wire|Analógica" data-resp="I²C"><div class="cx-enun">2. Conectar una pantalla y un sensor de presión usando solo dos cables de datos.</div><div class="cx-fb">I²C comparte SDA y SCL entre dispositivos con direcciones distintas.</div></div>
<div class="cx-preg" data-ops="I²C|SPI|UART|1-Wire|Analógica" data-resp="SPI"><div class="cx-enun">3. Guardar miles de lecturas por minuto en una tarjeta de memoria.</div><div class="cx-fb">SPI es el bus más rápido y es el que usan las tarjetas microSD.</div></div>
<div class="cx-preg" data-ops="I²C|SPI|UART|1-Wire|Analógica" data-resp="Analógica"><div class="cx-enun">4. Un sensor de humedad de suelo que entrega más voltaje cuanto más seco está el suelo.</div><div class="cx-fb">Un voltaje que varía de forma continua se lee con el ADC.</div></div>
<div class="cx-preg" data-ops="I²C|SPI|UART|1-Wire|Analógica" data-resp="UART"><div class="cx-enun">5. Un módulo GPS que envía su posición como texto, sin parar.</div><div class="cx-fb">UART transmite texto entre dos dispositivos que acuerdan la velocidad.</div></div>
<div class="cx-marcador"></div>
</div>

**Ejemplo del proyecto.** El `DHT22` usa un protocolo propio de un hilo; no es 1-Wire, aunque se parezca. Por eso no puede compartir pin con los `DS18B20`.

### 2.4 Dispositivos de comunicación y elementos de software

**Dispositivos de comunicación.** Son los que sacan el dato del nodo: el radio Wi-Fi y Bluetooth de la propia `ESP32`, módulos LoRa para largas distancias o módems celulares (NB-IoT, 4G). Los compararás en la S6.

**Software.** El dato atraviesa varias capas de software antes de llegar a una persona (Figura 7).

**Figura 7. Capas de software en un sistema IoT**

<div class="cx-figura cx-escalonado">
<div class="cx-pilas">
<div class="cx-pila">
<h4>De abajo hacia arriba</h4>
<div class="cx-capa cx-k5 cx-a" style="--i:0"><b>Hardware</b>ESP32, sensores y actuadores.</div>
<div class="cx-capa cx-k1 cx-a" style="--i:1"><b>Firmware y sistema operativo</b>Tu programa (<code>setup()</code> y <code>loop()</code>) corre sobre FreeRTOS, un sistema operativo de tiempo real incluido en la ESP32. En una Raspberry Pi, sobre Linux.</div>
<div class="cx-capa cx-k2 cx-a" style="--i:2"><b>Middleware</b>Software intermedio que conecta dispositivos con aplicaciones: un broker MQTT, una API o Node-RED.</div>
<div class="cx-capa cx-k3 cx-a" style="--i:3"><b>Aplicación</b>El dashboard o la alerta que ve el usuario.</div>
</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Elaboración propia.</div>
</div>

**Ejemplo del proyecto.** Hoy trabajarás las dos capas de abajo; el middleware llega en la S3 y la S4, y la aplicación en la S7.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Construir `conecta-nodo` versión 0.1: leer sensores de distintos buses y mostrar sus valores (Producto de la sesión en 1.4).

**Propósito de la actividad:** comprobar en la práctica lo que dice la hoja de datos de cada sensor.

**Orientaciones metodológicas:** en parejas, cada uno con su kit. Antes de pasar al siguiente paso, muestra el resultado en el Monitor serie.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Leer las hojas de datos del kit.
- **3.3** Leer el DHT22 en el Monitor serie.
- **3.4** Agregar el BME280 y la pantalla OLED por I²C.
- **3.5** Reto: 1-Wire y señal analógica.

!!! danger "Antes de conectar"
    La `ESP32` trabaja a **3,3 V**. Alimenta los sensores desde el pin `3V3`, no desde `VIN` (5 V): un pin que recibe 5 V puede dañarse. Conecta todo **con la placa desconectada** del USB.

### 3.1 Verificar el punto de partida

Tu `ESP32` carga el programa `Blink` (S1). Instala desde **Herramientas → Administrar bibliotecas**: `DHT sensor library` y `Adafruit Unified Sensor`, `Adafruit BME280 Library`, `Adafruit SSD1306` y `Adafruit GFX Library`, `OneWire` y `DallasTemperature`.

**Producto del paso:** `Blink` funcionando y las bibliotecas instaladas.

### 3.2 Leer las hojas de datos del kit

Busca las hojas de datos del `DS18B20` y del `BME280` y complétalas con el formato de la Tabla 2 (rango, precisión, interfaz, alimentación y lecturas). Después responde: ¿cuál de tus sensores sirve para detectar una helada y cuál no?

**Producto del paso:** tabla de hojas de datos de los sensores de tu kit.

### 3.3 Leer el DHT22 en el Monitor serie

Conexión: `VCC` → `3V3`, `GND` → `GND`, `DATA` → `GPIO 4`. Si tu `DHT22` no viene en módulo (tiene 4 patas), agrega una resistencia de 10 kΩ entre `DATA` y `3V3`.

```cpp title="S02_dht22.ino"
#include <DHT.h>

#define PIN_DHT 4
DHT dht(PIN_DHT, DHT22);

void setup() {
  Serial.begin(115200);
  dht.begin();
  Serial.println("conecta-nodo: lectura del DHT22");
}

void loop() {
  float t = dht.readTemperature();   // grados Celsius
  float h = dht.readHumidity();      // % de humedad relativa
  if (isnan(t) || isnan(h)) {
    Serial.println("Error: no se pudo leer el DHT22");
  } else {
    Serial.printf("T = %.1f C | HR = %.1f %%\n", t, h);
  }
  delay(2000);                       // el DHT22 admite una lectura cada 2 s
}
```

Abre el Monitor serie a **115200** baudios y sopla sobre el sensor: la humedad debe subir.

**Producto del paso:** lecturas de temperatura y humedad cada 2 segundos.

**Error frecuente:** aparece `Error: no se pudo leer el DHT22`. Revisa en este orden: el cable de datos está en otro pin, falta la resistencia de 10 kΩ, o lees más rápido que cada 2 segundos.

### 3.4 Agregar el BME280 y la pantalla OLED por I²C

Conecta **los dos** módulos a los mismos cables: `SDA` → `GPIO 21`, `SCL` → `GPIO 22`, `VCC` → `3V3`, `GND` → `GND`. Primero comprueba que la `ESP32` los "ve":

```cpp title="S02_escaner_i2c.ino"
#include <Wire.h>

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);                        // SDA, SCL
  Serial.println("Buscando dispositivos I2C...");
  for (uint8_t dir = 1; dir < 127; dir++) {
    Wire.beginTransmission(dir);
    if (Wire.endTransmission() == 0) Serial.printf("Encontrado en 0x%02X\n", dir);
  }
}

void loop() {}
```

Debes ver dos direcciones: `0x3C` (OLED) y `0x76` o `0x77` (BME280). Ahora muestra los datos en la pantalla:

```cpp title="S02_nodo_v01.ino"
#include <Wire.h>
#include <DHT.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <Adafruit_BME280.h>

DHT dht(4, DHT22);
Adafruit_SSD1306 pantalla(128, 64, &Wire, -1);
Adafruit_BME280 bme;

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);
  dht.begin();
  if (!pantalla.begin(SSD1306_SWITCHCAPVCC, 0x3C)) Serial.println("Error: OLED no encontrada");
  if (!bme.begin(0x76)) Serial.println("Error: BME280 no encontrado (prueba 0x77)");
}

void loop() {
  float tDht = dht.readTemperature();
  float tBme = bme.readTemperature();
  float p = bme.readPressure() / 100.0F;    // de Pa a hPa

  pantalla.clearDisplay();
  pantalla.setTextColor(SSD1306_WHITE);
  pantalla.setTextSize(1);
  pantalla.setCursor(0, 0);
  pantalla.println("CONECTA - nodo v0.1");
  pantalla.setTextSize(2);
  pantalla.setCursor(0, 16);
  pantalla.printf("%.1f C", tDht);
  pantalla.setTextSize(1);
  pantalla.setCursor(0, 42);
  pantalla.printf("BME280: %.1f C\n%.0f hPa", tBme, p);
  pantalla.display();

  Serial.printf("DHT22 %.1f C | BME280 %.1f C | %.0f hPa\n", tDht, tBme, p);
  delay(2000);
}
```

Compara la presión con la altitud de tu ciudad: a nivel del mar ronda los 1013 hPa; en Juliaca (unos 3800 m) verás alrededor de 640 hPa.

**Producto del paso:** la pantalla muestra temperatura y presión; el Monitor serie, las dos temperaturas.

**Error frecuente:** el escáner no encuentra nada (`SDA` y `SCL` invertidos o sin `3V3`); o el BME280 se detecta pero la humedad siempre da 0. En ese caso tu módulo probablemente es un `BMP280`, muy parecido pero sin sensor de humedad.

### 3.5 Reto: 1-Wire y señal analógica

Agrega un sensor de otro bus y compara. Elige una pestaña:

=== "DS18B20 (1-Wire)"

    Conexión: rojo → `3V3`, negro → `GND`, amarillo (datos) → `GPIO 16`, con resistencia de 4,7 kΩ entre datos y `3V3`.

    ```cpp title="S02_ds18b20.ino"
    #include <OneWire.h>
    #include <DallasTemperature.h>

    OneWire bus(16);
    DallasTemperature sondas(&bus);

    void setup() {
      Serial.begin(115200);
      sondas.begin();
      Serial.printf("Sondas 1-Wire encontradas: %d\n", sondas.getDeviceCount());
    }

    void loop() {
      sondas.requestTemperatures();
      Serial.printf("DS18B20: %.2f C\n", sondas.getTempCByIndex(0));
      delay(1000);
    }
    ```

    Si lees `-127.00`, la sonda no responde: falta la resistencia de 4,7 kΩ o el cable de datos está suelto.

=== "LDR (analógica)"

    Conexión en divisor de tensión: LDR entre `3V3` y `GPIO 34`; resistencia de 10 kΩ entre `GPIO 34` y `GND`.

    ```cpp title="S02_ldr.ino"
    const int PIN_LDR = 34;   // ADC1: sigue funcionando con el Wi-Fi activo

    void setup() {
      Serial.begin(115200);
    }

    void loop() {
      int crudo = analogRead(PIN_LDR);              // 0 a 4095
      int mv = analogReadMilliVolts(PIN_LDR);       // voltaje corregido
      Serial.printf("LDR: %4d  (%d mV)\n", crudo, mv);
      delay(500);
    }
    ```

    Tapa el sensor con la mano: el número debe bajar.

Coloca los sensores de temperatura juntos durante 5 minutos y anota sus lecturas. ¿La diferencia entre ellos cabe dentro de la precisión que declaran sus hojas de datos?

**Producto del paso:** lecturas de un tercer sensor y comparación con la precisión declarada.

**Evidencia de aprendizaje:** video corto del nodo mostrando datos en la `OLED`, captura del Monitor serie y tabla de hojas de datos (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Inventario del kit:** clasifica cada componente (sensor, actuador o comunicación) e indica su bus, rango y alimentación, según su hoja de datos.
2. **Búsqueda de antecedentes:** para cada uno de los tres problemas candidatos de tu equipo (S1), busca en las cuatro bases de la Figura 8 y registra al menos tres documentos relacionados (número de publicación, título, año y qué resuelve).
3. **Tres ideas candidatas:** redacta, para cada problema, el problema técnico (qué falla hoy y por qué) y qué tendría de nuevo tu solución frente a lo encontrado.
4. **Brief técnico:** completa `docs/proyecto-sello/brief.md` en el repositorio del equipo, sin revelar el detalle de tu idea.

**Figura 8. Bases de datos de patentes**

<div class="cx-tarjetas">
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🌐</div><b>Patentscope</b><small>OMPI · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué tiene:</b> solicitudes internacionales (PCT) y colecciones nacionales.</span><span><b>Ventaja:</b> busca en español y traduce tu consulta a otros idiomas.</span><span>patentscope.wipo.int</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🇪🇺</div><b>Espacenet</b><small>Oficina Europea · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué tiene:</b> más de 150 millones de documentos de todo el mundo.</span><span><b>Ventaja:</b> agrupa familias de patentes y filtra por clasificación.</span><span>worldwide.espacenet.com</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🌎</div><b>Latipat</b><small>Iberoamérica · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué tiene:</b> documentos de oficinas latinoamericanas, incluido el INDECOPI.</span><span><b>Ventaja:</b> encuentra lo patentado en la región, en español.</span><span>lp.espacenet.com</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🔎</div><b>Google Patents</b><small>Google · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué tiene:</b> texto completo de patentes y literatura científica.</span><span><b>Ventaja:</b> la búsqueda más sencilla para empezar.</span><span>patents.google.com</span></div></div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Adaptado de los sitios de la OMPI, la Oficina Europea de Patentes y Google.</div>

**Cómo buscar.** Combina palabras clave en español e inglés con la Clasificación Internacional de Patentes (CIP). Ejemplo para `CONECTA`:

```text
(helada OR frost) AND (alerta OR warning) AND (sensor OR wireless)
CIP: A01G 13 (protección de plantas) · G01W 1 (meteorología) · G08B 21 (alarmas)
```

### 4.2 Propósito

Conocer los componentes con los que construirás tu invención y saber si tu idea ya existe antes de invertir tiempo en ella.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S02_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué sensor de tu kit elegirías para tu invención y qué dato de su hoja de datos
justifica esa elección? ¿Qué encontraste en las bases de patentes que te obligó
a cambiar o precisar tu idea?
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
- El inventario clasifica todos los componentes del kit con su bus, rango y alimentación.
- Cada idea candidata tiene su problema técnico y al menos tres antecedentes con número de publicación.
- El brief técnico está completo en el repositorio, sin revelar el detalle de la invención.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué el `BME280` y la `OLED` pueden compartir los mismos dos cables?
2. Señala en tu inventario un sensor que no servirá para tu invención y explica por qué, con un dato de su hoja de datos.
3. ¿Qué número de publicación de tu búsqueda se parece más a tu idea y en qué se diferencia?

### 4.6 Rúbrica de evaluación

**Tabla 3. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Claridad y precisión | 25 | Inventario completo y correcto; cada idea delimita un problema técnico concreto. | Inventario con uno o dos errores; problemas técnicos algo generales. | Inventario incompleto; problemas técnicos vagos. | Sin inventario o sin problemas técnicos. | |
| 2. Rigor técnico | 25 | Datos tomados de las hojas de datos; tres antecedentes válidos por idea con número de publicación. | Datos correctos con fuentes incompletas; antecedentes suficientes. | Datos sin fuente o menos antecedentes de los pedidos. | Datos inventados o sin búsqueda de patentes. | |
| 3. Creatividad y presentación | 25 | Informe ordenado, capturas válidas, ideas originales frente a lo encontrado. | Informe ordenado con detalles menores. | Informe desordenado o capturas incompletas. | Sin estructura o sin capturas válidas. | |
| 4. Comprensión de sensores y buses* | 25 | Responde las preguntas de defensa con seguridad y relaciona bus, rango y aplicación. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** el sensor se elige por su hoja de datos (rango, precisión, interfaz y alimentación) y se conecta por el bus que esa hoja indica. Tu nodo ya lee sensores reales.

**Dinámica participativa:** "El sensor equivocado": cada pareja propone un caso en el que un sensor de su kit daría un dato falso y explica por qué.

**Metacognición:** ¿Qué bus te costó más entender y qué te ayudó a comprenderlo?

**Proyección:** en la S3 el dato saldrá del nodo: viajará por Wi-Fi hasta una base de datos.

## Bibliografía

- Aosong Electronics. (s. f.). *Digital-output relative humidity & temperature sensor/module DHT22 (AM2302)* [Hoja de datos].
- Bosch Sensortec. (2018). *BME280: Combined humidity and pressure sensor* [Hoja de datos].
- Espressif Systems. (2023). *ESP32 series datasheet* [Hoja de datos]. <https://www.espressif.com/en/support/documents/technical-documents>
- Maxim Integrated. (2019). *DS18B20: Programmable resolution 1-Wire digital thermometer* [Hoja de datos].
- Organización Mundial de la Propiedad Intelectual. (s. f.). *Patentscope*. <https://patentscope.wipo.int>
- Pizarro, J. (2023). *Internet de las cosas IoT con ESP. Manual práctico*. Paraninfo.
