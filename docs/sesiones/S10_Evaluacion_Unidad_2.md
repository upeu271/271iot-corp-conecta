# S10 - Evaluación de la Unidad II

## 1. Propósito de la evaluación

Esta sesión no enseña contenido nuevo: cierra la Unidad II de **Electivo I: Conectividad de las Cosas**. El sílabo (sesión 10) define dos actividades:

1. Resolver la evaluación teórico-práctica de los temas de la Unidad II (sesiones S6-S9).
2. Demostrar y sustentar el producto de la unidad: red de sensores y dispositivos con visualización web y postulación de la invención al Programa Patenta, con su constancia.

**Figura 1. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S6</span></div><div class="cx-txt"><b>Enlace inalámbrico y gateway</b>El nodo llega a la parcela; descripción de la invención.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S7</span></div><div class="cx-txt"><b>Nube y dashboard web</b>Los datos se ven desde cualquier lugar; evidencia del prototipo.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S8</span></div><div class="cx-txt"><b>Seguridad y postulación</b>Autenticación y cifrado; postulación al Programa Patenta.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S9</span></div><div class="cx-txt"><b>Actuadores, OTA y monitoreo</b>Control remoto y actualización a distancia.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S10</span></div><div class="cx-txt"><b>Red de sensores con web y constancia</b>Producto de la Unidad 2: hoy se demuestra.</div></div>
</div>
</div>

## 2. Producto evaluado

Del sílabo, el producto de la Unidad II es:

> Construyen un modelo de IoT usando los protocolos de comunicación más adecuados al caso, el cual es visualizado en una aplicación web, y formalizan la postulación de la invención al Programa Patenta.

La estructura de la documentación técnica y la rúbrica están en [`u2-producto.md`](../proyecto-sello/u2-producto.md).

### Lo que acumulaste sesión por sesión

**Figura 2. Cómo se armó tu red**

<div class="cx-figura cx-escalonado">
<div class="cx-cadena">
<div class="cx-eslabon cx-a" style="--i:0"><span class="cx-emoji">📡</span><b>S6</b>ESP-NOW y gateway, medidos en campo.</div>
<div class="cx-flecha cx-a" style="--i:1">→</div>
<div class="cx-eslabon cx-a" style="--i:1"><span class="cx-emoji">☁️</span><b>S7</b>Nube, dashboard y alerta en el borde.</div>
<div class="cx-flecha cx-a" style="--i:2">→</div>
<div class="cx-eslabon cx-a" style="--i:2"><span class="cx-emoji">🔐</span><b>S8</b>TLS, credenciales y postulación.</div>
<div class="cx-flecha cx-a" style="--i:3">→</div>
<div class="cx-eslabon cx-a" style="--i:3"><span class="cx-emoji">🚿</span><b>S9</b>Actuador seguro, OTA y latido.</div>
<div class="cx-flecha cx-a" style="--i:4">→</div>
<div class="cx-eslabon cx-a" style="--i:4"><span class="cx-emoji">🏁</span><b>Producto U2</b>Red con web y constancia.</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
</div>

**Tabla 1. De la sesión al producto evaluado**

| Sesión | Qué produjiste en tu proyecto | Dónde queda en el producto |
|---|---|---|
| S6 | `conecta-nodo` v0.4 con ESP-NOW, `conecta-gateway` v0.1, tabla de alcance y escenario de red; descripción de la invención. | Arquitectura y escenario de red; protocolos. |
| S7 | Gateway v0.2 con alerta en el borde, `conecta-web` en GitHub Pages, comparación de plataformas y evidencia del prototipo. | Visualización web; anexo de postulación. |
| S8 | Gateway v0.3 con TLS y credenciales, `secretos.h`, matriz de riesgos y postulación. | Seguridad; constancia de postulación. |
| S9 | Gateway v0.4 con actuador seguro, OTA y latido; dashboard con control y tabla de seguridad del actuador. | Actuadores; puesta en marcha y monitoreo. |

## 3. Evaluación teórico-práctica (S6-S9)

El docente puede tomarla escrita, oral o mixta.

**Tabla 2. Temario**

| Sesión | Tema | Qué puede evaluar el docente |
|---|---|---|
| S6 | Wi-Fi, BLE, ESP-NOW, Zigbee, LoRaWAN y NB-IoT; alcance, consumo y robustez. | Elegir la tecnología de un caso y leer el RSSI y las pérdidas. |
| S7 | Plataformas en la nube; edge computing. | Decidir qué va en el borde y qué en la nube; diagnosticar el dashboard. |
| S8 | Amenazas, autenticación, cifrado, riesgos y OWASP IoT Top 10. | Relacionar una vulnerabilidad con su riesgo de OWASP y su medida. |
| S9 | Gestión remota, OTA, monitoreo, escalabilidad; relés, PWM y lazo de control. | Explicar el estado real, el tiempo máximo y la histéresis. |

Preguntas de referencia:

1. (S6, paso 3.3) El nodo dice `enviado`, pero el gateway no recibe nada. ¿Qué dos datos revisas primero y por qué?
2. (S6, paso 3.5) ¿Por qué el nodo con ESP-NOW queda listo para enviar mucho antes que con Wi-Fi, y qué significa eso para la batería?
3. (S7, paso 3.4) El dashboard se queda en `Conectando…`. ¿Qué revisas en la dirección del broker?
4. (S7, paso 3.3) El gateway se conecta y desconecta una y otra vez del broker público. ¿Cuál es la causa?
5. (S8, pasos 3.2 y 3.5) ¿Por qué el ataque funcionó en la S7 y falló en la S8? ¿Qué hacía la opción `-r`?
6. (S8, paso 3.3) Una clave quedó en un commit antiguo de GitHub. ¿Basta con borrarla en un commit nuevo? ¿Qué haces?
7. (S9, paso 3.5) La orden `OFF` iba con QoS 1 y aun así se perdió. ¿Por qué, y qué protegió al sistema?
8. (S9, paso 3.2) El relé arranca encendido y se apaga con `ON`. ¿Qué cambias en el código?

**Repaso antes de la evaluación.** Comprueba si estás listo:

<div class="cx-quiz">
<div class="cx-preg" data-ops="Wi-Fi|ESP-NOW|LoRaWAN" data-resp="LoRaWAN"><div class="cx-enun">1. Un nodo a 3 km del gateway, sin cobertura celular ni router cerca.</div><div class="cx-fb">Kilómetros y pocos bytes: LoRaWAN.</div></div>
<div class="cx-preg" data-ops="Borde|Nube" data-resp="Borde"><div class="cx-enun">2. Encender la sirena cuando se corta internet en plena helada.</div><div class="cx-fb">Lo urgente que no puede esperar a internet va en el borde.</div></div>
<div class="cx-preg" data-ops="1883|8883|5683" data-resp="8883"><div class="cx-enun">3. ¿Qué puerto usa MQTT con cifrado TLS?</div><div class="cx-fb">1883 es MQTT sin cifrar; 5683 es CoAP.</div></div>
<div class="cx-preg" data-ops="I1|I7|I9" data-resp="I1"><div class="cx-enun">4. La clave del broker está escrita en el código de un repositorio público.</div><div class="cx-fb">I1: contraseñas débiles o escritas en el código.</div></div>
<div class="cx-preg" data-ops="El último botón pulsado|El estado que informa el gateway" data-resp="El estado que informa el gateway"><div class="cx-enun">5. ¿Qué debe mostrar el dashboard como estado del riego?</div><div class="cx-fb">Una orden no está cumplida hasta que vuelve el estado real.</div></div>
<div class="cx-preg" data-ops="Ahorrar memoria|Que el relé no se prenda y apague a cada rato|Cifrar las órdenes" data-resp="Que el relé no se prenda y apague a cada rato"><div class="cx-enun">6. ¿Para qué sirve la histéresis?</div><div class="cx-fb">Dos umbrales separados evitan el parpadeo del actuador.</div></div>
<div class="cx-marcador"></div>
</div>

## 4. Sustentación

**Tabla 3. Distribución de tiempo por integrante**

| Momento | Tiempo | Propósito |
|---|---:|---|
| Presentación técnica | 8 min | Explicar el producto, las decisiones y su evolución. |
| Demo técnica | 5 min | Ejecutar en vivo, con un caso de éxito y uno de error. |
| Preguntas individuales | 5 min | Verificar dominio y aporte propio (Tabla 2). |

La demo técnica sigue las cinco pruebas de la Tabla 4, en ese orden.

**Tabla 4. Prueba en vivo de la red**

| Prueba | Qué hace el equipo | Qué debe verse |
|---|---|---|
| 1. Red en vivo | Ubica el nodo a la distancia de su escenario de red y abre el dashboard en un celular con datos móviles. | La lectura aparece en menos de 15 s. |
| 2. Borde sin internet | Corta internet y lleva el sensor a la condición de alerta. | La alerta local se activa; el dashboard se entera al volver internet. |
| 3. Seguridad | Publica una alerta falsa sin credenciales. | El broker la rechaza. |
| 4. Actuador | Enciende el actuador desde la web y corta la red antes de apagarlo. | Se apaga solo por tiempo máximo y el dashboard muestra el estado real. |
| 5. Monitoreo | Desconecta el gateway. | El dashboard pasa a `offline`; el latido muestra la versión instalada por OTA. |

*Nota.* Elaboración propia a partir de los pasos de la S6 a la S9.

**Tabla 5. Entregables obligatorios**

| Entregable | Evidencia mínima | Criterio de aceptación |
|---|---|---|
| Producto de unidad | Documentación técnica con la estructura de `u2-producto.md` | Coherente con el sílabo y con lo que funciona en la demo. |
| Red de sensores y dispositivos | Nodo, gateway, broker privado, actuador y dashboard publicado | Supera las cinco pruebas de la Tabla 4. |
| Constancia de postulación | Constancia o cargo del Programa Patenta | Emitida según la convocatoria vigente. |
| Repositorio y documentación | Topics académicos y documentación publicada, sin secretos | Reproducible por otra persona. |
| Sustentación individual | Video pitch (1-3 min) y defensa | Autoría demostrada. |

Criterios mínimos de aceptación:

- La red usa los sensores y el actuador de la invención, no solo los de la clase.
- El dashboard es accesible desde una dirección pública y se protege con credenciales.
- Ningún archivo del repositorio, ni su historial, contiene claves.
- La constancia de postulación se adjunta. Si la postulación no fue aceptada o no hubo novedad suficiente, el equipo sigue la ruta de aporte de mejora del sílabo, con los mismos entregables.
- Cada integrante responde individualmente al menos una pregunta de la Tabla 2.

## 5. Rúbrica de evaluación

La rúbrica (criterios cita literal del sílabo) vive en [`u2-producto.md`](../proyecto-sello/u2-producto.md); no se duplica aquí.
