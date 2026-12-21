# S12 - Análisis de datos en tiempo real con IA

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

En la S11 tu modelo aprendió de datos guardados. Pero una helada no espera a que alguien abra un reporte: el aviso sirve si llega **mientras** pasa. Además, un solo dato loco no debería despertar a nadie. Hoy analizarás los datos en el instante en que llegan, como un flujo, y llevarás esa inteligencia a la `ESP32`.

### 1.2 Índice

1. Procesamiento en streaming: Apache Kafka y Spark.
2. Procesamiento en el borde.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Detectar** eventos en tiempo real en la `ESP32` con ventanas deslizantes y el modelo de la S11, **y distinguir** cuándo un sistema necesita procesamiento en streaming en la nube.

### 1.4 Producto de sesión

- `conecta-gateway` versión 0.5: descarta datos imposibles, analiza una ventana deslizante, calcula en el borde la predicción del modelo de la S11 y publica eventos con su alerta anticipada.
- `MODO_PRUEBA`: reproduce en la placa la noche del caso para verificar la detección.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lleva el gateway de la S9 con su buzzer, el nodo y el `modelo.joblib` de la S11. | Kreps et al. (2011); Warden y Situnayake (2019), capítulo 1. |
| Clase presencial | Caso de la alarma loca, streaming con Kafka y Spark, borde con IA y detección de eventos en la `ESP32`. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Prueba con la noche simulada y con el sensor real; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la alarma que sonó por un cable suelto

A las 22:50 sonó la alarma de un gateway: el cable del sensor `DS18B20` se había soltado y la placa leyó `-127 °C`, el valor que ese sensor devuelve cuando falla. El productor salió en vano. La alarma real sonó a las 23:50, con 0,9 °C, y no alcanzó: el riego necesita media hora para proteger el cultivo. Mira llegar los datos, cada 10 minutos, y compara dos reglas (Figura 1).

**Figura 1. La misma noche con dos reglas**

<div class="cx-figura cx-stream" data-datos="22:00=4.1,22:10=3.8,22:20=3.6,22:30=3.5,22:40=3.3,22:50=-127,23:00=3.1,23:10=2.9,23:20=2.4,23:30=1.9,23:40=1.4,23:50=0.9,00:00=0.4" data-limite="1" data-ventana="4" data-caida="1" data-fila0="Dato (°C)" data-fila1="Regla de un dato" data-fila2="Regla con ventana">
<div class="cx-rejilla-d"></div>
<div class="cx-leyenda cx-resumen"><b>Regla de un dato</b> ("alerta si hay menos de 1 °C"): una falsa alarma a las 22:50 y el aviso real a las 23:50. <b>Regla con ventana</b> ("descarta lo imposible y alerta si los últimos 4 datos válidos bajaron 1 °C o más"): ninguna falsa alarma y aviso a las 23:30, <b>20 minutos antes</b>.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Ver la noche otra vez</button><button class="cx-btn cx-sec" data-cx="siguiente">Dato a dato →</button></div>
<div class="cx-nota"><i>Nota.</i> Caso ilustrativo, elaborado para explicar el tema. 🚨 alerta · 🗑️ dato descartado · el recuadro azul marca la ventana.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S11, ¿qué variable de entrada tuvo más peso en tu modelo y qué significaba?

**Comprensión**

1. ¿Por qué la regla con ventana no se asustó con el `-127`?
2. ¿Qué observa la regla con ventana que la regla de un dato no puede ver?

### 1.7 Ubicación en el curso

- Unidad: U3 - Aplicaciones y seguridad en Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Avance del producto en esta sesión: detección de eventos en tiempo real en el borde; primeras reivindicaciones.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S11</span></div><div class="cx-txt"><b>Datos que predicen</b>Modelo con el dataset propio; partes de una patente.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S12</span></div><div class="cx-txt"><b>Tiempo real en el borde</b>Eventos detectados en la ESP32; reivindicaciones.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S13</span></div><div class="cx-txt"><b>Visión por computadora</b>Cámara que detecta; reporte de viabilidad.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S14</span></div><div class="cx-txt"><b>Normativa, ética e impacto</b>Mesa redonda; documento técnico completo.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S15</span></div><div class="cx-txt"><b>Aplicación funcional, póster y borrador de patente</b>Producto de la Unidad 3 y del curso.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. Analizar donde llega el dato**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 230" role="img" aria-label="El nodo envía al gateway, que filtra, analiza la ventana y aplica el modelo; activa el buzzer al instante y publica eventos en el broker; a gran escala, Kafka y Spark procesan el flujo de miles de gateways">
<path id="cx-s12-a" class="cx-ruta" d="M90,70 H330 H570 V170 H760"/>
<path id="cx-s12-b" class="cx-ruta" d="M330,70 V170 H90"/>
<text class="cx-etq" x="210" y="58" font-size="13" text-anchor="middle">lectura · ESP-NOW</text>
<text class="cx-etq" x="450" y="58" font-size="13" text-anchor="middle">solo eventos</text>
<text class="cx-etq" x="210" y="160" font-size="13" text-anchor="middle">al instante</text>
<text class="cx-etq" x="635" y="160" font-size="13" text-anchor="middle">a gran escala</text>
<circle class="cx-paquete" r="7"><animateMotion dur="4s" repeatCount="indefinite"><mpath href="#cx-s12-a"/></animateMotion></circle>
<circle class="cx-paquete" r="6" style="fill:#c62828"><animateMotion dur="2s" repeatCount="indefinite"><mpath href="#cx-s12-b"/></animateMotion></circle>
<g transform="translate(90,70)"><g class="cx-nodo" data-orden="1" data-tit="Nodo sensor" data-info="Envía cada lectura como siempre. No sabe nada de ventanas ni modelos."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🌡️</text><text class="cx-tit" y="19" text-anchor="middle">Nodo</text></g></g>
<g transform="translate(330,70)"><g class="cx-nodo" data-orden="2" data-tit="conecta-gateway v0.5" data-info="Descarta lo imposible, guarda los últimos 4 datos válidos, mide la caída y calcula el modelo de la S11 con sus pesos. Todo en microsegundos y sin internet."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🧠</text><text class="cx-tit" y="19" text-anchor="middle">Gateway</text></g></g>
<g transform="translate(90,170)"><g class="cx-nodo" data-orden="3" data-tit="Buzzer" data-info="La alerta anticipada suena en la parcela aunque se caiga internet."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🔔</text><text class="cx-tit" y="19" text-anchor="middle">Alerta local</text></g></g>
<g transform="translate(570,70)"><g class="cx-nodo" data-orden="4" data-tit="Broker privado" data-info="Recibe los eventos (caida_rapida, dato_descartado) además de las lecturas. Con pocos equipos, MQTT basta."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🏰</text><text class="cx-tit" y="19" text-anchor="middle">Broker</text></g></g>
<g transform="translate(760,170)"><g class="cx-nodo" data-orden="5" data-tit="Kafka y Spark (a gran escala)" data-info="Con miles de gateways, Kafka guarda el flujo de eventos y Spark lo analiza en ventanas: por ejemplo, cuántas estaciones de una cuenca alertan a la vez. Hoy no lo instalarás; debes saber cuándo hace falta."><rect x="-60" y="-28" width="120" height="56" style="stroke-dasharray:6 4"/><text class="cx-ico" y="-3" text-anchor="middle">🌊</text><text class="cx-tit" y="19" text-anchor="middle">Streaming</text></g></g>
</svg>
<div class="cx-leyenda">El punto rojo es la alerta: no sale de la parcela. Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: lo urgente se decide en el gateway; a la nube suben los eventos. El streaming en la nube aparece cuando hay que analizar el flujo de muchos equipos juntos.

### 2.2 Procesamiento en streaming: Apache Kafka y Spark

En el procesamiento **por lotes** (*batch*) primero se guardan los datos y después se analizan, como hiciste en la S11. En el procesamiento **en streaming** cada dato se analiza **al llegar**, sobre una **ventana** de tiempo. Hay dos tipos de ventana (Figura 4).

**Figura 4. Ventana fija y ventana deslizante**

<div class="cx-figura">
<svg viewBox="0 0 620 170" role="img" aria-label="Una ventana fija salta de cuatro en cuatro datos; una ventana deslizante avanza de uno en uno">
<text x="10" y="30" font-size="13" font-weight="700">Fija</text>
<text x="10" y="110" font-size="13" font-weight="700">Deslizante</text>
<g fill="#eceff1" stroke="#90a4ae">
<rect x="100" y="38" width="36" height="30" rx="4"/><rect x="140" y="38" width="36" height="30" rx="4"/><rect x="180" y="38" width="36" height="30" rx="4"/><rect x="220" y="38" width="36" height="30" rx="4"/><rect x="260" y="38" width="36" height="30" rx="4"/><rect x="300" y="38" width="36" height="30" rx="4"/><rect x="340" y="38" width="36" height="30" rx="4"/><rect x="380" y="38" width="36" height="30" rx="4"/><rect x="420" y="38" width="36" height="30" rx="4"/><rect x="460" y="38" width="36" height="30" rx="4"/><rect x="500" y="38" width="36" height="30" rx="4"/><rect x="540" y="38" width="36" height="30" rx="4"/>
<rect x="100" y="118" width="36" height="30" rx="4"/><rect x="140" y="118" width="36" height="30" rx="4"/><rect x="180" y="118" width="36" height="30" rx="4"/><rect x="220" y="118" width="36" height="30" rx="4"/><rect x="260" y="118" width="36" height="30" rx="4"/><rect x="300" y="118" width="36" height="30" rx="4"/><rect x="340" y="118" width="36" height="30" rx="4"/><rect x="380" y="118" width="36" height="30" rx="4"/><rect x="420" y="118" width="36" height="30" rx="4"/><rect x="460" y="118" width="36" height="30" rx="4"/><rect x="500" y="118" width="36" height="30" rx="4"/><rect x="540" y="118" width="36" height="30" rx="4"/>
</g>
<rect x="96" y="33" width="160" height="40" rx="6" fill="none" stroke="#f9a825" stroke-width="4"><animate attributeName="x" values="96;256;416" dur="4.5s" calcMode="discrete" repeatCount="indefinite"/></rect>
<rect x="96" y="113" width="160" height="40" rx="6" fill="none" stroke="#1565c0" stroke-width="4"><animate attributeName="x" values="96;136;176;216;256;296;336;376;416" dur="4.5s" calcMode="discrete" repeatCount="indefinite"/></rect>
<text x="100" y="92" font-size="11" fill="#666">un resultado cada 4 datos: "promedio de cada 40 minutos"</text>
<text x="100" y="166" font-size="11" fill="#666">un resultado con cada dato: "caída en los últimos 4 datos"</text>
</svg>
<div class="cx-nota"><i>Nota.</i> Adaptado de Armbrust et al. (2018).</div>
</div>

Con un equipo, el gateway hace todo esto solo. Con miles de dispositivos aparecen dos herramientas estándar (Tabla 2):

**Tabla 2. MQTT, Kafka y Spark: quién hace qué**

| Herramienta | Qué hace | Cuándo la necesitas | Ejemplo con CONECTA |
|---|---|---|---|
| MQTT (broker) | Entrega mensajes al instante a quien esté suscrito. No los guarda (salvo el último retenido). | Siempre, para conectar dispositivos. | Lo que usas desde la S4. |
| Apache Kafka | Guarda el flujo de eventos en orden, repartido en particiones, por días; varios programas pueden leerlo y releerlo a su ritmo. | Cuando hay miles de mensajes por segundo o varios sistemas consumen los mismos datos. | Todas las estaciones de una región envían a Kafka; un programa alerta y otro guarda. |
| Apache Spark (Structured Streaming) | Analiza flujos con ventanas y consultas parecidas a SQL, repartiendo el cálculo en varias máquinas. | Cuando el análisis cruza datos de muchos dispositivos. | "¿Cuántas estaciones de la cuenca bajaron 2 °C en la última hora?" |

*Nota.* Elaboración propia a partir de Kreps et al. (2011) y Zaharia et al. (2016).

### 2.3 Procesamiento en el borde

En el borde no hay servidores, pero sí lo suficiente para decisiones rápidas. Hoy la `ESP32` hará cuatro cosas, de la más simple a la más inteligente:

1. **Validar:** descartar lo imposible (`-127 °C`, `NaN`) antes de usarlo. Un dato falso que entra al análisis es un problema de seguridad: compromete la **integridad**.
2. **Ventana deslizante:** guardar los últimos N datos válidos.
3. **Tendencia:** medir cuánto bajó la temperatura dentro de la ventana.
4. **Modelo en el borde:** el modelo lineal de la S11 son solo cinco números (un término independiente y cuatro pesos). Copiados a la `ESP32`, la placa predice sin internet. Para modelos más grandes, como redes neuronales, existe **TinyML**: modelos comprimidos con herramientas como TensorFlow Lite para Microcontroladores, que corren en placas como la `ESP32` (Warden y Situnayake, 2019).

**Pon a prueba la idea.** ¿Dónde lo analizarías?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Borde|Streaming en la nube|Por lotes" data-resp="Borde"><div class="cx-enun">1. Encender la sirena si la temperatura cae 1 °C en 30 minutos.</div><div class="cx-fb">Urgente y local: en el borde.</div></div>
<div class="cx-preg" data-ops="Borde|Streaming en la nube|Por lotes" data-resp="Streaming en la nube"><div class="cx-enun">2. Avisar al municipio cuando 20 estaciones de la cuenca alertan en la misma hora.</div><div class="cx-fb">Cruza datos de muchos equipos en tiempo real: streaming en la nube.</div></div>
<div class="cx-preg" data-ops="Borde|Streaming en la nube|Por lotes" data-resp="Por lotes"><div class="cx-enun">3. Reentrenar el modelo cada mes con todas las noches guardadas.</div><div class="cx-fb">No es urgente y usa todo el historial: por lotes.</div></div>
<div class="cx-preg" data-ops="Borde|Streaming en la nube|Por lotes" data-resp="Borde"><div class="cx-enun">4. Descartar la lectura -127 de un sensor desconectado.</div><div class="cx-fb">Se filtra donde nace el dato, antes de que contamine lo demás.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Configurar el procesamiento en el borde con `ESP32` para detectar eventos y generar alertas en tiempo real (Producto de la sesión en 1.4).

**Propósito de la actividad:** que tu invención avise con anticipación y sin falsas alarmas, aunque no haya internet.

**Orientaciones metodológicas:** en equipo. Un integrante programa la ventana, otro exporta el modelo de la S11 y el tercero prepara las pruebas: la noche simulada y el sensor real.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Validar y construir la ventana deslizante.
- **3.3** Llevar el modelo de la S11 al borde.
- **3.4** Detectar el evento y alertar.
- **3.5** Probar con la noche simulada y con el sensor real.

### 3.1 Verificar el punto de partida

- El gateway v0.4 de la S9 funciona con su buzzer en el GPIO 25.
- `modelo.joblib` de la S11 está en la carpeta de `conecta-ml`.

**Producto del paso:** los dos requisitos cumplidos.

### 3.2 Validar y construir la ventana deslizante

Agrega al gateway:

```cpp title="S12_gateway_v05.ino (agregados a la v0.4)"
const int   N = 4;                          // tamaño de la ventana
const float CAIDA = 1.0;                    // °C de caída en la ventana que disparan el evento
const unsigned long PERIODO = 10000;        // en clase, una muestra cada 10 s; en campo, cada 10 min
float ventana[N];                           // ventana[0] es la más reciente
int   llenos = 0;

bool valida(float t) { return !isnan(t) && t > -40 && t < 60; }   // -127 no pasa

void agregar(float t) {
  for (int i = N - 1; i > 0; i--) ventana[i] = ventana[i - 1];    // corre la ventana un lugar
  ventana[0] = t;
  if (llenos < N) llenos++;
}
```

**Producto del paso:** el programa compila.

### 3.3 Llevar el modelo de la S11 al borde

En la carpeta de `conecta-ml`, imprime los cinco números del modelo:

```python
import joblib
m = joblib.load("modelo.joblib")["modelo"]
print(f"const float B0 = {m.intercept_:.4f};")
print("const float W[4] = {" + ", ".join(f"{w:.4f}" for w in m.coef_) + "};   // t, t_10, t_20, h")
```

Pega las dos líneas impresas en el gateway y agrega la función que predice:

```cpp
const float B0 = 0.1200;                              // reemplaza con tus números
const float W[4] = {1.6200, -0.7100, 0.0500, -0.0040};   // t, t_10, t_20, h

float predecir30(float h) {                           // el mismo cálculo que hace scikit-learn
  return B0 + W[0] * ventana[0] + W[1] * ventana[1] + W[2] * ventana[2] + W[3] * h;
}
```

**Producto del paso:** con los mismos datos de entrada, la predicción del gateway y la de `predictor.py` coinciden en el primer decimal.

**Error frecuente:** las predicciones no coinciden. En la S11 la ventana avanza cada 10 minutos; si `PERIODO` es de 10 s, `t_10` ya no significa "hace 10 minutos". Para comparar, usa los mismos tres valores en ambos lados.

### 3.4 Detectar el evento y alertar

```cpp
void publicarEvento(const char* tipo, float valor) {
  if (!mqtt.connected()) return;
  char t[64], json[96];
  armarTopic(t, sizeof(t), "evento");
  snprintf(json, sizeof(json), "{\"tipo\":\"%s\",\"valor\":%.1f}", tipo, valor);
  mqtt.publish(t, json);
}

void analizar(float t, float h) {
  if (!valida(t)) { publicarEvento("dato_descartado", t); Serial.println("Descartado"); return; }
  agregar(t);
  if (llenos < N) return;
  float caida = ventana[N - 1] - ventana[0];          // cuánto bajó dentro de la ventana
  float t30 = predecir30(h);
  Serial.printf("Ventana %.1f %.1f %.1f %.1f | caída %.1f | en 30 min %.1f\n",
                ventana[3], ventana[2], ventana[1], ventana[0], caida, t30);
  if ((caida >= CAIDA || t30 < 0) && !alerta) {       // alerta anticipada: la misma de la S7
    alerta = true;
    digitalWrite(BUZZER, HIGH);
    publicar("alerta", "ON", true);
    publicarEvento(caida >= CAIDA ? "caida_rapida" : "helada_prevista", t30);
  }
}

// en loop(), fuera del if (hayDato):
#if !MODO_PRUEBA
  static unsigned long muestra = 0;
  if (millis() - muestra > PERIODO) { muestra = millis(); analizar(ultima.t, ultima.h); }
#endif
```

La alerta anticipada usa la misma variable `alerta` de la S7: `decidirEnElBorde()` la apagará cuando la temperatura vuelva a subir.

**Producto del paso:** el programa compila con `#define MODO_PRUEBA 0` como primera línea.

### 3.5 Probar con la noche simulada y con el sensor real

Cambia la primera línea a `#define MODO_PRUEBA 1`, agrega la noche del caso y **apaga el nodo** durante la prueba: sus lecturas reales apagarían la alerta.

```cpp
#define MODO_PRUEBA 1                                 // la primera línea del programa
const float NOCHE[] = {4.1, 3.8, 3.6, 3.5, 3.3, -127, 3.1, 2.9, 2.4, 1.9, 1.4, 0.9, 0.4};

// en setup(), al final:
#if MODO_PRUEBA
  strcpy(ultima.nodo, "prueba");                      // para que publicar() arme su topic
#endif

// en loop():
#if MODO_PRUEBA
  static int k = 0;
  static unsigned long paso = 0;
  if (k < 13 && millis() - paso > 2000) { paso = millis(); analizar(NOCHE[k++], 40); }
#endif
```

1. El Monitor serie muestra `Descartado` en el sexto dato y suena el buzzer en el décimo (1,9 °C), como en la Figura 1.
2. Vuelve a `MODO_PRUEBA 0`. Enfría el sensor real (una bolsa con hielo) y observa cómo la caída crece hasta disparar la alerta.
3. Desconecta el cable de datos del sensor: debe aparecer `Descartado`, no una alarma.

**Producto del paso:** video de la noche simulada y del sensor real con hielo.

**Evidencia de aprendizaje:** capturas del Monitor serie con el dato descartado y la alerta anticipada, del evento recibido en el broker y de la comparación de predicciones (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Tiempo real de tu invención:** define el evento que tu invención debe detectar en el instante, con su ventana, su regla o modelo y su prueba simulada. Implementa la detección en el prototipo.
2. **Taller de reivindicaciones:** estudia el ejemplo resuelto (Tabla 3) y redacta una reivindicación independiente y dos dependientes para tu invención.

**Tabla 3. Ejemplo resuelto: reivindicaciones de CONECTA**

| N.º | Reivindicación | Qué enseña |
|---|---|---|
| 1 | Un sistema de alerta temprana de heladas que comprende: (a) al menos un nodo sensor de temperatura que transmite sus lecturas por radio a un concentrador; (b) un concentrador que activa una alarma local; **caracterizado porque** el concentrador descarta las lecturas fuera de un rango físico, calcula la caída de temperatura dentro de una ventana de las últimas lecturas válidas y activa la alarma cuando esa caída supera un umbral, sin depender de una conexión a internet. | Reivindicación **independiente**: nombra todos los elementos esenciales y, tras "caracterizado porque", lo que la distingue del estado de la técnica. |
| 2 | El sistema según la reivindicación 1, caracterizado porque el concentrador calcula además una predicción de la temperatura futura con un modelo entrenado con datos del propio sitio. | Reivindicación **dependiente**: agrega un detalle a la 1. |
| 3 | El sistema según la reivindicación 1 o 2, caracterizado porque el concentrador acciona un sistema de riego por aspersión con un tiempo máximo de funcionamiento independiente de la red. | Otra dependiente: protege una variante útil. |

*Nota.* Ejemplo ilustrativo, elaborado para explicar el tema. Que una reivindicación esté bien redactada no la hace nueva: su novedad depende del estado de la técnica que encontraste en la Unidad 1.

### 4.2 Propósito

Que tu invención reaccione en el instante con la menor cantidad de falsas alarmas, y empezar a escribir lo que protegerá su patente.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S12_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué falsa alarma o qué aviso tardío evitó tu regla de tiempo real?
¿Qué parte de tu procesamiento llevaste a tu primera reivindicación y por qué?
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
- El prototipo detecta en el borde el evento de la invención, descarta datos imposibles y tiene su prueba simulada.
- Incluye una reivindicación independiente y dos dependientes, con la estructura del ejemplo.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué diferencia hay entre una ventana fija y una deslizante? ¿Cuál usa tu gateway?
2. ¿Por qué validar los datos en el borde es también una medida de seguridad?
3. ¿Cuándo necesitaría tu invención Kafka o Spark, y cuándo no?

### 4.6 Rúbrica de evaluación

**Tabla 4. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Innovación y relevancia | 25 | El evento detectado responde al problema de la invención y se refleja en una reivindicación bien estructurada. | Evento pertinente; reivindicación con fallas menores. | Evento genérico o reivindicación sin estructura. | Sin evento propio ni reivindicación. | |
| 2. Calidad técnica y funcionalidad | 25 | Validación, ventana, modelo en el borde y alerta funcionan con la noche simulada y con el sensor real. | Funciona sin uno de los elementos. | Solo funciona la prueba simulada. | Sin detección funcional. | |
| 3. Informe y presentación | 25 | Informe claro con evidencias, reivindicaciones y error diagnosticado. | Informe con omisiones menores. | Informe incompleto. | Sin informe. | |
| 4. Comprensión del procesamiento en tiempo real* | 25 | Explica ventanas, borde frente a streaming y el papel de Kafka y Spark con su propio prototipo. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** en tiempo real se analiza cada dato al llegar, sobre una ventana; lo urgente y lo local se decide en el borde, incluso con un modelo; y Kafka y Spark aparecen cuando el flujo de miles de equipos debe guardarse y cruzarse.

**Dinámica participativa:** "¿Dato loco o evento real?": el docente dicta una serie de lecturas y cada equipo levanta 🗑️ (descartar), 🚨 (alertar) o ✋ (esperar más datos).

**Metacognición:** ¿Qué dato imposible podría producir el sensor de tu invención y cómo lo reconoces?

**Proyección:** en la S13 tu sistema empezará a ver: visión por computadora para detectar lo que ningún sensor de temperatura puede medir.

## Bibliografía

- Armbrust, M., Das, T., Torres, J., Yavuz, B., Zhu, S., Xin, R., Ghodsi, A., Stoica, I. y Zaharia, M. (2018). Structured Streaming: A declarative API for real-time applications in Apache Spark. En *Proceedings of the 2018 International Conference on Management of Data* (pp. 601-613). ACM. <https://doi.org/10.1145/3183713.3190664>
- Kreps, J., Narkhede, N. y Rao, J. (2011). Kafka: A distributed messaging system for log processing. En *Proceedings of the NetDB Workshop*.
- Warden, P. y Situnayake, D. (2019). *TinyML: Machine learning with TensorFlow Lite on Arduino and ultra-low-power microcontrollers*. O'Reilly Media.
- Zaharia, M., Xin, R. S., Wendell, P., Das, T., Armbrust, M., Dave, A., Meng, X., Rosen, J., Venkataraman, S., Franklin, M. J., Ghodsi, A., Gonzalez, J., Shenker, S. y Stoica, I. (2016). Apache Spark: A unified engine for big data processing. *Communications of the ACM, 59*(11), 56-65. <https://doi.org/10.1145/2934664>
