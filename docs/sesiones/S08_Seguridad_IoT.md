# S8 - Seguridad en IoT

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Una alerta de helada solo sirve si el productor le cree. Si cualquiera puede escribir en tu sistema, cualquiera puede hacerlo mentir, y un sistema que miente una vez deja de ser escuchado. Hoy atacarás tu propio prototipo, lo protegerás con autenticación y cifrado, y postularás tu invención al Programa Patenta.

### 1.2 Índice

1. Amenazas y vulnerabilidades en IoT.
2. Autenticación, cifrado y gestión de riesgos.
3. Marcos de buenas prácticas: OWASP IoT Top 10.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Identificar** las vulnerabilidades de tu sistema IoT **y aplicar** autenticación, cifrado y gestión de secretos según las buenas prácticas de OWASP.

### 1.4 Producto de sesión

- `conecta-gateway` versión 0.3: se conecta a un broker privado con usuario, contraseña y cifrado TLS (puerto `8883`); las claves están en `secretos.h`, fuera del repositorio.
- `conecta-web` versión 0.2: pide la clave al abrirse y usa un usuario que solo puede leer.
- Matriz de riesgos de la invención.
- Postulación al Programa Patenta, según la convocatoria vigente.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Crea una cuenta gratuita en HiveMQ Cloud y un clúster *Serverless*. Lleva el gateway y el dashboard de la S7, la descripción revisada y la evidencia del prototipo. | OWASP (2018); Antonakakis et al. (2017), secciones 1 y 2. |
| Clase presencial | Caso de la falsa alarma, ataque controlado al propio prototipo, protección con autenticación y TLS, y postulación al Programa Patenta. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión del ataque fallido después de proteger el sistema y de la constancia o el borrador de postulación; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el sistema que gritó "helada"

Un equipo dejó su estación con el broker público de la S7: sin usuario y sin contraseña. Una madrugada, alguien encontró su topic y publicó una lectura falsa. Lee el chat del productor con el equipo (Figura 1).

**Figura 1. El chat de esas dos semanas**

<div class="cx-figura cx-secuencia" data-duracion="9" data-horas="Noche 1 · 02:10,Noche 1 · 02:40,Día 1 · 08:00,Noche 8 · 23:50,Día 9 · 06:30">
<div class="cx-reloj">🕒 Noche 1 · 02:10</div>
<div class="cx-chat">
<div class="cx-msg cx-sis cx-marca" data-t="0">🔔 Alerta de helada: −5,0 °C</div>
<div class="cx-msg cx-marca" data-t="0.08"><b>Productor · 02:12</b>Me levanté y prendí el riego… pero afuera no hace frío 🤔</div>
<div class="cx-msg cx-sis cx-marca" data-t="0.25">🔔 Alerta de helada: −5,0 °C</div>
<div class="cx-msg cx-marca" data-t="0.31"><b>Productor · 02:41</b>¿Otra vez? Ya no voy a hacer caso a esta cosa.</div>
<div class="cx-msg cx-der cx-marca" data-t="0.5"><b>Equipo · 08:00</b>Revisamos: alguien publicó en nuestro topic. El broker no pedía contraseña 😞</div>
<div class="cx-msg cx-sis cx-marca" data-t="0.75">🔔 Alerta de helada: 1,4 °C (esta vez, real)</div>
<div class="cx-msg cx-marca" data-t="0.8"><b>Productor · 23:51</b>Seguro es otra broma…</div>
<div class="cx-msg cx-der cx-marca" data-t="0.95"><b>Equipo · 06:30</b>La helada fue real. Se perdió parte de la papa.</div>
</div>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Ver el chat otra vez</button></div>
<div class="cx-nota"><i>Nota.</i> Caso ilustrativo, elaborado para explicar el tema.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S7, ¿quién más, aparte de tu equipo, podía publicar en tu topic?

**Comprensión**

1. El atacante no tocó el nodo ni el gateway. ¿Qué parte del sistema atacó?
2. ¿Qué daño fue mayor: la falsa alarma o la pérdida de confianza?

### 1.7 Ubicación en el curso

- Unidad: U2 - Tecnologías y servicios en Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Red de sensores y dispositivos con visualización web y postulación de la invención al Programa Patenta, con su constancia.
- Avance del producto en esta sesión: sistema protegido con autenticación y cifrado; postulación al Programa Patenta.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S6</span></div><div class="cx-txt"><b>Enlace inalámbrico y gateway</b>El nodo llega a la parcela; descripción de la invención.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S7</span></div><div class="cx-txt"><b>Nube y dashboard web</b>Los datos se ven desde cualquier lugar; evidencia del prototipo.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S8</span></div><div class="cx-txt"><b>Seguridad y postulación</b>Autenticación y cifrado; postulación al Programa Patenta.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S9</span></div><div class="cx-txt"><b>Actuadores, OTA y monitoreo</b>Control remoto y actualización a distancia.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S10</span></div><div class="cx-txt"><b>Red de sensores con web y constancia</b>Producto de la Unidad 2.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. Dónde se pone cada candado**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 230" role="img" aria-label="El gateway se conecta con TLS y contraseña a un broker privado en HiveMQ Cloud; el dashboard y el suscriptor también se autentican">
<path id="cx-s08-a" class="cx-ruta" d="M80,115 H290 H530 H750 V55"/>
<path id="cx-s08-b" class="cx-ruta" d="M530,115 V180 H750"/>
<text class="cx-etq" x="185" y="103" font-size="13" text-anchor="middle">ESP-NOW</text>
<text class="cx-etq" x="410" y="103" font-size="13" text-anchor="middle">🔒 TLS · 8883</text>
<text class="cx-etq" x="640" y="103" font-size="13" text-anchor="middle">🔒 WSS · 8884</text>
<circle class="cx-paquete" r="7"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#cx-s08-a"/></animateMotion></circle>
<circle class="cx-paquete" r="6"><animateMotion dur="3s" repeatCount="indefinite" begin="-1s"><mpath href="#cx-s08-b"/></animateMotion></circle>
<g transform="translate(80,115)"><g class="cx-nodo" data-orden="1" data-tit="Nodo" data-info="Sin cambios hoy. Reto: ESP-NOW también permite cifrar con una clave compartida entre nodo y gateway."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📟</text><text class="cx-tit" y="19" text-anchor="middle">Nodo</text></g></g>
<g transform="translate(290,115)"><g class="cx-nodo" data-orden="2" data-tit="conecta-gateway v0.3" data-info="Verifica que el broker sea quien dice ser (certificado raíz), cifra todo con TLS y se identifica con su usuario y contraseña, guardados en secretos.h y no en el repositorio."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🔐</text><text class="cx-tit" y="19" text-anchor="middle">Gateway</text></g></g>
<g transform="translate(530,115)"><g class="cx-nodo" data-orden="3" data-tit="Broker privado (HiveMQ Cloud)" data-info="Solo acepta conexiones cifradas y con credenciales. Cada cliente tiene su propio usuario: si una clave se filtra, se cambia solo esa."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🏰</text><text class="cx-tit" y="19" text-anchor="middle">Broker</text></g></g>
<g transform="translate(750,55)"><g class="cx-nodo" data-orden="4" data-tit="conecta-web v0.2" data-info="Pide usuario y clave al abrirse, en lugar de tenerlos escritos en la página. Usa un usuario que solo puede leer."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📊</text><text class="cx-tit" y="19" text-anchor="middle">Dashboard</text></g></g>
<g transform="translate(750,180)"><g class="cx-nodo" data-orden="5" data-tit="suscriptor.py" data-info="Se conecta con TLS y lee su clave de una variable de entorno, no del código."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🗄️</text><text class="cx-tit" y="19" text-anchor="middle">Historial</text></g></g>
</svg>
<div class="cx-leyenda">Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: cada flecha que sale de la casa va cifrada (🔒) y cada cliente del broker se identifica. Nadie sin credenciales puede publicar, y lo que viaja no se puede leer en el camino.

### 2.2 Amenazas y vulnerabilidades en IoT

Una **vulnerabilidad** es una debilidad del sistema (un broker sin contraseña); una **amenaza** es quien o lo que puede aprovecharla (alguien que publica datos falsos). En IoT abundan porque los dispositivos son muchos, baratos, quedan años sin actualizar y suelen salir de fábrica con contraseñas conocidas. El caso más famoso es la red de bots **Mirai** (Figura 4).

**Figura 4. Cómo Mirai convirtió cámaras en un arma (2016)**

<div class="cx-figura cx-escalonado">
<div class="cx-cadena">
<div class="cx-eslabon cx-a" style="--i:0"><span class="cx-emoji">🔍</span><b>Escanear</b>Busca en internet equipos con Telnet abierto.</div>
<div class="cx-flecha cx-a" style="--i:1">→</div>
<div class="cx-eslabon cx-a" style="--i:1"><span class="cx-emoji">🔑</span><b>Adivinar</b>Prueba unas 60 contraseñas de fábrica: <code>admin/admin</code>…</div>
<div class="cx-flecha cx-a" style="--i:2">→</div>
<div class="cx-eslabon cx-a" style="--i:2"><span class="cx-emoji">🦠</span><b>Infectar</b>Instala su programa en cámaras y grabadoras.</div>
<div class="cx-flecha cx-a" style="--i:3">→</div>
<div class="cx-eslabon cx-a" style="--i:3"><span class="cx-emoji">🤖</span><b>Reclutar</b>Cientos de miles de equipos obedecen a un atacante.</div>
<div class="cx-flecha cx-a" style="--i:4">→</div>
<div class="cx-eslabon cx-a" style="--i:4"><span class="cx-emoji">💥</span><b>Atacar</b>Saturan a Dyn y caen Twitter, Netflix y otros sitios.</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Adaptado de Antonakakis et al. (2017).</div>
</div>

**Tabla 2. Vulnerabilidades por capa en `CONECTA`**

| Capa | Vulnerabilidad | Qué podría pasar |
|---|---|---|
| Percepción | El nodo está solo en la parcela. | Lo roban, lo mueven o lo tapan. |
| Red | Datos sin cifrar por Wi-Fi o internet. | Alguien los lee o los altera en el camino. |
| Procesamiento | Broker sin usuario ni contraseña. | Alguien publica lecturas o alertas falsas (Figura 1). |
| Aplicación | Clave escrita en el código o en la página web. | Quien la encuentra entra como si fuera tú. |

*Nota.* Elaboración propia.

### 2.3 Autenticación, cifrado y gestión de riesgos

- **Autenticación:** comprobar quién es cada parte. El broker exige usuario y contraseña al gateway; el gateway comprueba con un **certificado raíz** que el broker es el verdadero.
- **Cifrado:** volver ilegible lo que viaja. **TLS** (*Transport Layer Security*), el mismo de los sitios `https`, cifra MQTT en el puerto `8883`.
- **Gestión de secretos:** las claves nunca van en el código que subes a GitHub; van en un archivo aparte, excluido con `.gitignore`.
- **Gestión de riesgos:** no se puede proteger todo por igual. **Riesgo = probabilidad × impacto**; empieza por los más altos (Tabla 3).

**Tabla 3. Matriz de riesgos de `CONECTA`**

| Riesgo | Probabilidad (1-3) | Impacto (1-3) | Nivel | Medida |
|---|:---:|:---:|:---:|---|
| Alerta falsa publicada en el broker | 3 | 3 | **9** | Usuario, contraseña y TLS (hoy). |
| Clave de Wi-Fi subida a GitHub | 3 | 2 | **6** | `secretos.h` y `.gitignore` (hoy). |
| Robo del nodo en la parcela | 2 | 2 | **4** | Caja cerrada y aviso de `offline` (S4). |
| Firmware con un error, sin forma de corregirlo a distancia | 2 | 2 | **4** | Actualización OTA (S9). |

*Nota.* Elaboración propia. Nivel: 1 a 3 bajo, 4 a 6 medio, 7 a 9 alto.

### 2.4 Marcos de buenas prácticas: OWASP IoT Top 10

**OWASP** (*Open Worldwide Application Security Project*) es una fundación abierta que publica listas de los riesgos más frecuentes. Su **IoT Top 10** (2018) resume los diez errores que más se repiten en dispositivos IoT (Tabla 4).

**Tabla 4. OWASP IoT Top 10 (2018)**

| N.° | Riesgo | ¿Lo tenía `CONECTA` antes de hoy? |
|---|---|---|
| I1 | Contraseñas débiles, adivinables o escritas en el código | Sí: claves en el código. |
| I2 | Servicios de red inseguros | Sí: broker abierto. |
| I3 | Interfaces del ecosistema inseguras (web, nube, móvil) | Sí: dashboard sin clave. |
| I4 | Falta de un mecanismo seguro de actualización | Sí (S9). |
| I5 | Componentes inseguros u obsoletos | Revisar librerías. |
| I6 | Protección insuficiente de la privacidad | Bajo: no hay datos personales. |
| I7 | Transferencia y almacenamiento inseguros de datos | Sí: MQTT sin cifrar. |
| I8 | Falta de gestión de dispositivos | Parcial: estado y LWT. |
| I9 | Configuración insegura por defecto | Sí: `allow_anonymous true`. |
| I10 | Falta de protección física | Sí: nodo en campo abierto. |

*Nota.* Riesgos traducidos de OWASP (2018); columna de la derecha, elaboración propia.

**Pon a prueba la idea.** ¿Qué riesgo de OWASP es?

<div class="cx-quiz">
<div class="cx-preg" data-ops="I1|I4|I7|I9" data-resp="I1"><div class="cx-enun">1. <code>const char* WIFI_CLAVE = "chacra2027";</code> en un repositorio público.</div><div class="cx-fb">Contraseña escrita en el código: cualquiera que vea el repositorio la tiene.</div></div>
<div class="cx-preg" data-ops="I1|I4|I7|I9" data-resp="I7"><div class="cx-enun">2. El gateway publica por el puerto 1883 a un broker en internet.</div><div class="cx-fb">1883 es MQTT sin cifrar: el dato viaja legible.</div></div>
<div class="cx-preg" data-ops="I1|I4|I7|I9" data-resp="I9"><div class="cx-enun">3. Mosquitto con <code>allow_anonymous true</code> instalado en la casa del productor.</div><div class="cx-fb">Una configuración pensada para el laboratorio quedó en producción.</div></div>
<div class="cx-preg" data-ops="I1|I4|I7|I9" data-resp="I4"><div class="cx-enun">4. Para corregir un error del nodo hay que ir a la parcela con la laptop y un cable.</div><div class="cx-fb">Sin actualización remota segura, los errores se quedan años. Lo resolverás en la S9.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Atacar el propio prototipo, protegerlo con autenticación, cifrado y gestión de secretos, y postular la invención (Producto de la sesión en 1.4).

**Propósito de la actividad:** comprobar con tus propios ojos que el ataque funciona antes y falla después.

**Orientaciones metodológicas:** en equipo. Cada equipo ataca **solo su propio sistema**: publicar en el topic de otro equipo, aunque sea de broma, es exactamente la conducta del caso. Durante el paso 3.6 el docente atiende las postulaciones.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Atacar tu propio sistema.
- **3.3** Sacar los secretos del código.
- **3.4** Proteger el gateway con TLS y credenciales.
- **3.5** Proteger el dashboard y el historial, y repetir el ataque.
- **3.6** Postular al Programa Patenta.

### 3.1 Verificar el punto de partida

- El gateway y el dashboard de la S7 funcionan.
- En HiveMQ Cloud tienes un clúster con su dirección (algo como `abc123.s1.eu.hivemq.cloud`) y, en **Access Management**, tres credenciales: `gateway`, `web` e `historial`. Si tu plan lo permite, da a `web` permiso **solo de suscripción**.
- Descargaste el certificado raíz **ISRG Root X1** (`isrgrootx1.pem`) desde <https://letsencrypt.org/certificates/>. Es público: identifica a la autoridad que firmó el certificado del broker.

**Producto del paso:** clúster creado y tres credenciales.

### 3.2 Atacar tu propio sistema

Con el dashboard de la S7 abierto, crea el archivo `falsa.json` con el texto `{"t": -5.0, "h": 90}` y publica la lectura falsa y una alerta en **tu** topic:

```powershell
& "C:\Program Files\mosquitto\mosquitto_pub.exe" -h broker.hivemq.com -t "upeu271/equipo07/conecta-01/lecturas" -f falsa.json
& "C:\Program Files\mosquitto\mosquitto_pub.exe" -h broker.hivemq.com -t "upeu271/equipo07/conecta-01/alerta" -m "ON" -r
```

El dashboard muestra −5 °C y la alerta, sin que el nodo haya medido nada. Con `-r` la alerta queda retenida: la verá cualquiera que abra el dashboard después.

**Producto del paso:** captura del dashboard engañado.

### 3.3 Sacar los secretos del código

En la carpeta del gateway crea dos archivos y agrega `secretos.h` al `.gitignore`:

```cpp title="secretos.h (no se sube a GitHub)"
#pragma once
#define WIFI_SSID     "TU_RED"
#define WIFI_CLAVE    "TU_CLAVE"
#define MQTT_HOST     "abc123.s1.eu.hivemq.cloud"
#define MQTT_USUARIO  "gateway"
#define MQTT_CLAVE    "clave-larga-del-gateway"
#define PREFIJO       "upeu271/equipo07"

// Pega aquí el contenido de isrgrootx1.pem, línea por línea
static const char CA_RAIZ[] = R"(-----BEGIN CERTIFICATE-----
...
-----END CERTIFICATE-----
)";
```

```text title=".gitignore"
secretos.h
```

Sube también una copia sin claves, `secretos.ejemplo.h`, para que otra persona sepa qué completar.

**Producto del paso:** `git status` no muestra `secretos.h`.

!!! warning "Si la clave ya estuvo en GitHub"
    Borrarla en un nuevo commit no basta: sigue en el historial. Cámbiala: la clave del Wi-Fi en el router y la del broker en HiveMQ Cloud.

### 3.4 Proteger el gateway con TLS y credenciales

Respecto de la S7 cambian la conexión y la forma de leer las claves. Estas son las líneas nuevas o distintas:

```cpp title="S08_gateway_v03.ino (cambios respecto de la v0.2)"
#include <WiFiClientSecure.h>
#include "secretos.h"                            // claves y certificado, fuera del repositorio

WiFiClientSecure red;                            // antes: WiFiClient
PubSubClient mqtt(red);

// en setup(), después de conectar el Wi-Fi:
  configTime(0, 0, "pool.ntp.org");              // hora real: TLS revisa la vigencia del certificado
  while (time(nullptr) < 1700000000) delay(200);
  red.setCACert(CA_RAIZ);                        // solo acepta al broker firmado por esa autoridad
  mqtt.setServer(MQTT_HOST, 8883);               // 8883 = MQTT con TLS

// en reconectar():
  String id = "conecta-gw-" + WiFi.macAddress();
  bool ok = mqtt.connect(id.c_str(), MQTT_USUARIO, MQTT_CLAVE);
  Serial.println(ok ? "Broker privado conectado" : "Rechazado: revisa usuario, clave o certificado");
```

Reemplaza también `WIFI_SSID`, `WIFI_CLAVE`, `PREFIJO` y `BROKER` por las constantes de `secretos.h`.

**Producto del paso:** Monitor serie con `Broker privado conectado`.

**Error frecuente:** `Rechazado` con `mqtt.state()` igual a `-2`. Si el certificado está mal pegado (falta una línea o los guiones), la conexión TLS falla antes de llegar al usuario y la contraseña. Vuelve a copiar el archivo `.pem` completo.

### 3.5 Proteger el dashboard y el historial, y repetir el ataque

**Dashboard.** Cambia la conexión de `index.html` para que pida las credenciales al abrirse:

```javascript title="index.html (cambio respecto de la v0.1)"
const HOST = "abc123.s1.eu.hivemq.cloud";
const cliente = mqtt.connect("wss://" + HOST + ":8884/mqtt", {
  username: prompt("Usuario"),        // "web": solo puede leer
  password: prompt("Clave")           // no queda escrita en la página
});
```

**Historial.** En `suscriptor.py`, la clave se lee de una variable de entorno:

```python title="suscriptor.py (cambios)"
import os
cliente.username_pw_set("historial", os.environ["MQTT_CLAVE"])
cliente.tls_set()                                   # TLS con los certificados del sistema
cliente.connect("abc123.s1.eu.hivemq.cloud", 8883)
```

En PowerShell: `$env:MQTT_CLAVE = "clave-del-historial"; python suscriptor.py`.

**Repite el ataque** del paso 3.2 contra el broker nuevo, con cifrado pero sin credenciales:

```powershell
& "C:\Program Files\mosquitto\mosquitto_pub.exe" -h abc123.s1.eu.hivemq.cloud -p 8883 --cafile isrgrootx1.pem -t "upeu271/equipo07/conecta-01/alerta" -m "ON"
```

La respuesta debe ser `Connection Refused: not authorised`.

**Producto del paso:** captura del ataque rechazado y del dashboard funcionando con clave.

### 3.6 Postular al Programa Patenta

Con las bases de la convocatoria vigente a la vista, el equipo revisa y envía:

1. Formulario de postulación completo, con los datos de todos los inventores.
2. Descripción de la invención (S6, corregida con la revisión cruzada de la S7).
3. Evidencia del prototipo (S7): fotografías, video y esquema.
4. Acuerdo de titularidad firmado en la S1.

Guarda la **constancia** o el cargo de envío: es parte del producto de la Unidad 2. Si la convocatoria aún no está abierta, deja todo listo y regístralo en el cuaderno de laboratorio; la S9 tiene un margen para las postulaciones pendientes.

**Producto del paso:** constancia de postulación o expediente listo.

**Evidencia de aprendizaje:** captura del ataque exitoso, del ataque rechazado, de `git status` sin secretos y la constancia o el expediente de postulación (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **Tres casos reales:** busca tres incidentes de seguridad en aplicaciones IoT (noticias o artículos con fuente verificable). Para cada uno: qué pasó, qué riesgo de OWASP explotaron y qué medida lo habría evitado.
2. **Protección del prototipo de tu invención:** aplica TLS, credenciales por cliente y `secretos.h` a todos sus componentes.
3. **Matriz de riesgos de tu invención** con al menos cinco riesgos, como la Tabla 3.

### 4.2 Propósito

Que tu invención llegue a la evaluación de la Unidad 2 protegida y con sus riesgos identificados, como corresponde a una solución que garantiza la integridad y confidencialidad de los datos.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S08_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Cuál es el riesgo de mayor nivel en tu matriz y por qué? Si un atacante lo explotara
la noche de una helada, ¿qué le pasaría al usuario de tu invención?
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
- El prototipo se conecta solo con TLS y credenciales; el ataque sin credenciales es rechazado (captura).
- Ningún archivo del repositorio contiene claves (incluido el historial de commits).
- Los tres casos tienen fuente verificable y su riesgo de OWASP.
- La matriz tiene al menos cinco riesgos con probabilidad, impacto, nivel y medida.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué protege el certificado raíz que pegaste en `secretos.h`, si es un archivo público?
2. ¿Por qué el dashboard pide la clave en lugar de tenerla escrita?
3. Muestra en tu matriz el riesgo más alto y la medida que aplicaste.

### 4.6 Rúbrica de evaluación

**Tabla 5. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Dominio técnico | 25 | Todos los componentes usan TLS y credenciales propias; el ataque es rechazado. | Protección completa con detalles menores. | Protección parcial (sin TLS o sin credenciales). | Sistema sin proteger. | |
| 2. Documentación y soporte | 25 | Matriz de riesgos completa, tres casos con fuente y OWASP, y constancia o expediente de postulación. | Documentos con omisiones menores. | Falta uno de los documentos. | Sin documentación. | |
| 3. Resolución de problemas | 25 | Diagnostica un error real (certificado, hora, credencial) con evidencia y lo resuelve. | Diagnostica y resuelve con ayuda. | Describe el error sin resolverlo. | No reporta errores. | |
| 4. Comprensión de la seguridad en IoT* | 25 | Relaciona cada medida con la vulnerabilidad y el riesgo de OWASP que reduce. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** autenticación para saber quién habla, cifrado para que nadie lea ni altere lo que viaja, secretos fuera del código y riesgos atendidos por orden de nivel.

**Dinámica participativa:** "Encuentra la clave": el docente proyecta fragmentos de repositorios reales de la clase (con permiso) y los equipos señalan si hay algún secreto expuesto.

**Metacognición:** ¿Qué hábito de programación vas a cambiar después de hoy?

**Proyección:** en la S9 tu sistema empezará a actuar sobre el mundo: relés y motores controlados a distancia, y actualizaciones del firmware sin ir a la parcela.

## Bibliografía

- Antonakakis, M., April, T., Bailey, M., Bernhard, M., Bursztein, E., Cochran, J., Durumeric, Z., Halderman, J. A., Invernizzi, L., Kallitsis, M., Kumar, D., Lever, C., Ma, Z., Mason, J., Menscher, D., Seaman, C., Sullivan, N., Thomas, K. y Zhou, Y. (2017). Understanding the Mirai botnet. En *Proceedings of the 26th USENIX Security Symposium* (pp. 1093-1110). USENIX Association.
- HiveMQ. (s. f.). *HiveMQ Cloud documentation*. <https://docs.hivemq.com/hivemq-cloud/>
- OWASP. (2018). *OWASP Internet of Things Top 10 2018*. <https://owasp.org/www-project-internet-of-things/>
