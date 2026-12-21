# S5 - Evaluación de la Unidad I

## 1. Propósito de la evaluación

Esta sesión no enseña contenido nuevo: cierra la Unidad I de **Electivo I: Conectividad de las Cosas**. El sílabo (sesión 5) define dos actividades:

1. Resolver la evaluación teórico-práctica de los temas de la Unidad I (sesiones S1-S4).
2. Presentar y probar en vivo el producto de la unidad: datalogger funcional con los sensores de la invención, dataset propio persistido en base de datos y reporte de búsqueda de antecedentes con la idea elegida.

**Figura 1. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S1</span></div><div class="cx-txt"><b>Reto, equipo y titularidad</b>Equipo, repositorio, acuerdo de titularidad y cuaderno de laboratorio.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S2</span></div><div class="cx-txt"><b>Sensores en la ESP32 y búsqueda de patentes</b>Primer sensor leído por la ESP32; tres ideas candidatas.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S3</span></div><div class="cx-txt"><b>Cadena sensor, red y base de datos</b>El dato llega a una base de datos; ficha de problema técnico.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S4</span></div><div class="cx-txt"><b>MQTT y HTTP y elección de la idea</b>Envío por protocolos IoT; defensa del espacio libre de novedad.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S5</span></div><div class="cx-txt"><b>Datalogger y reporte de antecedentes</b>Producto de la Unidad 1: hoy se presenta y se prueba.</div></div>
</div>
</div>

## 2. Producto evaluado

Del sílabo, el producto de la Unidad I es:

> Preparan un informe analítico del proceso de desarrollo y del producto realizado, con sus respectivas referencias a las fuentes consultadas, incluido el reporte de búsqueda de antecedentes en bases de patentes y la idea de invención elegida.

La estructura del informe y la rúbrica están en [`u1-producto.md`](../proyecto-sello/u1-producto.md). Este producto es, además, la **evidencia de experimentación** que exige el Programa Patenta para postular en la S8.

### Lo que acumulaste sesión por sesión

**Figura 2. Cómo se armó tu producto**

<div class="cx-figura cx-escalonado">
<div class="cx-cadena">
<div class="cx-eslabon cx-a" style="--i:0"><span class="cx-emoji">🤝</span><b>S1</b>Equipo, titularidad y cuaderno.</div>
<div class="cx-flecha cx-a" style="--i:1">→</div>
<div class="cx-eslabon cx-a" style="--i:1"><span class="cx-emoji">🌡️</span><b>S2</b>Sensores leídos y tres ideas.</div>
<div class="cx-flecha cx-a" style="--i:2">→</div>
<div class="cx-eslabon cx-a" style="--i:2"><span class="cx-emoji">🗄️</span><b>S3</b>Capas, base de datos y quince antecedentes.</div>
<div class="cx-flecha cx-a" style="--i:3">→</div>
<div class="cx-eslabon cx-a" style="--i:3"><span class="cx-emoji">📮</span><b>S4</b>MQTT, dataset e idea elegida.</div>
<div class="cx-flecha cx-a" style="--i:4">→</div>
<div class="cx-eslabon cx-a" style="--i:4"><span class="cx-emoji">🏁</span><b>Producto U1</b>Datalogger, dataset y reporte.</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
</div>

**Tabla 1. De la sesión al producto evaluado**

| Sesión | Qué produjiste en tu proyecto | Dónde queda en el producto |
|---|---|---|
| S1 | Equipo, repositorio con topics, acuerdo de titularidad y cuaderno de laboratorio fechado. | Datos del equipo y anexos. |
| S2 | `conecta-nodo` v0.1, lectura de hojas de datos, tres ideas candidatas y brief técnico. | Componentes del datalogger; inicio del reporte de antecedentes. |
| S3 | Arquitectura en cuatro capas, `conecta-datalogger` v0.1, ficha de problema técnico y tabla de quince antecedentes. | Problema técnico, arquitectura y estado de la técnica. |
| S4 | MQTT con `suscriptor.py`, tabla comparativa de protocolos, datalogger definitivo, dataset de 12 horas y matriz de novedad. | Protocolo elegido, dataset e idea elegida (matriz en anexo confidencial). |

## 3. Evaluación teórico-práctica (S1-S4)

El docente puede tomarla escrita, oral o mixta.

**Tabla 2. Temario**

| Sesión | Tema | Qué puede evaluar el docente |
|---|---|---|
| S1 | Definición, evolución, aplicaciones y tendencias del IoT. | Distinguir un sistema IoT de uno que no lo es, con sus rasgos. |
| S2 | Sensores, actuadores, microcontroladores, buses y software. | Leer una hoja de datos, elegir el bus y diagnosticar errores de lectura. |
| S3 | Arquitectura en capas: percepción, red, procesamiento y aplicación. | Ubicar componentes en su capa y explicar la prueba de persistencia. |
| S4 | MQTT, CoAP y HTTP; estándares; latencia, consumo y fiabilidad. | Topics y comodines, QoS, LWT e interpretación de la medición propia. |

Preguntas de referencia:

1. (S2, nodo v0.1) El Monitor serie muestra `nan` en el `DHT22`. Da dos causas y cómo descartas cada una.
2. (S2, escáner I²C) El escáner muestra `0x3C` y `0x76`. ¿Qué dispositivo es cada uno y por qué pueden compartir los mismos dos cables?
3. (S2, reto 1-Wire) El `DS18B20` marca `-127`. ¿Qué revisas primero?
4. (S3, paso 3.4) El nodo muestra `HTTP -1`. Da tres causas posibles e indica en qué capa está cada una.
5. (S3, paso 3.5) ¿Qué pasó con las lecturas mientras el servidor estuvo apagado y qué cambiarías en la arquitectura?
6. (S4, paso 3.4) ¿Por qué `suscriptor.py` se suscribe a `conecta/+/lecturas` y no a `conecta/+`?
7. (S4, paso 3.5) En tu medición, MQTT tardó menos que HTTP. ¿Qué sacrificó para lograrlo?
8. (S4, paso 3.3) ¿Cómo se entera el sistema de que el nodo se desconectó? Indica el topic y el mensaje.

**Repaso antes de la evaluación.** Comprueba si estás listo:

<div class="cx-quiz">
<div class="cx-preg" data-ops="Estaba malogrado|Su rango empieza en 0 °C|Faltaba la pull-up" data-resp="Su rango empieza en 0 °C"><div class="cx-enun">1. En el caso de la S2, el DHT11 marcó 0 °C toda la noche de helada. ¿Por qué?</div><div class="cx-fb">Su hoja de datos indica un rango de 0 a 50 °C: no puede medir bajo cero.</div></div>
<div class="cx-preg" data-ops="I²C|SPI|UART|1-Wire" data-resp="I²C"><div class="cx-enun">2. ¿Qué bus permite conectar el BME280 y la OLED a los mismos dos cables?</div><div class="cx-fb">I²C: cada dispositivo tiene su dirección en SDA y SCL.</div></div>
<div class="cx-preg" data-ops="Percepción|Red|Procesamiento|Aplicación" data-resp="Procesamiento"><div class="cx-enun">3. El nodo medía bien, pero se perdieron lecturas al apagar el servidor. ¿Qué capa falló?</div><div class="cx-fb">Recibir y guardar es procesamiento.</div></div>
<div class="cx-preg" data-ops="Se guardó en la base|Salió del nodo al broker|El suscriptor lo confirmó" data-resp="Salió del nodo al broker"><div class="cx-enun">4. Con QoS 0, <code>mqtt.publish()</code> devolvió <code>true</code>. ¿Qué significa?</div><div class="cx-fb">Solo que salió del nodo: enviado no es lo mismo que guardado.</div></div>
<div class="cx-preg" data-ops="Que nadie la venda|Que ningún documento reúna todas sus características|Que use un sensor moderno" data-resp="Que ningún documento reúna todas sus características"><div class="cx-enun">5. ¿Qué hace que una invención sea nueva?</div><div class="cx-fb">Eso es lo que muestra tu matriz de novedad.</div></div>
<div class="cx-preg" data-ops="Sí|No" data-resp="No"><div class="cx-enun">6. Un sistema solo de software, sin sensores ni actuadores, ¿es Proyecto Sello?</div><div class="cx-fb">La guía del Proyecto Sello lo excluye: la invención debe tener una parte física.</div></div>
<div class="cx-marcador"></div>
</div>

## 4. Sustentación

**Tabla 3. Distribución de tiempo por integrante**

| Momento | Tiempo | Propósito |
|---|---:|---|
| Presentación técnica | 8 min | Explicar el producto, las decisiones y su evolución. |
| Demo técnica | 5 min | Ejecutar en vivo, con un caso de éxito y uno de error. |
| Preguntas individuales | 5 min | Verificar dominio y aporte propio (Tabla 2). |

La demo técnica sigue las cuatro pruebas de la Tabla 4, en ese orden.

**Tabla 4. Prueba en vivo del datalogger**

| Prueba | Qué hace el equipo | Qué debe verse |
|---|---|---|
| 1. Lectura en vivo | El docente cambia la condición que mide el sensor (calor de la mano, hielo, luz, humedad…). | La nueva lectura aparece en la base de datos en menos de 20 s. |
| 2. Persistencia | Reinicia el nodo y luego el suscriptor. | Las lecturas anteriores siguen en la base; `SELECT COUNT(*) FROM lecturas` no disminuye. |
| 3. Caso de error | Desconecta el nodo. | El broker publica el estado `offline` (último deseo). |
| 4. Dataset | Abre el CSV y un gráfico simple de una variable. | Al menos 12 horas continuas del nodo propio. |

*Nota.* Elaboración propia a partir de los pasos 3.4 y 3.5 de la S4.

**Tabla 5. Entregables obligatorios**

| Entregable | Evidencia mínima | Criterio de aceptación |
|---|---|---|
| Producto de unidad | Informe analítico con la estructura de `u1-producto.md` | Coherente con el sílabo y con lo que funciona en la demo. |
| Datalogger y dataset | Nodo con los sensores definitivos, base `.db` y CSV de 12 horas o más | Funciona en vivo (Tabla 4). |
| Reporte de búsqueda de antecedentes | Estrategia de búsqueda, quince documentos y la idea elegida | Números de publicación verificables. |
| Repositorio y documentación | Topics académicos y documentación publicada | Reproducible por otra persona. |
| Sustentación individual | Video pitch (1-3 min) y defensa | Autoría demostrada. |

Criterios mínimos de aceptación:

- El datalogger funciona en vivo con el sensor definitivo de la invención.
- El dataset proviene del nodo propio y tiene al menos 12 horas continuas.
- La matriz de novedad se entrega solo al docente, nunca en el repositorio público.
- Cada integrante responde individualmente al menos una pregunta de la Tabla 2.

## 5. Rúbrica de evaluación

La rúbrica (criterios cita literal del sílabo) vive en [`u1-producto.md`](../proyecto-sello/u1-producto.md); no se duplica aquí.
