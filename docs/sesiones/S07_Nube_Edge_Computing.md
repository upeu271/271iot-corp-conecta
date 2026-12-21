# S7 - Plataformas y servicios en la nube para IoT

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Tus datos ya viajan desde la parcela hasta tu laptop. Pero el productor no vive en tu laptop: quiere ver su chacra desde el celular, esté donde esté. Para eso los datos deben subir a la nube. Y si internet se corta justo en la noche de helada, alguien, cerca del cultivo, tiene que seguir decidiendo. Hoy repartirás el trabajo entre la nube y el borde.

### 1.2 Índice

1. Plataformas y servicios en la nube para IoT: integración de dispositivos y gestión de datos.
2. Edge computing y su relación con la nube.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Integrar** tu prototipo con un servicio en la nube, **visualizar** sus datos en un dashboard web **y decidir** qué procesar en el borde y qué en la nube.

### 1.4 Producto de sesión

- `conecta-gateway` versión 0.2: publica en un broker MQTT en la nube y decide la alerta en el borde: enciende el buzzer cuando la temperatura baja de 2 °C, haya o no internet.
- `conecta-web` versión 0.1: dashboard web publicado en GitHub Pages, que muestra las lecturas en vivo desde cualquier celular.
- Descripción de la invención revisada por otro equipo.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lleva funcionando el nodo y el gateway de la S6, el buzzer del kit y la descripción de la invención impresa. Ten a mano tu cuenta de GitHub. | Shi et al. (2016), secciones I y II; HiveMQ (s. f.), página del broker público. |
| Clase presencial | Caso del corte de internet, plataformas en la nube, borde y nube, montaje del dashboard y prueba sin internet. Revisión cruzada de la descripción. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión del dashboard en el celular y de la prueba sin internet; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la noche en que se cortó internet

Dos equipos llevaron sus estaciones al mismo pueblo. Esa noche, a las 23:00, se cortó internet en toda la zona. Los dos gateways siguieron recibiendo las lecturas de sus nodos. La diferencia estaba en **dónde vivía la regla** "si baja de 2 °C, avisa". Observa sus consolas (Figura 1).

**Figura 1. Dos consolas durante el corte**

<div class="cx-figura cx-secuencia" data-duracion="8" data-horas="22:50,23:00,23:10,23:20,23:30,23:40,23:50,00:00,00:10,00:20,00:30,00:40,00:50,01:00,01:10">
<div class="cx-reloj">🕒 22:50</div>
<div class="cx-dos">
<div>
<div class="cx-col-tit">Equipo A<small>la regla está en la nube</small></div>
<div class="cx-consola">
<span class="cx-marca" data-t="0">22:50 → nube: 3,1 °C</span>
<span class="cx-marca cx-err" data-t="0.07">23:00 ✘ sin internet: no se pudo publicar</span>
<span class="cx-marca cx-err" data-t="0.21">23:20 ✘ sin internet: 2,3 °C perdido</span>
<span class="cx-marca cx-av" data-t="0.36">23:40 1,8 °C … la nube no lo recibe: nadie decide</span>
<span class="cx-marca cx-err" data-t="0.71">00:30 ✘ sin internet: −0,6 °C perdido</span>
<span class="cx-marca cx-err" data-t="0.93">01:05 internet vuelve. La alerta llega con 85 min de retraso</span>
</div>
</div>
<div>
<div class="cx-col-tit">Equipo B<small>la regla está en el gateway (borde)</small></div>
<div class="cx-consola">
<span class="cx-marca" data-t="0">22:50 → nube: 3,1 °C</span>
<span class="cx-marca cx-av" data-t="0.07">23:00 ⚠ sin internet: sigo decidiendo aquí</span>
<span class="cx-marca" data-t="0.21">23:20 2,3 °C · sin alerta</span>
<span class="cx-marca cx-bien" data-t="0.36">23:40 1,8 °C &lt; 2 °C → 🔔 buzzer y luz encendidos</span>
<span class="cx-marca cx-bien" data-t="0.45">23:52 el productor protege el cultivo</span>
<span class="cx-marca" data-t="0.93">01:05 internet vuelve → nube: alerta y lecturas</span>
</div>
</div>
</div>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Ver la noche otra vez</button></div>
<div class="cx-nota"><i>Nota.</i> Datos ilustrativos, elaborados para explicar el caso.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S6, ¿qué dispositivo de tu sistema está más cerca del cultivo y además tiene Wi-Fi?

**Comprensión**

1. ¿Qué tenía el equipo B que no tenía el equipo A?
2. ¿Qué cosas sí conviene que hagas en la nube y no en el gateway?

### 1.7 Ubicación en el curso

- Unidad: U2 - Tecnologías y servicios en Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Red de sensores y dispositivos con visualización web y postulación de la invención al Programa Patenta, con su constancia.
- Avance del producto en esta sesión: visualización web en la nube y alerta en el borde; descripción de la invención revisada.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S6</span></div><div class="cx-txt"><b>Enlace inalámbrico y gateway</b>El nodo llega a la parcela; descripción de la invención.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S7</span></div><div class="cx-txt"><b>Nube y dashboard web</b>Los datos se ven desde cualquier lugar; evidencia del prototipo.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S8</span></div><div class="cx-txt"><b>Seguridad y postulación</b>Autenticación y cifrado; postulación al Programa Patenta.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S9</span></div><div class="cx-txt"><b>Actuadores, OTA y monitoreo</b>Control remoto y actualización a distancia.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S10</span></div><div class="cx-txt"><b>Red de sensores con web y constancia</b>Producto de la Unidad 2.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. Del borde a la nube y de la nube al celular**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 260" role="img" aria-label="El nodo envía al gateway, que decide la alerta y publica en un broker en la nube; el broker entrega a un dashboard web y a un suscriptor que guarda en SQLite">
<rect x="0" y="10" width="370" height="240" rx="12" fill="#c5e1a5" opacity=".4"/>
<rect x="380" y="10" width="460" height="240" rx="12" fill="#e1bee7" opacity=".35"/>
<text x="14" y="34" font-size="14" font-weight="700">Borde (parcela y casa)</text>
<text x="394" y="34" font-size="14" font-weight="700">Nube e internet</text>
<path id="cx-s07-a" class="cx-ruta" d="M80,130 H270 H520 H740 V75"/>
<path id="cx-s07-b" class="cx-ruta" d="M520,130 V200 H740"/>
<path id="cx-s07-c" class="cx-ruta" d="M270,130 V215"/>
<text class="cx-etq" x="175" y="120" font-size="13" text-anchor="middle">ESP-NOW</text>
<text class="cx-etq" x="395" y="120" font-size="13" text-anchor="middle">MQTT · internet</text>
<text class="cx-etq" x="640" y="120" font-size="13" text-anchor="middle">WebSocket</text>
<circle class="cx-paquete" r="7"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#cx-s07-a"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="3s" repeatCount="indefinite" begin="-1s"><mpath href="#cx-s07-b"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="2s" repeatCount="indefinite"><mpath href="#cx-s07-c"/></animateMotion></circle>
<g transform="translate(80,130)"><g class="cx-nodo" data-orden="1" data-tit="Nodo (dispositivo)" data-info="Mide y envía por ESP-NOW. No decide nada: así gasta poco."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📟</text><text class="cx-tit" y="19" text-anchor="middle">Nodo</text></g></g>
<g transform="translate(270,130)"><g class="cx-nodo" data-orden="2" data-tit="conecta-gateway v0.2 (borde)" data-info="Recibe cada lectura y aplica la regla de alerta ahí mismo. Si la temperatura baja de 2 °C, enciende el buzzer aunque no haya internet. Luego intenta publicar en la nube."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🧠</text><text class="cx-tit" y="19" text-anchor="middle">Gateway</text></g></g>
<g transform="translate(270,215)"><g class="cx-nodo" data-orden="3" data-tit="Buzzer (borde)" data-info="La alerta local. Suena en la casa del productor sin depender de nada externo."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🔔</text><text class="cx-tit" y="19" text-anchor="middle">Buzzer</text></g></g>
<g transform="translate(520,130)"><g class="cx-nodo" data-orden="4" data-tit="Broker en la nube" data-info="Un broker MQTT accesible desde internet. Hoy usarás el broker público de HiveMQ: cualquiera puede leerlo, por eso en la S8 lo protegerás."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">☁️</text><text class="cx-tit" y="19" text-anchor="middle">Broker</text></g></g>
<g transform="translate(740,75)"><g class="cx-nodo" data-orden="5" data-tit="conecta-web (aplicación)" data-info="Una página web en GitHub Pages que se suscribe al broker por WebSocket y dibuja las lecturas en vivo. Funciona en cualquier celular con internet."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📊</text><text class="cx-tit" y="19" text-anchor="middle">Dashboard</text></g></g>
<g transform="translate(740,200)"><g class="cx-nodo" data-orden="6" data-tit="suscriptor.py y SQLite" data-info="El historial. Se suscribe al broker en la nube y guarda todo, como en la S4."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🗄️</text><text class="cx-tit" y="19" text-anchor="middle">Historial</text></g></g>
</svg>
<div class="cx-leyenda">Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: la franja verde funciona aunque se corte internet; la morada necesita internet. La regla de alerta vive en la verde.

### 2.2 Plataformas y servicios en la nube para IoT: integración de dispositivos y gestión de datos

Una **plataforma IoT en la nube** es un conjunto de servicios que reciben, guardan, procesan y muestran los datos de miles de dispositivos, sin que tengas que administrar servidores. Todas ofrecen las mismas piezas (Tabla 2), con nombres distintos.

**Tabla 2. Las piezas de una plataforma IoT**

| Servicio | Qué hace | En `CONECTA` |
|---|---|---|
| Ingesta | Recibe los mensajes de los dispositivos (MQTT o HTTP). | Broker en la nube. |
| Gestión de dispositivos | Registra cada equipo, su identidad y su estado. | Topic `estado` y LWT (S4). |
| Almacenamiento | Guarda el historial, casi siempre como serie de tiempo. | `SQLite` con `suscriptor.py`. |
| Reglas y analítica | Reacciona a los datos y los analiza. | Regla de alerta (hoy, en el borde); modelo de IA (S11). |
| Visualización | Muestra los datos a las personas. | `conecta-web`. |
| Seguridad | Autentica dispositivos y cifra el tráfico. | S8. |

*Nota.* Elaboración propia a partir de Al-Fuqaha et al. (2015).

Gira las tarjetas de la Figura 4 para conocer las plataformas más usadas.

**Figura 4. Plataformas IoT en la nube**

<div class="cx-figura">
<div class="cx-tarjetas">
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🟧</div><b>AWS IoT Core</b><small>Amazon · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Fuerte en:</b> escala industrial y muchos servicios conectados.</span><span><b>Ojo:</b> curva de aprendizaje alta y costo por mensaje.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🟦</div><b>Azure IoT Hub</b><small>Microsoft · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Fuerte en:</b> empresas que ya usan Microsoft.</span><span><b>Ojo:</b> costo por mensaje; configuración extensa.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">📈</div><b>ThingSpeak</b><small>MathWorks · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Fuerte en:</b> gráficos inmediatos y análisis con MATLAB.</span><span><b>Ojo:</b> la versión gratuita limita la frecuencia de envío.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🐝</div><b>HiveMQ Cloud</b><small>broker MQTT gestionado · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Fuerte en:</b> MQTT puro con cifrado, plan gratuito.</span><span><b>Ojo:</b> solo es el broker; el resto lo construyes tú.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">🔴</div><b>Node-RED</b><small>código abierto · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Fuerte en:</b> flujos visuales y dashboard sin programar mucho.</span><span><b>Ojo:</b> tú administras el servidor donde corre.</span></div></div></div>
<div class="cx-tarjeta"><div class="cx-giro"><div class="cx-cara cx-frente"><div class="cx-emoji">⚰️</div><b>Google Cloud IoT Core</b><small>cerrado · gira la tarjeta</small></div><div class="cx-cara cx-dorso"><span><b>Qué pasó:</b> Google lo cerró en agosto de 2023.</span><span><b>Lección:</b> si tu invención depende de un solo proveedor, puede quedarse sin nube. Prefiere protocolos estándar como MQTT.</span></div></div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Elaboración propia a partir de la documentación de cada proveedor.</div>
</div>

### 2.3 Edge computing y su relación con la nube

El **edge computing** (computación en el borde) procesa los datos cerca de donde se generan, en el gateway o en el propio nodo, en lugar de enviarlos todos a la nube. No compite con la nube: se reparten el trabajo (Figura 5). El borde responde rápido y sin internet; la nube guarda mucho, calcula mucho y se ve desde cualquier lugar.

**Figura 5. Quién hace qué en `CONECTA`**

<div class="cx-figura cx-escalonado">
<div class="cx-pilas">
<div class="cx-pila">
<h4>Dispositivo (nodo)</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:0"><b>Medir</b>Cada 5 minutos.</div>
<div class="cx-capa cx-k1 cx-a" style="--i:1"><b>Enviar</b>Por ESP-NOW, y volver a dormir.</div>
</div>
<div class="cx-pila">
<h4>Borde (gateway)</h4>
<div class="cx-capa cx-k3 cx-a" style="--i:2"><b>Decidir la alerta</b>En milisegundos, sin internet.</div>
<div class="cx-capa cx-k3 cx-a" style="--i:3"><b>Actuar</b>Buzzer y luz.</div>
<div class="cx-capa cx-k3 cx-a" style="--i:4"><b>Filtrar</b>Descartar lecturas imposibles.</div>
</div>
<div class="cx-pila">
<h4>Nube</h4>
<div class="cx-capa cx-k4 cx-a" style="--i:5"><b>Mostrar</b>Dashboard en cualquier celular.</div>
<div class="cx-capa cx-k4 cx-a" style="--i:6"><b>Guardar</b>Historial de toda la campaña.</div>
<div class="cx-capa cx-k4 cx-a" style="--i:7"><b>Aprender</b>Modelo de IA con meses de datos (S11).</div>
</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Adaptado de Shi et al. (2016).</div>
</div>

!!! tip "Idea clave"
    Lo que **no puede esperar** a internet va en el borde. Lo que necesita **muchos datos o muchas personas** va en la nube.

**Pon a prueba la idea.** ¿Dónde lo procesarías?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Borde|Nube" data-resp="Borde"><div class="cx-enun">1. Encender la sirena cuando la temperatura baja de 2 °C.</div><div class="cx-fb">No puede esperar a internet: es el caso de la Figura 1.</div></div>
<div class="cx-preg" data-ops="Borde|Nube" data-resp="Nube"><div class="cx-enun">2. Entrenar un modelo de predicción con un año de datos de diez estaciones.</div><div class="cx-fb">Muchos datos y mucho cálculo: nube.</div></div>
<div class="cx-preg" data-ops="Borde|Nube" data-resp="Nube"><div class="cx-enun">3. Mostrar la temperatura al productor que está de viaje en Lima.</div><div class="cx-fb">Debe verse desde cualquier lugar.</div></div>
<div class="cx-preg" data-ops="Borde|Nube" data-resp="Borde"><div class="cx-enun">4. Descartar una lectura de 99 °C antes de enviarla.</div><div class="cx-fb">Filtrar en el borde ahorra envíos y evita falsas alarmas.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Integrar el prototipo con un broker en la nube, publicar un dashboard web y llevar la alerta al borde (Producto de la sesión en 1.4).

**Propósito de la actividad:** que el productor vea su parcela desde cualquier celular y que la alerta funcione aunque se corte internet.

**Orientaciones metodológicas:** en equipo. Un integrante actualiza el gateway, otro arma el dashboard y el tercero adapta `suscriptor.py`. En el paso 3.6 se intercambian las descripciones entre equipos.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Probar el broker en la nube.
- **3.3** Actualizar `conecta-gateway` v0.2 (nube y borde).
- **3.4** Publicar el dashboard `conecta-web`.
- **3.5** Probar el sistema sin internet.
- **3.6** Revisión cruzada de la descripción de la invención.

### 3.1 Verificar el punto de partida

- El nodo y el gateway de la S6 funcionan.
- El buzzer está conectado al GPIO 25 del gateway (o un LED con su resistencia, si no tienes buzzer).
- Tu equipo tiene un número asignado por el docente (por ejemplo, `equipo07`).

**Producto del paso:** los tres requisitos cumplidos.

### 3.2 Probar el broker en la nube

Usarás el broker público de HiveMQ, `broker.hivemq.com`. Como lo comparte todo el mundo, cada equipo usa su propio prefijo: `upeu271/equipo07`. En dos terminales:

```powershell
& "C:\Program Files\mosquitto\mosquitto_sub.exe" -h broker.hivemq.com -t "upeu271/equipo07/#" -v
& "C:\Program Files\mosquitto\mosquitto_pub.exe" -h broker.hivemq.com -t "upeu271/equipo07/prueba" -m "hola desde la nube"
```

**Producto del paso:** el mensaje llega a través de internet.

!!! warning "Broker público: cualquiera puede leer y escribir"
    No publiques datos personales ni nada que revele lo novedoso de tu invención. En la S8 cambiarás a un broker con usuario, contraseña y cifrado.

### 3.3 Actualizar `conecta-gateway` v0.2 (nube y borde)

Respecto de la S6 cambian el broker, el prefijo de los topics y se agrega la regla de alerta en el borde:

```cpp title="S07_gateway_v02.ino"
#include <WiFi.h>
#include <esp_now.h>
#include <PubSubClient.h>

const char* WIFI_SSID  = "TU_RED";
const char* WIFI_CLAVE = "TU_CLAVE";
const char* BROKER     = "broker.hivemq.com";     // broker en la nube (solo para el laboratorio)
const char* PREFIJO    = "upeu271/equipo07";      // tu número de equipo
const float UMBRAL     = 2.0;                     // °C
const int   BUZZER     = 25;

typedef struct { char nodo[16]; float t; float h; uint32_t n; } Lectura;

WiFiClient red;
PubSubClient mqtt(red);
volatile bool hayDato = false;
Lectura ultima;
int rssi = 0;
bool alerta = false;

void alRecibir(const esp_now_recv_info_t* info, const uint8_t* datos, int largo) {
  if (largo != sizeof(Lectura)) return;
  memcpy(&ultima, datos, sizeof(Lectura));
  rssi = info->rx_ctrl->rssi;
  hayDato = true;
}

void publicar(const char* sufijo, const char* texto, bool retener) {
  if (!mqtt.connected()) return;                   // sin internet: no se publica, pero se sigue decidiendo
  char topic[64];
  snprintf(topic, sizeof(topic), "%s/%s/%s", PREFIJO, ultima.nodo, sufijo);
  mqtt.publish(topic, texto, retener);
}

void decidirEnElBorde(float t) {                   // no depende de internet
  if (!alerta && t < UMBRAL) {
    alerta = true;  digitalWrite(BUZZER, HIGH); publicar("alerta", "ON", true);
  } else if (alerta && t > UMBRAL + 1) {           // se apaga 1 °C más arriba, para no parpadear
    alerta = false; digitalWrite(BUZZER, LOW);  publicar("alerta", "OFF", true);
  }
}

void reconectar() {                                // un intento cada 5 s, sin bloquear el borde
  static unsigned long ultimoIntento = 0;
  if (millis() - ultimoIntento < 5000) return;
  ultimoIntento = millis();
  String id = "conecta-gw-" + WiFi.macAddress();   // identificador único: el broker es compartido
  Serial.println(mqtt.connect(id.c_str()) ? "Nube conectada" : "Sin nube: sigo decidiendo en el borde");
}

void setup() {
  Serial.begin(115200);
  pinMode(BUZZER, OUTPUT);
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_CLAVE);
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.printf("\nCanal: %d\n", WiFi.channel());
  esp_now_init();
  esp_now_register_recv_cb(alRecibir);
  mqtt.setServer(BROKER, 1883);
}

void loop() {
  if (!mqtt.connected()) reconectar();
  mqtt.loop();
  if (hayDato) {
    hayDato = false;
    decidirEnElBorde(ultima.t);                    // primero decide, luego informa
    char json[128];
    snprintf(json, sizeof(json), "{\"t\":%.1f,\"h\":%.1f,\"n\":%lu,\"rssi\":%d}",
             ultima.t, ultima.h, (unsigned long)ultima.n, rssi);
    publicar("lecturas", json, false);
    Serial.printf("%.1f °C | alerta: %s | nube: %s\n", ultima.t, alerta ? "ON" : "OFF",
                  mqtt.connected() ? "sí" : "no");
  }
}
```

En `suscriptor.py` cambia tres líneas para que guarde desde la nube:

```python
cliente.subscribe([("upeu271/equipo07/+/lecturas", 0)])   # en al_conectar
nodo = msg.topic.split("/")[2]                             # en al_recibir: upeu271/equipo07/<nodo>/...
cliente.connect("broker.hivemq.com", 1883)                 # al final
```

**Producto del paso:** `mosquitto_sub` del paso 3.2 muestra las lecturas del nodo con el prefijo del equipo.

**Error frecuente:** el gateway muestra `Nube conectada` y, segundos después, se desconecta una y otra vez. Otro dispositivo usa el mismo identificador de cliente y el broker expulsa al anterior. Por eso el identificador incluye la MAC.

### 3.4 Publicar el dashboard `conecta-web`

Crea un repositorio `conecta-web` con este archivo y activa **Settings → Pages → Deploy from a branch → main**:

```html title="index.html"
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CONECTA · parcela en vivo</title>
  <script src="https://unpkg.com/mqtt/dist/mqtt.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    body { font-family: system-ui, sans-serif; margin: 1rem auto; max-width: 720px; padding: 0 1rem; }
    #alerta { padding: .8rem; border-radius: 10px; font-weight: 700; background: #e8f5e9; }
    #alerta.on { background: #ffcdd2; }
  </style>
</head>
<body>
  <h1>CONECTA · parcela en vivo</h1>
  <p id="estado">Conectando…</p>
  <div id="alerta">Sin alerta</div>
  <p>Temperatura: <b id="t">–</b> °C · Humedad: <b id="h">–</b> %</p>
  <canvas id="grafico"></canvas>
  <script>
    const PREFIJO = "upeu271/equipo07";                        // el mismo del gateway
    const cliente = mqtt.connect("wss://broker.hivemq.com:8884/mqtt");
    const grafico = new Chart(document.getElementById("grafico"), {
      type: "line",
      data: { labels: [], datasets: [{ label: "Temperatura (°C)", data: [], borderColor: "#c62828", tension: 0.3 }] }
    });

    cliente.on("connect", () => {
      document.getElementById("estado").textContent = "Conectado a la nube";
      cliente.subscribe(PREFIJO + "/+/lecturas");
      cliente.subscribe(PREFIJO + "/+/alerta");
    });

    cliente.on("message", (topic, payload) => {
      const texto = payload.toString();
      if (topic.endsWith("/alerta")) {
        const caja = document.getElementById("alerta");
        caja.textContent = texto === "ON" ? "🔔 Alerta de helada" : "Sin alerta";
        caja.classList.toggle("on", texto === "ON");
        return;
      }
      const d = JSON.parse(texto);
      document.getElementById("t").textContent = d.t.toFixed(1);
      document.getElementById("h").textContent = d.h.toFixed(1);
      grafico.data.labels.push(new Date().toLocaleTimeString());
      grafico.data.datasets[0].data.push(d.t);
      if (grafico.data.labels.length > 60) {                  // muestra los últimos 60 puntos
        grafico.data.labels.shift();
        grafico.data.datasets[0].data.shift();
      }
      grafico.update();
    });
  </script>
</body>
</html>
```

Abre la dirección de GitHub Pages en tu celular **con datos móviles**, no con el Wi-Fi del aula: si ves las lecturas, están pasando por internet.

**Producto del paso:** dashboard en vivo en el celular, con la dirección pública de GitHub Pages.

**Error frecuente:** el dashboard se queda en `Conectando…`. La página usa `https`, así que el broker debe abrirse con `wss://` y el puerto `8884`; con `ws://` el navegador bloquea la conexión. Revisa la consola del navegador (`F12`).

### 3.5 Probar el sistema sin internet

1. Si el gateway usa el punto de acceso de un celular, apaga los **datos móviles** de ese celular, dejando el punto de acceso encendido: hay Wi-Fi, pero no internet.
2. Cambia `UMBRAL` a 1 °C menos que la temperatura del aula, vuelve a cargar el gateway y enfría el sensor con una bolsa de hielo.
3. Comprueba que el buzzer suena, que el Monitor serie dice `nube: no` y que el dashboard no se entera. Devuelve los datos móviles y mira cómo el dashboard recibe la alerta.

**Producto del paso:** video corto (30 s) del buzzer sonando sin internet.

### 3.6 Revisión cruzada de la descripción de la invención

Intercambia la descripción de la S6 con otro equipo. Ambos equipos firmaron el compromiso de confidencialidad en la S1: lo que leas no sale del aula. Revisa con la Tabla 3 y devuelve tus observaciones por escrito.

**Tabla 3. Lista de revisión de la descripción**

| Pregunta | Sí / No | Observación |
|---|---|---|
| ¿El problema técnico es medible? | | |
| ¿Se entiende qué hace la invención sin ver el código? | | |
| ¿La ventaja se compara con antecedentes concretos? | | |
| ¿La evidencia de experimentación existe en el repositorio? | | |
| ¿Hay marcas comerciales o datos que deban quitarse? | | |

*Nota.* Elaboración propia.

**Producto del paso:** observaciones firmadas por el equipo revisor.

**Evidencia de aprendizaje:** captura del dashboard en el celular con datos móviles, video del buzzer sin internet y observaciones de la revisión cruzada (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Dashboard de tu invención:** adapta `conecta-web` a las variables de tu invención (un gráfico por variable y el estado de la alerta) y mejora la descripción con las observaciones de la revisión cruzada.
2. **Comparación de plataformas:** con lecturas especializadas, compara tres plataformas de la Figura 4 para tu invención (costo, límites del plan gratuito, protocolos, seguridad y riesgo de depender de un proveedor). Cierra con la elección justificada.
3. **Evidencia del prototipo** que pide la convocatoria del Programa Patenta: fotografías del prototipo en funcionamiento, un video de hasta 2 minutos y el esquema de conexiones. Revisa los requisitos exactos en las bases vigentes.

### 4.2 Propósito

Contar con la visualización web que exige el producto de la Unidad 2 y con la evidencia del prototipo lista para la postulación de la S8.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S07_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué decisión de tu invención pusiste en el borde y cuál en la nube? ¿Qué pasaría
con tu usuario si internet se cortara durante un día completo?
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
- El dashboard muestra las variables de la invención y está publicado con una dirección pública.
- La alerta de la invención funciona sin internet (video).
- La comparación cubre tres plataformas con los cinco aspectos y termina en una elección justificada.
- La evidencia del prototipo incluye fotografías, video y esquema.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué el dashboard usa `wss://` y el gateway no?
2. En tu código, ¿qué línea hace que la alerta funcione sin internet?
3. ¿Qué riesgo corre tu invención si depende de una sola plataforma en la nube?

### 4.6 Rúbrica de evaluación

**Tabla 4. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Dominio técnico | 25 | Dashboard público con las variables de la invención; alerta en el borde funcionando sin internet. | Funciona con ajustes menores. | Dashboard o alerta incompletos. | Sin integración con la nube. | |
| 2. Documentación y soporte | 25 | Comparación de plataformas completa, descripción mejorada y evidencia del prototipo lista. | Documentos con omisiones menores. | Falta uno de los documentos. | Sin documentación. | |
| 3. Resolución de problemas | 25 | Diagnostica un error real (wss, identificador, prefijo) con evidencia y lo resuelve. | Diagnostica y resuelve con ayuda. | Describe el error sin resolverlo. | No reporta errores. | |
| 4. Comprensión de nube y borde* | 25 | Justifica qué procesa en el borde y qué en la nube con argumentos de latencia y disponibilidad. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** la nube muestra, guarda y aprende; el borde decide lo urgente aunque no haya internet. Una buena invención IoT usa los dos.

**Dinámica participativa:** "Se cayó internet": el docente desconecta el internet del aula durante un minuto y cada equipo muestra qué sigue funcionando en su prototipo.

**Metacognición:** ¿Qué parte de tu invención dependía de internet sin que te dieras cuenta?

**Proyección:** en la S8 verás lo fácil que es engañar a un broker público y protegerás tu sistema con usuario, contraseña y cifrado. Ese día se postula al Programa Patenta.

## Bibliografía

- Al-Fuqaha, A., Guizani, M., Mohammadi, M., Aledhari, M. y Ayyash, M. (2015). Internet of Things: A survey on enabling technologies, protocols, and applications. *IEEE Communications Surveys & Tutorials, 17*(4), 2347-2376. <https://doi.org/10.1109/COMST.2015.2444095>
- HiveMQ. (s. f.). *Public MQTT broker*. <https://www.hivemq.com/mqtt/public-mqtt-broker/>
- Shi, W., Cao, J., Zhang, Q., Li, Y. y Xu, L. (2016). Edge computing: Vision and challenges. *IEEE Internet of Things Journal, 3*(5), 637-646. <https://doi.org/10.1109/JIOT.2016.2579198>
