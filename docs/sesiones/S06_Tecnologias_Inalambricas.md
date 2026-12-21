# S6 - Tecnologías inalámbricas para IoT

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Hasta ahora tu nodo vivió junto al router. Pero el cultivo no está junto al router: está en la parcela, a cientos de metros, sin enchufe y sin internet. Hoy aprenderás a elegir la tecnología inalámbrica que llega hasta donde ocurre el fenómeno, gastando lo mínimo de batería, y la medirás tú mismo.

### 1.2 Índice

1. Tecnologías inalámbricas para IoT: Wi-Fi, Bluetooth de baja energía (BLE), ESP-NOW, Zigbee, LoRaWAN y NB-IoT.
2. Criterios de selección según alcance, consumo y robustez.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Configurar y medir** enlaces Wi-Fi, BLE y ESP-NOW con la `ESP32` **y seleccionar** la tecnología inalámbrica adecuada a tu invención según su alcance, consumo y robustez.

### 1.4 Producto de sesión

- `conecta-nodo` versión 0.4: envía sus lecturas por `ESP-NOW`, sin conectarse a ningún router.
- `conecta-gateway` versión 0.1: la segunda `ESP32` del equipo recibe por `ESP-NOW` y publica por `MQTT`, junto con la intensidad de la señal (RSSI) de cada mensaje.
- Tabla de alcance, pérdidas y consumo estimado, medidos por el equipo.
- Escenario de red de la invención.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lleva las **dos** `ESP32` del equipo, un power bank con cable USB de datos y la app **nRF Connect** instalada en tu celular. El broker y `suscriptor.py` de la S4 deben funcionar. | Espressif Systems (2024), guía de ESP-NOW; Al-Fuqaha et al. (2015), apartado de tecnologías de comunicación. |
| Clase presencial | Caso de la señal que no llegaba, comparación de tecnologías, montaje del gateway y prueba de alcance caminando por el campus. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión de la tabla de mediciones y del escenario de red; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la señal que no llegaba

Un equipo probó su nodo en el patio de la casa del productor y funcionó perfecto. Lo instaló en la parcela, a **250 metros** de la casa, y el Monitor serie se quedó para siempre en `Conectando a Wi-Fi....`. El router seguía encendido; simplemente su señal no llegaba tan lejos. Elige una tecnología en la Figura 1 y comprueba si habría llegado.

**Figura 1. ¿Hasta dónde llega cada tecnología?**

<div class="cx-figura cx-selector" data-inicial="wifi">
<svg viewBox="0 0 640 300" role="img" aria-label="Mapa: casa con router a la izquierda y parcela con el nodo a 250 metros; círculos de alcance según la tecnología elegida">
<rect x="0" y="0" width="640" height="300" fill="#e8f5e9"/>
<path d="M0,250 C160,230 300,270 640,245" stroke="#bcaaa4" stroke-width="14" fill="none" opacity=".6"/>
<rect x="400" y="80" width="150" height="140" rx="8" fill="#c5e1a5" stroke="#7cb342" stroke-dasharray="6 4"/>
<text x="475" y="102" font-size="12" font-weight="700" text-anchor="middle">Parcela de papa</text>
<g font-size="16"><text x="418" y="200">🌱</text><text x="448" y="200">🌱</text><text x="478" y="200">🌱</text><text x="508" y="200">🌱</text><text x="418" y="130">🌱</text><text x="508" y="130">🌱</text></g>
<circle class="cx-rango" data-ver="ble" cx="60" cy="150" r="32" fill="#1565c0" fill-opacity=".18" stroke="#1565c0" stroke-width="2"/>
<circle class="cx-rango" data-ver="wifi" cx="60" cy="150" r="96" fill="#f9a825" fill-opacity=".2" stroke="#f9a825" stroke-width="2"/>
<circle class="cx-rango" data-ver="espnow" cx="60" cy="150" r="480" fill="#2e7d32" fill-opacity=".12" stroke="#2e7d32" stroke-width="2"/>
<circle class="cx-rango" data-ver="lora" cx="60" cy="150" r="900" fill="#6a1b9a" fill-opacity=".1" stroke="#6a1b9a" stroke-width="2"/>
<line x1="60" y1="275" x2="460" y2="275" stroke="#455a64" stroke-width="1.5"/><line x1="60" y1="269" x2="60" y2="281" stroke="#455a64" stroke-width="1.5"/><line x1="460" y1="269" x2="460" y2="281" stroke="#455a64" stroke-width="1.5"/>
<text x="260" y="292" font-size="12" text-anchor="middle" fill="#455a64">250 m</text>
<text x="60" y="158" font-size="30" text-anchor="middle">🏠</text>
<text x="60" y="185" font-size="11" font-weight="700" text-anchor="middle">casa y router</text>
<text x="460" y="160" font-size="26" text-anchor="middle">📟</text>
<text x="460" y="178" font-size="11" font-weight="700" text-anchor="middle">nodo</text>
<g data-ver="wifi ble"><rect x="478" y="136" width="66" height="22" rx="11" fill="#c62828"/><text x="511" y="151" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">no llega</text></g>
<g data-ver="espnow lora"><rect x="478" y="136" width="66" height="22" rx="11" fill="#2e7d32"/><text x="511" y="151" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">llega</text></g>
</svg>
<div class="cx-controles"><button class="cx-btn" data-sel="wifi">📶 Wi-Fi</button><button class="cx-btn" data-sel="ble">🔵 BLE</button><button class="cx-btn" data-sel="espnow">📡 ESP-NOW</button><button class="cx-btn" data-sel="lora">🛰️ LoRa</button></div>
<div class="cx-leyenda">
<div class="cx-info" data-ver="wifi"><b>Wi-Fi:</b> un router doméstico cubre unos 50 a 100 m al aire libre. <b>No llega</b> a la parcela.</div>
<div class="cx-info" data-ver="ble"><b>BLE:</b> de 10 a 30 m. Está pensado para un celular cercano, no para cubrir un campo. <b>No llega.</b></div>
<div class="cx-info" data-ver="espnow"><b>ESP-NOW:</b> con línea de vista suele superar los 200 m, sin router ni internet. <b>Llega</b>, con una segunda ESP32 como gateway en la casa.</div>
<div class="cx-info" data-ver="lora"><b>LoRa:</b> kilómetros, enviando muy pocos bytes. <b>Llega de sobra</b>, pero necesita un módulo LoRa que no está en el kit.</div>
</div>
<div class="cx-nota"><i>Nota.</i> Alcances aproximados en campo abierto; dependen de la antena, los obstáculos y la potencia. Elaboración propia.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S3, ¿qué capa de la arquitectura falló en este caso?

**Comprensión**

1. ¿Por qué funcionó en el patio y no en la parcela?
2. ¿Qué tendrías que agregar en la casa para usar ESP-NOW?

### 1.7 Ubicación en el curso

- Unidad: U2 - Tecnologías y servicios en Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Red de sensores y dispositivos con visualización web y postulación de la invención al Programa Patenta, con su constancia.
- Avance del producto en esta sesión: el nodo envía sin router a un gateway propio; descripción de la invención para la postulación.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S6</span></div><div class="cx-txt"><b>Enlace inalámbrico y gateway</b>El nodo llega a la parcela; descripción de la invención.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S7</span></div><div class="cx-txt"><b>Nube y dashboard web</b>Los datos se ven desde cualquier lugar; evidencia del prototipo.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S8</span></div><div class="cx-txt"><b>Seguridad y postulación</b>Autenticación y cifrado; postulación al Programa Patenta.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S9</span></div><div class="cx-txt"><b>Actuadores, OTA y monitoreo</b>Control remoto y actualización a distancia.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S10</span></div><div class="cx-txt"><b>Red de sensores con web y constancia</b>Producto de la Unidad 2.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. El nodo de campo ya no necesita router**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 200" role="img" aria-label="El nodo envía por ESP-NOW al gateway; el gateway usa Wi-Fi y MQTT para llegar al broker y a la base de datos">
<rect x="0" y="10" width="300" height="180" rx="12" fill="#c5e1a5" opacity=".4"/>
<rect x="310" y="10" width="530" height="180" rx="12" fill="#bbdefb" opacity=".35"/>
<text x="14" y="34" font-size="14" font-weight="700">Parcela</text>
<text x="324" y="34" font-size="14" font-weight="700">Casa</text>
<path id="cx-s06-a" class="cx-ruta" d="M100,110 H400 H560 H740"/>
<text class="cx-etq" x="250" y="98" font-size="13" text-anchor="middle">ESP-NOW · 250 m</text>
<text class="cx-etq" x="480" y="98" font-size="13" text-anchor="middle">Wi-Fi</text>
<text class="cx-etq" x="650" y="98" font-size="13" text-anchor="middle">MQTT</text>
<circle class="cx-paquete" r="7"><animateMotion dur="4s" repeatCount="indefinite"><mpath href="#cx-s06-a"/></animateMotion></circle>
<circle class="cx-paquete" r="7"><animateMotion dur="4s" repeatCount="indefinite" begin="-2s"><mpath href="#cx-s06-a"/></animateMotion></circle>
<g transform="translate(100,110)"><g class="cx-nodo" data-orden="1" data-tit="conecta-nodo v0.4" data-info="Lee el DHT22 y envía un paquete ESP-NOW directo a la dirección física (MAC) del gateway. No se conecta a ningún router, por eso está listo para enviar en milisegundos."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📟</text><text class="cx-tit" y="19" text-anchor="middle">Nodo</text></g></g>
<g transform="translate(400,110)"><g class="cx-nodo" data-orden="2" data-tit="conecta-gateway v0.1" data-info="La segunda ESP32 del equipo. Escucha ESP-NOW y, a la vez, está conectada al Wi-Fi de la casa. Traduce cada paquete a un mensaje MQTT y le agrega el RSSI."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🛜</text><text class="cx-tit" y="19" text-anchor="middle">Gateway</text></g></g>
<g transform="translate(560,110)"><g class="cx-nodo" data-orden="3" data-tit="Router Wi-Fi" data-info="El mismo de siempre. Ojo: ESP-NOW y Wi-Fi comparten la radio del gateway, así que el nodo debe transmitir en el mismo canal que usa este router."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📶</text><text class="cx-tit" y="19" text-anchor="middle">Router</text></g></g>
<g transform="translate(740,110)"><g class="cx-nodo" data-orden="4" data-tit="Broker y SQLite" data-info="Mosquitto y suscriptor.py de la S4, sin cambios: reciben lo mismo que antes, ahora con el RSSI."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🗄️</text><text class="cx-tit" y="19" text-anchor="middle">Broker</text></g></g>
</svg>
<div class="cx-leyenda">Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: el nodo de campo solo necesita alcanzar al gateway. El gateway, que está en la casa, es quien tiene Wi-Fi e internet. Así se separa la red **de campo** (largo alcance, bajo consumo) de la red **de la casa** (rápida, con enchufe).

### 2.2 Tecnologías inalámbricas para IoT: Wi-Fi, Bluetooth de baja energía (BLE), ESP-NOW, Zigbee, LoRaWAN y NB-IoT

Toda tecnología inalámbrica negocia el mismo trío: **más alcance** cuesta más energía o menos velocidad; **menos consumo** cuesta alcance o velocidad. Gira las tarjetas de la Figura 4.

**Figura 4. Seis tecnologías inalámbricas**

<div class="cx-figura">
<div class="cx-tarjetas">
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">📶</div><b>Wi-Fi</b><small>IEEE 802.11 · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Alcance:</b> decenas de metros.</span><span><b>Consumo:</b> alto.</span><span><b>Velocidad:</b> muy alta.</span><span><b>Necesita:</b> un router.</span><span><b>En el kit:</b> sí, en la ESP32.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🔵</div><b>BLE</b><small>Bluetooth Low Energy · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Alcance:</b> 10 a 30 m.</span><span><b>Consumo:</b> muy bajo.</span><span><b>Velocidad:</b> media.</span><span><b>Necesita:</b> un celular o un receptor cerca.</span><span><b>En el kit:</b> sí, en la ESP32.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">📡</div><b>ESP-NOW</b><small>Espressif · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Alcance:</b> cientos de metros con línea de vista.</span><span><b>Consumo:</b> bajo: no hay conexión que negociar.</span><span><b>Mensaje:</b> hasta 250 bytes.</span><span><b>Necesita:</b> otra ESP32.</span><span><b>En el kit:</b> sí.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🕸️</div><b>Zigbee</b><small>IEEE 802.15.4 · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Alcance:</b> 10 a 100 m por salto; la red en malla lo extiende.</span><span><b>Consumo:</b> muy bajo.</span><span><b>Necesita:</b> un coordinador.</span><span><b>En el kit:</b> no (sí en la ESP32-C6 o H2).</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🛰️</div><b>LoRaWAN</b><small>LoRa Alliance · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Alcance:</b> 2 a 15 km.</span><span><b>Consumo:</b> muy bajo.</span><span><b>Velocidad:</b> muy baja: pocos bytes por mensaje.</span><span><b>Necesita:</b> módulo LoRa y un gateway LoRaWAN.</span><span><b>En el kit:</b> no.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">📱</div><b>NB-IoT</b><small>3GPP, red celular · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Alcance:</b> la cobertura del operador.</span><span><b>Consumo:</b> bajo.</span><span><b>Necesita:</b> módulo, chip SIM y plan de datos.</span><span><b>Ojo:</b> verifica la cobertura en la zona.</span><span><b>En el kit:</b> no.</span></div></div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Valores típicos. Adaptado de Al-Fuqaha et al. (2015), Espressif Systems (2024) y Mekki et al. (2019).</div>
</div>

**ESP-NOW por dentro.** Es un protocolo de Espressif que envía paquetes cortos directamente a la dirección física (MAC) de otra ESP32, usando la radio Wi-Fi pero **sin conectarse a un router**. Por eso el nodo está listo para enviar en milisegundos, mientras que conectarse a un router toma segundos. Su límite: solo habla con otras placas de Espressif.

### 2.3 Criterios de selección según alcance, consumo y robustez

- **Alcance:** distancia real, con obstáculos, entre el nodo y quien recibe. Se mide con el **RSSI** (*Received Signal Strength Indicator*), la potencia con que llega la señal, en dBm: cuanto más cerca de 0, mejor (Tabla 2).
- **Consumo:** energía por mensaje = voltaje × corriente × **tiempo con la radio encendida**. El tiempo pesa tanto como la corriente.
- **Robustez:** porcentaje de mensajes que llegan, sobre todo cuando la señal es débil.

**Tabla 2. Cómo leer el RSSI**

| RSSI | Calidad | Qué esperar |
|---|---|---|
| Mayor que −60 dBm | Excelente | Llega todo. |
| −60 a −75 dBm | Buena | Llega casi todo. |
| −75 a −85 dBm | Débil | Empiezan las pérdidas. |
| Menor que −85 dBm | Al límite | Se pierden muchos mensajes. |

*Nota.* Referencia práctica aproximada para la ESP32. Elaboración propia.

**Figura 5. Cuatro preguntas para elegir la tecnología**

<div class="cx-figura cx-escalonado">
<div class="cx-cadena">
<div class="cx-eslabon cx-a" style="--i:0"><span class="cx-emoji">📏</span><b>¿Qué distancia?</b>Mídela con obstáculos, no en el mapa.</div>
<div class="cx-flecha cx-a" style="--i:1">→</div>
<div class="cx-eslabon cx-a" style="--i:1"><span class="cx-emoji">🔋</span><b>¿Con qué energía?</b>Enchufe, batería o panel solar.</div>
<div class="cx-flecha cx-a" style="--i:2">→</div>
<div class="cx-eslabon cx-a" style="--i:2"><span class="cx-emoji">📦</span><b>¿Cuántos datos?</b>Un número cada 5 min o una foto.</div>
<div class="cx-flecha cx-a" style="--i:3">→</div>
<div class="cx-eslabon cx-a" style="--i:3"><span class="cx-emoji">🏗️</span><b>¿Qué infraestructura hay?</b>Router, cobertura celular o nada.</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
</div>

**Pon a prueba la idea.** ¿Qué tecnología elegirías?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Wi-Fi|BLE|ESP-NOW|LoRaWAN|NB-IoT" data-resp="LoRaWAN"><div class="cx-enun">1. Sensores de humedad del suelo repartidos en 3 km de pastizal, sin internet ni cobertura celular, con batería.</div><div class="cx-fb">Kilómetros, pocos bytes y batería: es el caso típico de LoRaWAN, con un gateway propio.</div></div>
<div class="cx-preg" data-ops="Wi-Fi|BLE|ESP-NOW|LoRaWAN|NB-IoT" data-resp="BLE"><div class="cx-enun">2. Un termómetro para la cámara de frío que el técnico lee con su celular al pasar.</div><div class="cx-fb">Distancia corta y el celular como receptor: BLE.</div></div>
<div class="cx-preg" data-ops="Wi-Fi|BLE|ESP-NOW|LoRaWAN|NB-IoT" data-resp="ESP-NOW"><div class="cx-enun">3. Cinco nodos ESP32 a 150 m de la casa, que tiene Wi-Fi.</div><div class="cx-fb">Es la arquitectura de hoy: ESP-NOW hasta un gateway en la casa.</div></div>
<div class="cx-preg" data-ops="Wi-Fi|BLE|ESP-NOW|LoRaWAN|NB-IoT" data-resp="NB-IoT"><div class="cx-enun">4. Medidores de agua en las casas de una ciudad con buena cobertura celular, sin gateway propio.</div><div class="cx-fb">La red ya existe: la del operador.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Configurar y medir enlaces Wi-Fi, BLE y ESP-NOW y diseñar el escenario de red de la invención (Producto de la sesión en 1.4).

**Propósito de la actividad:** elegir la tecnología de tu invención con distancias y pérdidas medidas, no con las cifras del folleto.

**Orientaciones metodológicas:** en equipo, con dos `ESP32`: una será el gateway (junto a la laptop) y la otra el nodo (con power bank). Para medir el alcance, un integrante camina con el nodo y otro anota lo que llega.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Programar `conecta-gateway`.
- **3.3** Enviar por ESP-NOW desde `conecta-nodo` v0.4.
- **3.4** Medir alcance y pérdidas.
- **3.5** Comparar con Wi-Fi y BLE.
- **3.6** Diseñar el escenario de red de la invención.

### 3.1 Verificar el punto de partida

- Mosquitto y `suscriptor.py` de la S4 funcionan.
- Las dos `ESP32` cargan el Blink; el paquete **esp32** del Arduino IDE es la versión 3.x (**Herramientas → Placa → Gestor de placas**).
- El power bank enciende el nodo sin la laptop.

**Producto del paso:** los tres requisitos cumplidos.

### 3.2 Programar `conecta-gateway`

Carga este programa en la `ESP32` que se quedará junto a la laptop:

```cpp title="S06_gateway.ino"
#include <WiFi.h>
#include <esp_now.h>
#include <PubSubClient.h>

const char* WIFI_SSID  = "TU_RED";
const char* WIFI_CLAVE = "TU_CLAVE";
const char* BROKER     = "192.168.1.50";        // IP de la laptop

typedef struct { char nodo[16]; float t; float h; uint32_t n; } Lectura;   // igual en el nodo

WiFiClient red;
PubSubClient mqtt(red);
volatile bool hayDato = false;
Lectura ultima;
int rssi = 0;

void alRecibir(const esp_now_recv_info_t* info, const uint8_t* datos, int largo) {
  if (largo != sizeof(Lectura)) return;           // ignora paquetes ajenos
  memcpy(&ultima, datos, sizeof(Lectura));
  rssi = info->rx_ctrl->rssi;
  hayDato = true;                                 // se publica en loop(), no aquí
}

void setup() {
  Serial.begin(115200);
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_CLAVE);
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.printf("\nMAC del gateway: %s | canal: %d\n", WiFi.macAddress().c_str(), WiFi.channel());
  if (esp_now_init() != ESP_OK) Serial.println("Error al iniciar ESP-NOW");
  esp_now_register_recv_cb(alRecibir);
  mqtt.setServer(BROKER, 1883);
}

void loop() {
  if (!mqtt.connected()) {
    if (mqtt.connect("conecta-gw")) Serial.println("Broker conectado");
    else { delay(2000); return; }
  }
  mqtt.loop();
  if (hayDato) {
    hayDato = false;
    char topic[48], json[128];
    snprintf(topic, sizeof(topic), "conecta/%s/lecturas", ultima.nodo);
    snprintf(json, sizeof(json), "{\"t\":%.1f,\"h\":%.1f,\"n\":%lu,\"rssi\":%d}",
             ultima.t, ultima.h, (unsigned long)ultima.n, rssi);
    mqtt.publish(topic, json);
    Serial.printf("%s %s\n", topic, json);
  }
}
```

Anota la **MAC** y el **canal** que muestra el Monitor serie: los necesitas en el nodo.

**Producto del paso:** Monitor serie con `MAC del gateway`, `canal` y `Broker conectado`.

### 3.3 Enviar por ESP-NOW desde `conecta-nodo` v0.4

Carga este programa en la otra `ESP32`, con la MAC y el canal del paso 3.2:

```cpp title="S06_nodo_v04.ino"
#include <WiFi.h>
#include <esp_now.h>
#include <esp_wifi.h>
#include <DHT.h>

uint8_t GATEWAY[] = {0x24, 0x6F, 0x28, 0xAA, 0xBB, 0xCC};   // MAC del gateway (paso 3.2)
const uint8_t CANAL = 6;                                     // canal del gateway (paso 3.2)

typedef struct { char nodo[16]; float t; float h; uint32_t n; } Lectura;
Lectura msg = {"conecta-01"};
DHT dht(4, DHT22);

void setup() {
  Serial.begin(115200);
  dht.begin();
  WiFi.mode(WIFI_STA);                                       // radio encendida, sin router
  esp_wifi_set_channel(CANAL, WIFI_SECOND_CHAN_NONE);
  if (esp_now_init() != ESP_OK) { Serial.println("Error al iniciar ESP-NOW"); return; }
  esp_now_peer_info_t par = {};
  memcpy(par.peer_addr, GATEWAY, 6);
  par.channel = CANAL;
  esp_now_add_peer(&par);
  Serial.printf("ESP-NOW listo a los %lu ms del arranque\n", millis());
}

void loop() {
  msg.t = dht.readTemperature();
  msg.h = dht.readHumidity();
  msg.n++;                                                   // número de mensaje: delata pérdidas
  esp_err_t r = esp_now_send(GATEWAY, (uint8_t*)&msg, sizeof(msg));
  Serial.printf("#%lu %s\n", (unsigned long)msg.n, r == ESP_OK ? "enviado" : "error");
  delay(5000);
}
```

En el Monitor serie del gateway debe aparecer una línea cada 5 s, con `n` y `rssi`.

**Producto del paso:** lecturas del nodo llegando al broker a través del gateway.

**Error frecuente:** el nodo dice `enviado`, pero el gateway no recibe nada. Casi siempre el **canal** del nodo no coincide con el del router (el gateway solo escucha en el canal de su Wi-Fi) o la MAC tiene un dígito errado. Si el router cambia de canal solo, fíjalo en su configuración.

### 3.4 Medir alcance y pérdidas

1. En la laptop: `mosquitto_sub -h localhost -t "conecta/#" -v`.
2. Un integrante se aleja con el nodo y el power bank: 5, 20, 50 y 100 m, y más allá si el campus lo permite. Se detiene un minuto en cada punto.
3. Otro anota el RSSI promedio y los mensajes perdidos: si `n` salta de 14 a 17, se perdieron 2.

**Producto del paso:** Tabla 3 con las filas de ESP-NOW completas.

### 3.5 Comparar con Wi-Fi y BLE

**Wi-Fi.** Carga en el nodo este programa, que mide cuánto tarda en conectarse y la señal del router:

```cpp title="S06_wifi_tiempo.ino"
#include <WiFi.h>
void setup() {
  Serial.begin(115200);
  WiFi.begin("TU_RED", "TU_CLAVE");
  while (WiFi.status() != WL_CONNECTED) delay(10);
  Serial.printf("Wi-Fi listo a los %lu ms del arranque\n", millis());
}
void loop() { Serial.printf("RSSI del router: %d dBm\n", WiFi.RSSI()); delay(1000); }
```

Repite el recorrido del paso 3.4 alejándote del router.

**BLE.** Carga este programa y, en **nRF Connect → Scanner**, busca `conecta-01`: la app muestra su RSSI. Repite el recorrido.

```cpp title="S06_ble_baliza.ino"
#include <BLEDevice.h>
void setup() {
  BLEDevice::init("conecta-01");
  BLEDevice::getAdvertising()->start();   // se anuncia para que cualquier celular la vea
}
void loop() { delay(1000); }
```

**Tabla 3. Medición propia de alcance, pérdidas y consumo**

| Tecnología | Listo para enviar (ms desde el arranque) | RSSI a 20 m | RSSI a 50 m | Distancia máxima con 0 % de pérdidas | Energía estimada para quedar listo (mJ) |
|---|---|---|---|---|---|
| Wi-Fi | | | | | |
| BLE | No aplica | | | | No aplica |
| ESP-NOW | | | | | |

*Nota.* Energía estimada = 3,3 V × 0,13 A × tiempo en segundos × 1000. Usa 0,13 A como referencia aproximada de la ESP32 con la radio activa: es una estimación, no una medición de corriente.

Lo que debes notar: Wi-Fi necesita segundos para quedar listo y ESP-NOW, milisegundos. Con un envío cada 5 minutos y la placa dormida entre envíos, esa diferencia decide cuántos días dura la batería.

**Producto del paso:** Tabla 3 completa.

### 3.6 Diseñar el escenario de red de la invención

En equipo, dibuja el mapa del lugar real donde funcionará tu invención (croquis o captura de Google Maps): ubica los nodos, el gateway y la fuente de internet; escribe las **distancias reales** y la tecnología de cada enlace. Justifica cada enlace con una fila de tu Tabla 3.

**Producto del paso:** escenario de red con distancias, tecnologías y justificación.

**Evidencia de aprendizaje:** Monitor serie del gateway con `rssi`, Tabla 3 medida y escenario de red de la invención (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Prototipo con la tecnología elegida:** aplica a tu invención la tecnología del escenario de red (paso 3.6), con sus sensores definitivos, y deja el sistema enviando al broker al menos dos horas. Calcula el porcentaje de mensajes perdidos con el campo `n`.
2. **Descripción de la invención para la postulación**, en una página:

    ```text
    1. Título (técnico, sin marcas)
    2. Problema técnico (ficha de la S3, corregida)
    3. Solución propuesta: qué hace la invención y con qué componentes, sin detalles de código
    4. Ventaja frente al estado de la técnica: qué logra que los antecedentes de tu matriz no logran
    5. Evidencia de experimentación: datalogger, dataset y mediciones (S4 a S6)
    ```

### 4.2 Propósito

Que tu prototipo funcione a la distancia real de su uso y que la descripción de la invención esté lista para la revisión cruzada de la S7 y la postulación de la S8.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S06_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
Según tu Tabla 3, ¿a qué distancia empezaron las pérdidas y cuánto más lejos está el
lugar real de tu invención? ¿Qué cambiarías (tecnología, antena o ubicación del gateway)?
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
- El prototipo usa la tecnología del escenario de red y reporta su porcentaje de pérdidas en dos horas o más.
- La Tabla 3 tiene mediciones propias de al menos dos tecnologías.
- El escenario de red tiene distancias reales y cada enlace está justificado con una medición.
- La descripción de la invención tiene las cinco partes y no revela código.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué el nodo con ESP-NOW queda listo para enviar mucho antes que con Wi-Fi?
2. ¿Por qué el nodo debe usar el mismo canal que el router del gateway?
3. Con tu Tabla 3: ¿hasta qué distancia es confiable tu enlace y cómo lo sabes?

### 4.6 Rúbrica de evaluación

**Tabla 4. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Dominio técnico | 25 | Nodo y gateway funcionan con ESP-NOW y MQTT; el prototipo usa la tecnología elegida. | Funciona con ajustes menores. | Enlace parcial o inestable. | Sin enlace funcional. | |
| 2. Documentación y soporte | 25 | Tabla 3 completa, escenario de red con distancias reales y descripción de la invención en cinco partes. | Documentos con omisiones menores. | Faltan mediciones o partes de la descripción. | Sin tabla o sin descripción. | |
| 3. Resolución de problemas | 25 | Diagnostica un error real (canal, MAC, alcance) con evidencia y lo resuelve. | Diagnostica y resuelve con ayuda. | Describe el error sin resolverlo. | No reporta errores. | |
| 4. Comprensión de las tecnologías inalámbricas* | 25 | Justifica su elección con alcance, consumo y robustez medidos. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** no hay tecnología mejor, sino una adecuada a la distancia, la energía, los datos y la infraestructura del caso. Mídela antes de elegirla.

**Dinámica participativa:** "Subasta de metros": cada equipo anuncia la distancia máxima sin pérdidas que midió con ESP-NOW; el ganador explica qué hizo distinto (altura, orientación, obstáculos).

**Metacognición:** ¿Qué supuesto sobre el alcance tenías antes de medir y resultó falso?

**Proyección:** en la S7 llevarás estos datos a la nube y los verás en un dashboard web desde cualquier lugar.

## Bibliografía

- Al-Fuqaha, A., Guizani, M., Mohammadi, M., Aledhari, M. y Ayyash, M. (2015). Internet of Things: A survey on enabling technologies, protocols, and applications. *IEEE Communications Surveys & Tutorials, 17*(4), 2347-2376. <https://doi.org/10.1109/COMST.2015.2444095>
- Espressif Systems. (2024). *ESP-NOW* [Guía de programación de ESP-IDF]. <https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/network/esp_now.html>
- Mekki, K., Bajic, E., Chaxel, F. y Meyer, F. (2019). A comparative study of LPWAN technologies for large-scale IoT deployment. *ICT Express, 5*(1), 1-7. <https://doi.org/10.1016/j.icte.2017.12.005>
