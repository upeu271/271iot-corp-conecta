# S15 - Evaluación de la Unidad III

## 1. Propósito de la evaluación

Esta sesión no enseña contenido nuevo: cierra la Unidad III de **Electivo I: Conectividad de las Cosas**. El sílabo (sesión 15) define dos actividades:

1. Resolver la evaluación teórico-práctica de los temas de la Unidad III (sesiones S11-S14).
2. Presentar y sustentar el producto de la unidad: aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.

**Figura 1. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S11</span></div><div class="cx-txt"><b>Datos que predicen</b>Modelo con el dataset propio; partes de una patente.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S12</span></div><div class="cx-txt"><b>Tiempo real en el borde</b>Eventos detectados en la ESP32; reivindicaciones.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S13</span></div><div class="cx-txt"><b>Visión por computadora</b>Cámara que detecta; reporte de viabilidad.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S14</span></div><div class="cx-txt"><b>Normativa, ética e impacto</b>Mesa redonda; documento técnico completo.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S15</span></div><div class="cx-txt"><b>Aplicación funcional, póster y borrador de patente</b>Producto de la Unidad 3 y del curso: hoy se sustenta.</div></div>
</div>
</div>

## 2. Producto evaluado

Del sílabo, el producto de la Unidad III es:

> El proyecto es sustentado evidenciando la construcción de una aplicación funcional de Internet de las Cosas, con una arquitectura adecuada al caso de aplicación, el póster presentado en las jornadas de investigación y el borrador de su documento técnico de patente. La versión final del documento se completa con las asesorías del Programa Patenta.

La estructura del producto y la rúbrica están en [`u3-producto.md`](../proyecto-sello/u3-producto.md).

### Lo que acumulaste sesión por sesión

**Figura 2. Del sensor a la patente: el curso completo**

<div class="cx-figura cx-escalonado">
<div class="cx-cadena">
<div class="cx-eslabon cx-a" style="--i:0"><span class="cx-emoji">🌡️</span><b>Unidad 1</b>Datalogger y dataset propio.</div>
<div class="cx-flecha cx-a" style="--i:1">→</div>
<div class="cx-eslabon cx-a" style="--i:1"><span class="cx-emoji">📡</span><b>Unidad 2</b>Red segura con web y actuador.</div>
<div class="cx-flecha cx-a" style="--i:2">→</div>
<div class="cx-eslabon cx-a" style="--i:2"><span class="cx-emoji">🧠</span><b>S11-S13</b>Predicción, tiempo real y visión.</div>
<div class="cx-flecha cx-a" style="--i:3">→</div>
<div class="cx-eslabon cx-a" style="--i:3"><span class="cx-emoji">⚖️</span><b>S14</b>Ley, ética e impacto.</div>
<div class="cx-flecha cx-a" style="--i:4">→</div>
<div class="cx-eslabon cx-a" style="--i:4"><span class="cx-emoji">🏁</span><b>Producto final</b>Aplicación, póster y borrador de patente.</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
</div>

**Tabla 1. De la sesión al producto evaluado**

| Sesión | Qué produjiste en tu proyecto | Dónde queda en el producto |
|---|---|---|
| S11 | Modelo con el dataset propio, comparado con una referencia, y su predicción en el dashboard; lectura de una patente. | Inteligencia artificial; justificación de la técnica. |
| S12 | Detección de eventos en el borde con ventana y modelo; reivindicaciones. | Procesamiento en tiempo real; pliego de reivindicaciones. |
| S13 | Detector con cámara integrado, con su prueba de aciertos; lectura del reporte de viabilidad; inicio del documento técnico. | Visión (o justificación de la técnica elegida); memoria descriptiva. |
| S14 | Inventario de datos, matriz normativa, tabla de impacto, cambios de privacidad y documento técnico completo. | Seguridad, normativa e impacto; borrador de patente. |

## 3. Evaluación teórico-práctica (S11-S14)

El docente puede tomarla escrita, oral o mixta.

**Tabla 2. Temario**

| Sesión | Tema | Qué puede evaluar el docente |
|---|---|---|
| S11 | Análisis de datos e IA; clasificación, regresión y clustering. | Elegir la tarea de un caso y evaluar honestamente un modelo. |
| S12 | Streaming con Kafka y Spark; procesamiento en el borde. | Diseñar una regla con ventana y decidir dónde se analiza cada cosa. |
| S13 | Visión por computadora y CNN; aplicaciones. | Explicar la convolución y los límites de un detector. |
| S14 | Normativa peruana, ética e impacto. | Identificar datos personales, riesgos de la IA y obligaciones de homologación. |

Preguntas de referencia:

1. (S11, paso 3.3) Tu modelo tiene un MAE menor que el ingenuo, pero mezclaste los datos al azar antes de separarlos. ¿Confías en el resultado? ¿Por qué?
2. (S11, paso 3.3) ¿Qué significa un peso negativo en `t_10`?
3. (S12, paso 3.5) ¿Por qué la regla con ventana no se disparó con el `-127` y aun así avisó antes?
4. (S12, paso 3.3) ¿Qué condición hace que la predicción del gateway coincida con la de `predictor.py`?
5. (S13, paso 3.4) Subiste `UMBRAL` de 0,6 a 0,8. ¿Qué pasó con las falsas alarmas y con las omisiones?
6. (S13, paso 3.3) ¿Qué riesgos evita publicar etiquetas en lugar de imágenes?
7. (S14, paso 3.1) Nombra un dato de tu invención que sea personal y otro que no lo sea. ¿Qué los diferencia?
8. (S14, paso 3.5) ¿Qué cambio de diseño hiciste después de la mesa redonda y qué riesgo reduce?

**Repaso antes de la evaluación.** Comprueba si estás listo:

<div class="cx-quiz">
<div class="cx-preg" data-ops="Clasificación|Regresión|Clustering" data-resp="Regresión"><div class="cx-enun">1. Predecir la temperatura mínima de esta noche.</div><div class="cx-fb">Es un número: regresión.</div></div>
<div class="cx-preg" data-ops="Sí|No" data-resp="No"><div class="cx-enun">2. ¿Un modelo que no supera al pronóstico ingenuo vale la pena?</div><div class="cx-fb">No: es peor que no hacer nada.</div></div>
<div class="cx-preg" data-ops="Borde|Streaming en la nube|Por lotes" data-resp="Streaming en la nube"><div class="cx-enun">3. Cruzar en tiempo real las alertas de 500 estaciones de una región.</div><div class="cx-fb">Muchos equipos en tiempo real: Kafka y Spark.</div></div>
<div class="cx-preg" data-ops="Bordes|Objetos completos|Colores de la etiqueta" data-resp="Bordes"><div class="cx-enun">4. ¿Qué detectan las primeras capas de una CNN?</div><div class="cx-fb">Bordes y manchas; las capas siguientes combinan eso en formas y objetos.</div></div>
<div class="cx-preg" data-ops="Sí|No" data-resp="Sí"><div class="cx-enun">5. ¿La imagen del rostro de un transeúnte es un dato personal?</div><div class="cx-fb">Sí: lo identifica (Ley N.º 29733).</div></div>
<div class="cx-preg" data-ops="Protección de datos|Homologación|Inteligencia artificial" data-resp="Homologación"><div class="cx-enun">6. Vas a vender 50 estaciones con radio Wi-Fi. ¿Qué norma te exige un certificado del MTC?</div><div class="cx-fb">Todo equipo que emite por radio debe estar homologado.</div></div>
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

**Tabla 4. Prueba en vivo de la aplicación**

| Prueba | Qué hace el equipo | Qué debe verse |
|---|---|---|
| 1. De punta a punta | Muestra el sensor, el gateway, el broker y el dashboard publicado, abierto en un celular. | Una lectura nueva aparece en menos de 15 s. |
| 2. Inteligencia artificial | Muestra la predicción o clasificación en el dashboard y su comparación con la referencia. | El modelo supera a la referencia con datos que no vio. |
| 3. Tiempo real | Ejecuta la prueba simulada del evento de la invención y luego la versión con el sensor real. | La alerta llega antes que con una regla de un dato y sin falsas alarmas. |
| 4. Seguridad y privacidad | Intenta publicar sin credenciales y muestra el inventario de datos. | El broker rechaza la conexión; ningún dato personal viaja sin necesidad. |
| 5. Caso de error | Provoca una falla real (sensor desconectado, red caída, objeto que engaña a la cámara). | El sistema la detecta y reacciona como está documentado. |

*Nota.* Elaboración propia a partir de los pasos de la S11 a la S14.

**Póster.** Se presenta el mismo póster de las jornadas de investigación (problema técnico, solución, arquitectura, resultados con datos propios e impacto), sin exponer el pliego de reivindicaciones.

**Tabla 5. Entregables obligatorios**

| Entregable | Evidencia mínima | Criterio de aceptación |
|---|---|---|
| Producto de unidad | Documentación con la estructura de `u3-producto.md` | Coherente con el sílabo y con lo que funciona en la demo. |
| Aplicación funcional | Prototipo, gateway, broker, modelo y dashboard publicados | Supera las cinco pruebas de la Tabla 4. |
| Póster | Póster de las jornadas de investigación | Presentado sin el pliego de reivindicaciones. |
| Borrador del documento técnico de patente | Memoria descriptiva, reivindicaciones, dibujos, resumen y tabla de correspondencia | Cada elemento de cada reivindicación tiene figura y evidencia física en el prototipo. |
| Repositorio y documentación | Topics académicos y documentación publicada, sin secretos | Reproducible por otra persona. |
| Sustentación individual | Video pitch (1-3 min) y defensa | Autoría demostrada. |

Criterios mínimos de aceptación:

- La aplicación integra sensores, comunicación, nube e inteligencia artificial en un solo sistema.
- La técnica de IA se justifica por escrito frente a las otras de la unidad.
- El borrador de patente se entrega en un PDF confidencial al docente, no en el repositorio público.
- Cada integrante responde individualmente al menos una pregunta de la Tabla 2.

## 5. Rúbrica de evaluación

La rúbrica (criterios cita literal del sílabo) vive en [`u3-producto.md`](../proyecto-sello/u3-producto.md); no se duplica aquí.
