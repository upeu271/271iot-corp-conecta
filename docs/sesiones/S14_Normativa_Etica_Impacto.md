# S14 - Normativa, ética e impacto del IoT

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Tu sistema ya mide, decide, actúa, predice y ve. La pregunta ya no es si puede hacer algo, sino si **debe** hacerlo, y qué exige la ley cuando lo hace. Hoy revisarás la normativa peruana que alcanza a tu invención, discutirás sus dilemas éticos en una mesa redonda y medirás su impacto social, económico y ambiental.

### 1.2 Índice

1. Normativa peruana de protección de datos personales, de inteligencia artificial y de homologación de equipos.
2. Aspectos éticos e impacto social, económico y ambiental.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Identificar** las obligaciones legales de tu invención, **argumentar** sus implicancias éticas **y ajustar** su diseño para reducir sus riesgos e impactos.

### 1.4 Producto de sesión

- Inventario de datos de la invención, con su base legal y su tiempo de conservación.
- Matriz normativa y de impacto de la invención.
- Dos cambios de diseño de "privacidad desde el diseño", aplicados al prototipo.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lee la Tabla 2 y repasa qué datos guarda y publica tu prototipo: sensores, cámara, historial y dashboard. | Ley N.º 29733 (artículos 2 y 5 a 13); Cavoukian (2009). |
| Clase presencial | Caso de la mesa redonda, normativa peruana, ética e impacto, y mesa redonda sobre el proyecto propio facilitada por el docente. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Defensa del proyecto propio en la mesa redonda; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la propuesta de la cooperativa

Una cooperativa quiere comprar 50 estaciones CONECTA, con una condición: que la cámara de la S13 grabe las 24 horas, que un modelo reconozca el rostro de quien pasa por el camino junto a la parcela y que el historial de heladas de cada socio se venda a una aseguradora. Cuatro personas se sientan a discutirlo. Toca cada asiento para escuchar su posición (Figura 1).

**Figura 1. La mesa redonda**

<div class="cx-figura cx-selector cx-mesa" data-inicial="pro">
<svg viewBox="0 0 620 300" role="img" aria-label="Mesa redonda con cuatro asientos: la productora, el vecino, la aseguradora y el equipo CONECTA; en el centro, la propuesta">
<ellipse cx="310" cy="150" rx="150" ry="70" fill="#d7ccc8" stroke="#8d6e63" stroke-width="3"/>
<text x="310" y="142" font-size="14" font-weight="700" text-anchor="middle" style="fill:#111">Propuesta</text>
<text x="310" y="162" font-size="11" text-anchor="middle" style="fill:#111">cámara 24 h · rostros · venta de datos</text>
<g data-sel="pro" transform="translate(310,40)"><circle r="34"/><text y="9" font-size="28" text-anchor="middle">👩‍🌾</text><text x="48" y="5" font-size="13" font-weight="700">Productora</text></g>
<g data-sel="vec" transform="translate(545,150)"><circle r="34"/><text y="9" font-size="28" text-anchor="middle">👨‍👧</text><text y="55" font-size="13" font-weight="700" text-anchor="middle">Vecino</text></g>
<g data-sel="ase" transform="translate(310,262)"><circle r="34"/><text y="9" font-size="28" text-anchor="middle">💼</text><text x="48" y="5" font-size="13" font-weight="700">Aseguradora</text></g>
<g data-sel="equ" transform="translate(75,150)"><circle r="34"/><text y="9" font-size="28" text-anchor="middle">🧑‍💻</text><text y="55" font-size="13" font-weight="700" text-anchor="middle">Equipo CONECTA</text></g>
</svg>
<div class="cx-info" data-ver="pro"><b>Productora:</b> "Me han robado herramientas dos veces. Si la cámara reconoce a quien entra, tendré pruebas. Y si vender mis datos me baja el seguro, mejor."</div>
<div class="cx-info" data-ver="vec"><b>Vecino:</b> "Paso por ese camino todos los días con mis hijos, rumbo a la escuela. Nadie me preguntó si podían grabar mi cara ni para qué la van a usar."</div>
<div class="cx-info" data-ver="ase"><b>Aseguradora:</b> "Con el historial de cada parcela fijaremos primas justas. A las parcelas que hielan más les cobraremos más… o no las aseguraremos."</div>
<div class="cx-info" data-ver="equ"><b>Equipo CONECTA:</b> "Técnicamente podemos hacer todo. La pregunta es si debemos, qué exige la ley y quién responde si algo sale mal."</div>
<div class="cx-nota"><i>Nota.</i> Caso ilustrativo, elaborado para explicar el tema.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S13, ¿por qué `conecta-cam` publicaba etiquetas y no imágenes?

**Comprensión**

1. ¿Qué parte de la propuesta afecta a alguien que no es cliente de la cooperativa?
2. ¿Qué parte podría perjudicar a la misma productora que hoy la pide?

### 1.7 Ubicación en el curso

- Unidad: U3 - Aplicaciones y seguridad en Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Avance del producto en esta sesión: matriz normativa y de impacto, ajustes de privacidad al prototipo y documento técnico de patente completo.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S11</span></div><div class="cx-txt"><b>Datos que predicen</b>Modelo con el dataset propio; partes de una patente.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S12</span></div><div class="cx-txt"><b>Tiempo real en el borde</b>Eventos detectados en la ESP32; reivindicaciones.</div></div>
<div class="cx-hito-r cx-hecho"><div class="cx-punto"><span>S13</span></div><div class="cx-txt"><b>Visión por computadora</b>Cámara que detecta; reporte de viabilidad.</div></div>
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S14</span></div><div class="cx-txt"><b>Normativa, ética e impacto</b>Mesa redonda; documento técnico completo.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S15</span></div><div class="cx-txt"><b>Aplicación funcional, póster y borrador de patente</b>Producto de la Unidad 3 y del curso.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. Dónde toca la ley a CONECTA**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 200" role="img" aria-label="Recorrido de los datos de CONECTA con la norma que aplica en cada etapa: homologación en los equipos de radio, protección de datos en la cámara y el historial, inteligencia artificial en los modelos">
<path id="cx-s14-a" class="cx-ruta" d="M90,90 H300 H540 H760"/>
<circle class="cx-paquete" r="7"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#cx-s14-a"/></animateMotion></circle>
<text class="cx-etq" x="90" y="150" font-size="12" text-anchor="middle">homologación (MTC)</text>
<text class="cx-etq" x="300" y="150" font-size="12" text-anchor="middle">datos personales</text>
<text class="cx-etq" x="540" y="150" font-size="12" text-anchor="middle">inteligencia artificial</text>
<text class="cx-etq" x="760" y="150" font-size="12" text-anchor="middle">datos personales</text>
<g transform="translate(90,90)"><g class="cx-nodo" data-orden="1" data-tit="Nodos, gateway y cámara" data-info="Emiten por radio (Wi-Fi, BLE, ESP-NOW, LoRa). Para venderse en el Perú, un equipo que emite debe estar homologado por el Ministerio de Transportes y Comunicaciones (MTC). Un prototipo de laboratorio no se comercializa."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📡</text><text class="cx-tit" y="19" text-anchor="middle">Equipos</text></g></g>
<g transform="translate(300,90)"><g class="cx-nodo" data-orden="2" data-tit="Captura" data-info="La temperatura de una parcela no es un dato personal; la imagen de una persona, sí. Y la parcela asociada al nombre de su dueño, también: identifica a alguien."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📷</text><text class="cx-tit" y="19" text-anchor="middle">Captura</text></g></g>
<g transform="translate(540,90)"><g class="cx-nodo" data-orden="3" data-tit="Modelos de IA" data-info="La predicción de heladas ayuda; un modelo que decide quién recibe un seguro afecta derechos. La norma peruana de IA exige más cuidado cuanto mayor es el riesgo."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🧠</text><text class="cx-tit" y="19" text-anchor="middle">Modelos</text></g></g>
<g transform="translate(760,90)"><g class="cx-nodo" data-orden="4" data-tit="Historial y terceros" data-info="Guardar y compartir datos personales exige una finalidad informada, consentimiento, medidas de seguridad y un tiempo de conservación."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🗄️</text><text class="cx-tit" y="19" text-anchor="middle">Historial</text></g></g>
</svg>
<div class="cx-leyenda">Cada etapa del sistema tiene su norma. Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: la normativa no es un trámite al final; cada etapa del sistema tiene una obligación propia.

### 2.2 Normativa peruana de protección de datos personales, de inteligencia artificial y de homologación de equipos

Las normas que alcanzan a un sistema IoT en el Perú se fueron sumando en poco más de una década. Toca cada hito para ver por qué importa (Figura 4).

**Figura 4. Normas peruanas que alcanzan a tu invención**

<div class="cx-figura">
<div class="cx-timeline">
<div class="cx-th"><span class="cx-anio">2006</span>Reglamento Específico de Homologación de Equipos y Aparatos de Telecomunicaciones (D. S. N.º 001-2006-MTC), modificado en 2019.<div class="cx-det">todo equipo que emite por radio debe estar homologado para venderse o usarse en el Perú. El trámite se hace en la Ventanilla Única de Comercio Exterior (VUCE).</div></div>
<div class="cx-th"><span class="cx-anio">2011</span>Ley N.º 29733, Ley de Protección de Datos Personales.<div class="cx-det">define el dato personal (toda información que identifica o hace identificable a una persona) y los principios de consentimiento, finalidad, proporcionalidad, calidad y seguridad.</div></div>
<div class="cx-th"><span class="cx-anio">2023</span>Ley N.º 31814, que promueve el uso de la inteligencia artificial.<div class="cx-det">promueve la IA con un enfoque basado en riesgos, ética y respeto de los derechos de las personas.</div></div>
<div class="cx-th"><span class="cx-anio">2024</span>Nuevo Reglamento de la Ley N.º 29733 (D. S. N.º 016-2024-JUS), vigente desde marzo de 2025.<div class="cx-det">actualiza las obligaciones: medidas de seguridad, notificación de incidentes y derechos de acceso, rectificación, cancelación y oposición (ARCO).</div></div>
<div class="cx-th"><span class="cx-anio">2025</span>Reglamento de la Ley N.º 31814 (D. S. N.º 115-2025-PCM).<div class="cx-det">clasifica los usos de la IA por riesgo (prohibidos y de riesgo alto, entre otros) y exige transparencia y supervisión humana en los de riesgo alto.</div></div>
</div>
<div class="cx-nota"><i>Nota.</i> Elaboración propia a partir de las normas citadas. Las normas cambian: verifica su versión vigente en el portal gob.pe o en El Peruano.</div>
</div>

**Tabla 2. Qué significa cada norma para tu invención**

| Norma | Pregunta que debes responder | Ejemplo con CONECTA |
|---|---|---|
| Protección de datos personales | ¿Qué datos identifican a una persona? ¿Con qué finalidad, con qué consentimiento y por cuánto tiempo los guardo? ¿Cómo los protejo? | La temperatura no es un dato personal. La parcela de un socio con su nombre, sí. El rostro de un transeúnte, también. |
| Inteligencia artificial | ¿Qué decide mi modelo? ¿Afecta derechos de personas? ¿Hay una persona que supervisa? | Predecir heladas es de bajo riesgo. Negar un seguro con un modelo afecta derechos y exige transparencia y revisión humana. |
| Homologación de equipos | ¿Mi equipo emite por radio? ¿Se venderá? | El módulo de radio de la `ESP32` debe estar homologado antes de comercializar las estaciones. |

*Nota.* Elaboración propia. Esta guía es académica, no asesoría legal.

### 2.3 Aspectos éticos e impacto social, económico y ambiental

La ley marca el mínimo; la ética pregunta qué es correcto aunque la ley no lo prohíba. Cinco principios guían a quien diseña sistemas con IA (Floridi et al., 2018; Cavoukian, 2009):

- **Privacidad desde el diseño:** recolecta lo mínimo y procésalo cerca del origen. Por ejemplo, etiquetas en vez de imágenes.
- **Transparencia:** quien es observado o evaluado debe saberlo y entender cómo se decide.
- **Equidad:** el sistema no debe perjudicar más a unos que a otros. ¿Recuerdas la alpaca que el modelo no conocía?
- **Responsabilidad:** alguien debe responder si el sistema falla. ¿Quién responde si una helada no se avisa?
- **Beneficio y no daño:** el sistema debe mejorar la vida de quienes lo usan sin dañar a terceros.

**Tabla 3. Impacto de CONECTA**

| Dimensión | Impacto positivo | Impacto negativo | Medida |
|---|---|---|---|
| Social | Avisa a familias que pierden su cosecha por heladas. | Puede vigilar a vecinos que no consintieron. | Cámara orientada solo a la parcela, aviso visible y sin reconocimiento facial. |
| Económico | Reduce pérdidas en cultivos y ganado. | Una aseguradora podría encarecer el seguro de los más expuestos. | Datos de cada socio compartidos solo con su consentimiento informado. |
| Ambiental | Riega solo cuando hace falta. | Baterías y placas desechadas: residuos electrónicos. | Diseño reparable, baterías recargables y plan de recojo. |

*Nota.* Elaboración propia. Sobre residuos electrónicos, ver Forti et al. (2020).

**Pon a prueba la idea.** ¿Qué principio está en juego?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Privacidad|Transparencia|Equidad" data-resp="Privacidad"><div class="cx-enun">1. La cámara envía video completo a la nube cuando solo se necesita saber si entró un animal.</div><div class="cx-fb">Recolecta más de lo necesario: privacidad desde el diseño.</div></div>
<div class="cx-preg" data-ops="Privacidad|Transparencia|Equidad" data-resp="Equidad"><div class="cx-enun">2. El detector acierta con ovejas, pero no con alpacas, y las comunidades alpaqueras reciben peores alertas.</div><div class="cx-fb">El sistema funciona peor para un grupo: equidad.</div></div>
<div class="cx-preg" data-ops="Privacidad|Transparencia|Equidad" data-resp="Transparencia"><div class="cx-enun">3. Un productor recibe "seguro denegado" sin explicación de qué datos se usaron.</div><div class="cx-fb">No sabe cómo se decidió: transparencia.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Mesa redonda facilitada por el docente sobre las implicancias éticas y normativas del proyecto propio (Producto de la sesión en 1.4).

**Propósito de la actividad:** que tu equipo defienda su invención ante preguntas difíciles y salga con un diseño más responsable.

**Orientaciones metodológicas:** en equipo para los pasos 3.1 a 3.3. En el paso 3.4 se forman mesas de tres equipos: mientras uno presenta, los otros dos asumen roles (persona afectada, autoridad, cliente, ambientalista) y lo cuestionan.

**Actividades para realizar:**

- **3.1** Hacer el inventario de datos.
- **3.2** Construir la matriz normativa.
- **3.3** Evaluar el impacto.
- **3.4** Defender el proyecto en la mesa redonda.
- **3.5** Ajustar el diseño.

### 3.1 Hacer el inventario de datos

Lista **cada dato** que captura, guarda o publica tu prototipo:

**Tabla 4. Inventario de datos (ejemplo de CONECTA)**

| Dato | ¿Personal? | Finalidad | Dónde se guarda | Cuánto tiempo | Quién accede |
|---|---|---|---|---|---|
| Temperatura y humedad | No, salvo que se asocie al dueño | Alertar heladas | `SQLite` del historial | 3 años (para entrenar) | Equipo |
| Etiqueta de la cámara (`person`) | No identifica, si no hay imagen | Avisar intrusiones | Broker (último mensaje) | Hasta el siguiente aviso | Usuarios `web` |
| Nombre del dueño y ubicación | Sí | Contactar en una emergencia | Hoja de registro | Mientras sea socio | Coordinador |

*Nota.* Elaboración propia.

**Producto del paso:** la tabla completa de tu invención.

### 3.2 Construir la matriz normativa

Para cada norma de la Tabla 2, responde las preguntas de la segunda columna con tu invención y anota qué te falta cumplir.

**Producto del paso:** matriz con las tres normas y las tareas pendientes.

### 3.3 Evaluar el impacto

Completa una tabla como la Tabla 3, con al menos un impacto positivo, uno negativo y una medida por dimensión.

**Producto del paso:** tabla de impacto de tu invención.

### 3.4 Defender el proyecto en la mesa redonda

Cada equipo tiene 8 minutos: 2 para presentar su invención y su inventario de datos, y 6 para responder a los roles. Preguntas que el docente puede lanzar:

1. ¿Quién podría salir perjudicado por tu invención sin haberla elegido?
2. Si tu modelo se equivoca, ¿quién responde y cómo se entera la persona afectada?
3. ¿Qué dato podrías dejar de recolectar sin perder la función principal?
4. ¿Qué pasará con tus equipos cuando dejen de funcionar?

**Producto del paso:** acta de la mesa, con las tres observaciones más fuertes que recibió tu equipo.

### 3.5 Ajustar el diseño

Elige **dos** observaciones del acta y conviértelas en cambios del prototipo o del documento. Ejemplos con CONECTA: apagar el envío de cualquier imagen, borrar del historial las lecturas de más de 3 años, agregar un cartel de "zona monitoreada", o mostrar en el dashboard de qué datos sale cada predicción.

**Producto del paso:** los dos cambios aplicados, con su commit.

**Evidencia de aprendizaje:** inventario de datos, matriz normativa, tabla de impacto, acta de la mesa y commits de los dos cambios (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Redacta el documento técnico de patente de tu invención, con las asesorías del Programa Patenta o el feedback del docente. Parte de lo que escribiste en la S12 y la S13.

**Tabla 5. Partes del documento técnico de patente**

| Parte | Qué contiene | De dónde sale |
|---|---|---|
| Memoria descriptiva | Título, campo técnico, estado de la técnica, problema técnico, descripción de la invención, descripción de los dibujos y al menos un modo de realizarla. | S13 (inicio), S6 a S12 (cómo funciona). |
| Pliego de reivindicaciones | Una reivindicación independiente y sus dependientes, claras y respaldadas por la memoria. | S12, ajustadas tras el reporte de viabilidad. |
| Dibujos técnicos | Diagramas de bloques, esquemas de conexión y diagramas de flujo, con números de referencia. | Arquitectura y esquemas de las Unidades 1 y 2. |
| Resumen | Hasta unas 150 palabras: problema, solución y ventaja principal. | Todo lo anterior. |

*Nota.* Adaptado de la Comunidad Andina (2000). Verifica el formato exigido en la convocatoria vigente del Programa Patenta.

Agrega la **tabla de correspondencia** que se entrega en la S15: cada elemento de cada reivindicación, la figura y el número de referencia que lo muestran, y la evidencia física en el prototipo.

### 4.2 Propósito

Llegar a la evaluación de la Unidad 3 con el borrador completo del documento técnico y una invención que respeta la ley y a las personas.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S14_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un riesgo legal o ético que no habías visto antes de la mesa redonda.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué harías si un cliente te pidiera una función de tu invención que es legal pero que te parece injusta?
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
- El inventario de datos cubre todos los datos del prototipo, con finalidad y tiempo de conservación.
- La matriz normativa responde a las tres normas y la tabla de impacto, a las tres dimensiones.
- Los dos cambios de diseño están aplicados y tienen su commit.
- El documento técnico tiene sus cuatro partes y la tabla de correspondencia.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye el riesgo encontrado, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué datos de tu invención son personales y cuál es su base para tratarlos?
2. ¿Tu invención usa IA en una decisión que afecta derechos de personas? ¿Cómo lo controlas?
3. ¿Qué tendrías que hacer con el MTC antes de vender tu invención?

### 4.6 Rúbrica de evaluación

**Tabla 6. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Innovación y relevancia | 25 | La tabla de impacto muestra con evidencia el beneficio de la invención y mide sus impactos negativos con medidas concretas. | Impacto analizado con medidas generales. | Impacto descrito sin medidas. | Sin análisis de impacto. | |
| 2. Integración de seguridad | 25 | Inventario completo, matriz normativa y dos cambios de privacidad aplicados con commit. | Cumple con omisiones menores. | Inventario o matriz incompletos; sin cambios aplicados. | Sin inventario ni matriz. | |
| 3. Informe y presentación | 25 | Documento técnico con sus cuatro partes y la tabla de correspondencia; defensa sólida en la mesa. | Documento completo con fallas menores. | Documento incompleto. | Sin documento técnico. | |
| 4. Comprensión de la normativa y la ética* | 25 | Explica qué exige cada norma y los principios éticos con su propia invención. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** la protección de datos, la IA y la homologación alcanzan a todo sistema IoT; la ética pregunta lo que la ley no prohíbe; y el mejor momento para cuidar la privacidad y el ambiente es el diseño, no el final.

**Dinámica participativa:** "Semáforo": el docente lee funciones posibles de las invenciones del salón y cada estudiante levanta verde (adelante), ámbar (con condiciones) o rojo (no debe hacerse), y justifica.

**Metacognición:** ¿Qué decisión de diseño de tu invención cambiaste hoy y por qué no la habías visto antes?

**Proyección:** en la S15 sustentarás la aplicación funcional, el póster y el borrador del documento técnico de patente: el producto de la Unidad 3 y del curso.

## Bibliografía

- Cavoukian, A. (2009). *Privacy by design: The 7 foundational principles*. Information and Privacy Commissioner of Ontario.
- Comunidad Andina. (2000). *Decisión 486: Régimen común sobre propiedad industrial*.
- Decreto Supremo N.º 001-2006-MTC. (2006). Reglamento Específico de Homologación de Equipos y Aparatos de Telecomunicaciones. Ministerio de Transportes y Comunicaciones.
- Decreto Supremo N.º 016-2024-JUS. (2024). Reglamento de la Ley N.º 29733, Ley de Protección de Datos Personales. Ministerio de Justicia y Derechos Humanos.
- Decreto Supremo N.º 115-2025-PCM. (2025). Reglamento de la Ley N.º 31814, Ley que promueve el uso de la inteligencia artificial en favor del desarrollo económico y social del país. Presidencia del Consejo de Ministros.
- Floridi, L., Cowls, J., Beltrametti, M., Chatila, R., Chazerand, P., Dignum, V., Luetge, C., Madelin, R., Pagallo, U., Rossi, F., Schafer, B., Valcke, P. y Vayena, E. (2018). AI4People: An ethical framework for a good AI society. *Minds and Machines, 28*(4), 689-707. <https://doi.org/10.1007/s11023-018-9482-5>
- Forti, V., Baldé, C. P., Kuehr, R. y Bel, G. (2020). *The global e-waste monitor 2020*. United Nations University, International Telecommunication Union e International Solid Waste Association.
- Ley N.º 29733. (2011). Ley de Protección de Datos Personales. Congreso de la República del Perú.
- Ley N.º 31814. (2023). Ley que promueve el uso de la inteligencia artificial en favor del desarrollo económico y social del país. Congreso de la República del Perú.
