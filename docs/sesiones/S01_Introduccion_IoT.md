# S1 - Introducción a IoT y contextualización

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Imagina a una familia productora de papa en una comunidad del altiplano. Una noche despejada de junio la temperatura cae por debajo de cero grados y, al amanecer, las hojas del cultivo están quemadas. La familia sabía que "podía helar", pero nadie le avisó *cuándo* ni *cuánto*, y no tuvo tiempo de proteger la chacra. El problema no es la falta de conocimiento sobre las heladas, sino la falta de **datos medidos en el propio campo, en el momento justo, que lleguen a quien debe actuar**.

Este semestre vas a resolver un problema de ese tipo: conectar el mundo físico (lo que pasa en una chacra, una casa, un aula o una fábrica) con sistemas que miden, transmiten, analizan y actúan. Y no solo vas a construir un prototipo: vas a convertirlo en una **invención propia** que tu equipo postulará al Programa Patenta.

### 1.2 Índice

1. Definición y evolución histórica del Internet de las Cosas.
2. Aplicaciones y tendencias actuales del Internet de las Cosas.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Explicar y ejemplificar** qué es el Internet de las Cosas (IoT, *Internet of Things*), cómo evolucionó y en qué sectores se aplica hoy, **y organizar** a tu equipo para el reto del semestre: una invención IoT propia, postulable al Programa Patenta del INDECOPI.

### 1.4 Producto de sesión

Al terminar la sesión, tu equipo tendrá:

- El **equipo conformado** (dos o tres integrantes) con roles asignados.
- El **repositorio del proyecto** creado en GitHub a partir de la plantilla del curso (`271iot-corp-<proyecto>`), con sus `topics`.
- El **acuerdo de titularidad y compromiso de confidencialidad** firmado por todos los integrantes.
- El **cuaderno de laboratorio fechado** abierto (`docs/cuaderno.md` en el repositorio y su versión en papel).
- Un **mapa IoT** del sistema de referencia `CONECTA`, que identifica sus elementos: sensores, `ESP32`, red, nube, aplicación y actuador.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lee la sumilla y el Anexo del sílabo (articulación con el Programa Patenta). Anota un problema de tu entorno que creas que podría resolverse midiendo algo. | Sílabo 2027-1; sitio del Programa Patenta (<https://www.patenta.pe>); Recomendación ITU-T Y.2060 (secciones 3 y 6). |
| Clase presencial | Exposición dialogada con el caso de las heladas, análisis del sistema `CONECTA` y trabajo en equipos para organizar el proyecto del semestre. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Revisión del mapa IoT y del acuerdo firmado al cierre de la clase; entrega del informe de la actividad autónoma. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la helada que nadie midió

En las zonas altoandinas del Perú, las heladas son un fenómeno recurrente entre mayo y agosto. El Servicio Nacional de Meteorología e Hidrología del Perú (SENAMHI) emite avisos meteorológicos regionales que anuncian descensos de temperatura; sin embargo, esos avisos cubren áreas amplias, mientras que la temperatura que realmente afecta al cultivo puede variar de una parcela a otra según la altitud, la pendiente o la cercanía a un río o a un lago.

Un productor que recibe un aviso general no sabe si su parcela, en particular, llegará a temperaturas dañinas esa noche. Si tuviera un pequeño dispositivo en su chacra que midiera temperatura y humedad cada pocos minutos, enviara esos datos a internet y le avisara al celular cuando la tendencia anuncia una helada, podría activar una medida de protección a tiempo (riego, cobertura o calefacción).

Ese dispositivo, la red que lo conecta, el servidor que guarda los datos, el modelo que predice y el aviso que llega al productor forman, juntos, **un sistema IoT**. En este curso lo llamamos `CONECTA` y lo construiremos sesión a sesión como ejemplo; tú harás lo mismo con tu propia invención.

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Qué objetos de tu casa o de tu entorno ya están "conectados" a internet? ¿Qué miden o qué controlan?

**Comprensión**

1. En el caso, ¿por qué un aviso regional no basta para proteger una parcela concreta? ¿Qué aporta medir en el mismo lugar?
2. Identifica en el caso qué parte *mide*, qué parte *transmite*, qué parte *decide* y qué parte *actúa*.

### 1.7 Ubicación en el curso

- Unidad: U1 - Fundamentos de Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Datalogger funcional con los sensores de la invención, dataset propio persistido en base de datos y reporte de búsqueda de antecedentes con la idea elegida.
- Avance del producto en esta sesión: equipo conformado, repositorio creado, titularidad y confidencialidad acordadas, cuaderno de laboratorio abierto y primera lista de problemas candidatos.

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    A["S1: reto, equipo<br/>y titularidad"] --> B["S2: sensores en la ESP32<br/>y búsqueda de patentes"] --> C["S3: cadena sensor, red<br/>y base de datos"] --> D["S4: MQTT y HTTP<br/>y elección de la idea"] --> E["S5: datalogger<br/>y reporte de antecedentes"]
    classDef done fill:#e8f5e9,stroke:#2e7d32,color:#111;
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class A today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Elementos de un sistema IoT en el proyecto CONECTA**

```mermaid
flowchart TB
    F["Mundo físico<br/>temperatura y humedad en la chacra"] --> S["Sensores"]
    S --> N["conecta-nodo<br/>microcontrolador ESP32"]
    N -->|red inalámbrica| G["Gateway o router"]
    G -->|internet| C["Nube<br/>servidor y base de datos"]
    C --> W["Aplicación<br/>dashboard y alertas"]
    C --> I["Análisis<br/>predicción de heladas"]
    I --> A["Actuador<br/>riego o calefacción"]
    A --> F
```

Lectura del diagrama: el sistema empieza y termina en el mundo físico. Los **sensores** convierten un fenómeno (la temperatura) en una señal; el **microcontrolador** la lee y la empaqueta; la **red** la lleva hasta internet; la **nube** la guarda y la procesa; la **aplicación** la muestra a las personas y el **análisis** decide si hay riesgo; finalmente, el **actuador** devuelve una acción al mundo físico. Hoy no programaremos nada de esto: aprenderás a reconocer cada pieza, porque durante el semestre construirás una por una.

### 2.2 Definición y evolución histórica del Internet de las Cosas

**Definición.** La Unión Internacional de Telecomunicaciones (UIT) define el IoT como una infraestructura global para la sociedad de la información que permite ofrecer servicios avanzados interconectando cosas, físicas y virtuales, mediante tecnologías de la información y la comunicación interoperables (ITU-T, 2012). En palabras simples: **objetos físicos que miden o actúan, conectados a una red, cuyos datos se usan para tomar decisiones sin que una persona tenga que intervenir en cada paso**.

Para que algo sea "IoT" deben estar presentes tres ideas:

**Tabla 3. Rasgos que definen un sistema IoT**

| Rasgo | Qué significa | Ejemplo en `CONECTA` |
|---|---|---|
| Percepción o acción física | El objeto mide una magnitud del mundo real o actúa sobre él. | Un sensor mide la temperatura del aire a nivel del cultivo. |
| Conectividad | El objeto se comunica con otros sistemas por una red. | La ESP32 envía la lectura por Wi-Fi o ESP-NOW. |
| Uso inteligente del dato | El dato se almacena, se analiza y genera una decisión o un servicio. | Si la tendencia anuncia una helada, se envía una alerta. |

*Nota.* Elaboración propia a partir de ITU-T (2012).

Un *smartphone* que solo navega por internet no es, por sí mismo, un sistema IoT; un termómetro digital que no se conecta a nada tampoco. El IoT aparece cuando **lo físico, la red y el dato** se juntan.

**Evolución histórica.** El IoT no nació de un día para otro; es la suma de varias tecnologías que maduraron en distintos momentos.

**Tabla 4. Hitos en la evolución del IoT**

| Año | Hito | Por qué importa |
|---|---|---|
| 1969 | Primera conexión de ARPANET, antecesora de internet. | Nace la idea de redes de computadoras que intercambian datos. |
| 1982 | En la Universidad Carnegie Mellon se conecta una máquina expendedora de bebidas a la red para consultar si tenía latas frías. | Es uno de los primeros "objetos conectados" documentados. |
| 1999 | Kevin Ashton usa la expresión *Internet of Things* en una presentación sobre etiquetas de identificación por radiofrecuencia (RFID) en la cadena de suministro. | Se pone nombre al concepto: que las cosas generen datos sin que una persona los digite. |
| 1998-2012 | Se estandariza y despliega el Protocolo de Internet versión 6 (IPv6). | Ofrece direcciones suficientes para conectar miles de millones de dispositivos. |
| 2008-2009 | Según Cisco, el número de dispositivos conectados supera al de personas en el planeta. | Se considera el "nacimiento" práctico del IoT. |
| 2012 | La UIT publica la Recomendación Y.2060 con una definición y un modelo de referencia del IoT. | El IoT se vuelve un campo con estándares formales. |
| 2016 en adelante | Microcontroladores baratos con Wi-Fi y Bluetooth integrados (como la ESP32), redes de bajo consumo (LoRaWAN, NB-IoT) y nubes con servicios IoT. | Cualquier estudiante puede construir un prototipo IoT con pocos recursos. |

*Nota.* Adaptado de Ashton (2009), Evans (2011) e ITU-T (2012).

**Ejemplo del proyecto.** `CONECTA` es posible gracias a esa evolución: hace veinte años, una estación de monitoreo en campo necesitaba equipos caros y un técnico que descargara los datos a mano. Hoy una ESP32 de bajo costo, un par de sensores y una conexión inalámbrica bastan para tener datos en tiempo real en el celular.

### 2.3 Aplicaciones y tendencias actuales del Internet de las Cosas

**Aplicaciones.** El IoT está presente en casi todos los sectores. Lo que cambia de uno a otro es *qué* se mide y *qué decisión* se toma con el dato.

**Tabla 5. Aplicaciones del IoT por sector**

| Sector | Qué se mide | Qué decisión se toma | Ejemplo |
|---|---|---|---|
| Agricultura | Temperatura, humedad del suelo, radiación. | Cuándo regar, cuándo proteger el cultivo. | Alerta de heladas, riego automático. |
| Hogar | Puertas, movimiento, consumo eléctrico. | Encender luces, avisar de una intrusión. | Domótica y vigilancia de viviendas. |
| Salud | Pulso, oxigenación, caídas. | Avisar a un familiar o a un centro de salud. | Monitoreo remoto de adultos mayores. |
| Ciudad | Tráfico, calidad del aire, nivel de contenedores. | Ajustar semáforos, programar rutas de recojo. | Ciudades inteligentes. |
| Industria | Vibración, temperatura de motores, consumo. | Programar un mantenimiento antes de una falla. | Mantenimiento predictivo (IoT industrial). |
| Medio ambiente | Nivel de ríos, calidad del agua. | Emitir una alerta temprana. | Monitoreo de cuencas y desbordes. |

*Nota.* Elaboración propia.

En la Universidad Peruana Unión ya se han desarrollado tesis con este enfoque, por ejemplo, sistemas domóticos para la vigilancia remota de viviendas (Mamani, 2019) y sistemas de control de accesos mediante IoT (Ccamerccoa, 2019).

**Tendencias actuales.** Las siguientes tendencias marcarán los temas del curso:

- **Inteligencia en el borde (*edge computing*) y TinyML:** el microcontrolador ya no solo mide; también analiza y decide sin esperar a la nube (lo verás en S7 y S12).
- **Redes de bajo consumo y largo alcance (LPWAN):** tecnologías como LoRaWAN y NB-IoT permiten nodos que funcionan meses con una batería y a kilómetros de distancia (S6).
- **IoT con inteligencia artificial:** modelos de aprendizaje automático que predicen eventos a partir de los datos de los sensores (S11 a S13).
- **Seguridad desde el diseño:** cada dispositivo conectado es una posible puerta de entrada para un atacante; la autenticación y el cifrado dejan de ser opcionales (S8).
- **Interoperabilidad y estándares:** iniciativas como el estándar Matter para el hogar buscan que dispositivos de distintas marcas hablen el mismo "idioma" (S4).
- **Regulación y ética:** las leyes de protección de datos personales y de inteligencia artificial alcanzan a los sistemas IoT (S14).

**Ejemplo del proyecto.** `CONECTA` combina varias tendencias: un nodo de bajo consumo en el campo, comunicación inalámbrica, nube, un modelo de inteligencia artificial que predice la helada y una alerta que llega al productor. Tu invención no tiene que ser sobre heladas, pero sí debe tener esa misma estructura: **medir, conectar, analizar y actuar**.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Organizar al equipo para el reto del semestre y analizar el sistema de referencia `CONECTA` (Producto de la sesión en 1.4).

**Propósito de la actividad:** que tu equipo arranque el semestre con las condiciones legales, técnicas y de organización que exige una invención postulable: quién es titular, qué se mantiene en reserva, dónde se registra cada avance y qué problema se quiere resolver.

**Orientaciones metodológicas:** se trabaja en equipos de dos o tres integrantes. El docente presenta el reto y cada paso; los equipos avanzan en paralelo y muestran su producto al final de cada paso antes de continuar.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Conformar el equipo y asignar roles.
- **3.3** Crear el repositorio del proyecto.
- **3.4** Firmar el acuerdo de titularidad y confidencialidad y abrir el cuaderno de laboratorio.
- **3.5** Elaborar el mapa IoT de `CONECTA` y listar problemas candidatos.

### 3.1 Verificar el punto de partida

Antes de empezar, cada integrante comprueba que tiene:

- Una cuenta de GitHub activa con foto de perfil o nombre real visible.
- Acceso al sitio del curso y al sílabo.
- Un cuaderno físico exclusivo para el curso (será el cuaderno de laboratorio).

**Producto del paso:** lista de verificación completa de cada integrante, anotada en la primera página del cuaderno.

### 3.2 Conformar el equipo y asignar roles

Formen equipos de dos o tres integrantes. Cada integrante asume un rol principal, sin dejar de participar en todo el proyecto:

**Tabla 6. Roles del equipo**

| Rol | Responsabilidad principal |
|---|---|
| Responsable de hardware | Sensores, microcontrolador, conexiones y montaje del prototipo. |
| Responsable de software y datos | Firmware, comunicación, base de datos y dashboard. |
| Responsable de documentación y patente | Cuaderno de laboratorio, búsqueda de antecedentes, ficha de postulación y documento técnico. |

En equipos de dos, un integrante asume dos roles.

**Producto del paso:** nombre provisional del proyecto y tabla de roles con los nombres de los integrantes.

### 3.3 Crear el repositorio del proyecto

1. Un integrante crea el repositorio en la organización del curso a partir de la plantilla, con el nombre `271iot-corp-<proyecto>` (por ejemplo, `271iot-corp-conecta`).
2. Invita a los demás integrantes como colaboradores.
3. Agrega los `topics` indicados en la Guía del Proyecto Sello (`semestre-2027-1`, `iot`, `tipo-ps`, `seccion-g<n>`, `grupo-<numero>-<nombre-proyecto>`, entre otros).
4. Cada integrante clona el repositorio y hace un primer *commit* con su nombre en la sección **Equipo** del `README.md`.

**Producto del paso:** repositorio creado, con un *commit* de cada integrante.

**Error frecuente:** el *commit* aparece con un usuario desconocido o sin foto. La causa es que `git config user.email` no coincide con el correo de tu cuenta de GitHub; corrígelo antes de seguir, porque los *commits* son parte de la evidencia de tu aporte individual.

### 3.4 Firmar el acuerdo de titularidad y confidencialidad y abrir el cuaderno de laboratorio

Una invención solo puede patentarse si **no se ha divulgado antes** de presentar la solicitud. Por eso, desde hoy:

- **Acuerdo de titularidad:** documento breve que indica quiénes son los inventores, en qué proporción participan y cómo se tomarán las decisiones sobre la invención. Lo firman todos los integrantes.
- **Compromiso de confidencialidad:** los detalles técnicos de la invención (en especial, lo que la hace novedosa) no se publican en redes sociales, ferias ni repositorios públicos hasta que el equipo y el docente lo indiquen. El repositorio público muestra el avance del curso, no el secreto de la invención.
- **Cuaderno de laboratorio:** cada página lleva fecha, firma de quien escribe y descripción de lo que se hizo, se probó o se decidió. No se arrancan hojas ni se borra; lo que está mal se tacha con una línea y se explica. Es la prueba de **cuándo** y **quién** tuvo cada idea.

**Producto del paso:** acuerdo firmado por todos y primera entrada fechada del cuaderno ("S1: conformación del equipo y reglas del proyecto").

**Error frecuente:** subir al repositorio público la descripción detallada de la idea. Si ocurre, avisa al docente de inmediato; la divulgación puede afectar la novedad de la invención.

### 3.5 Elaborar el mapa IoT de `CONECTA` y listar problemas candidatos

1. En una hoja, dibuja el sistema `CONECTA` siguiendo la Figura 2 y escribe en cada bloque qué hace y qué tecnología usaría.
2. Clasifica cada elemento según el rasgo IoT que cumple (Tabla 3): percepción o acción, conectividad o uso inteligente del dato.
3. En equipo, propongan **cinco problemas de su entorno** (hogar, campo, universidad, salud, ciudad) que podrían resolverse con el mismo esquema: medir, conectar, analizar y actuar. Para cada uno, indiquen qué se mediría y qué decisión se tomaría.

**Producto del paso:** mapa IoT de `CONECTA` y tabla de cinco problemas candidatos.

**Evidencia de aprendizaje:** fotografía del mapa IoT y del acuerdo firmado, enlace al repositorio con los *commits* de todos y la tabla de problemas candidatos (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Investiga cómo se está aplicando el IoT en el mundo real y relaciona esos casos con los problemas candidatos de tu equipo.

1. Busca **tres noticias o artículos actuales** (de 2024 en adelante) sobre implementaciones de IoT en sectores distintos. Para cada uno, completa: sector, problema que resuelve, qué mide, cómo se conecta, qué decisión se toma y fuente (en formato APA 7).
2. Elabora el mapa IoT de **uno** de tus tres casos, con la misma estructura de la Figura 2.
3. Revisa los cinco problemas candidatos de tu equipo y elige los **tres** con más potencial. Justifica tu elección en dos o tres líneas por problema.
4. Sube al repositorio el acuerdo firmado (escaneado) en una carpeta privada o entrégalo al docente, según se indique, y registra en el cuaderno de laboratorio la entrada de esta actividad.

### 4.2 Propósito

Que reconozcas los elementos de un sistema IoT en casos reales y empieces a delimitar el problema técnico que tu invención resolverá, con evidencia de que la idea nace de tu equipo.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S01_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
De los tres casos que investigaste, ¿cuál se parece más al problema que quiere resolver tu
equipo? ¿Qué elemento de ese sistema (sensor, red, nube, análisis o actuador) crees que será
el más difícil de construir en tu propio prototipo y por qué?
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
- Presenta tres casos de sectores distintos, de 2024 en adelante, con su fuente en APA 7.
- Incluye el mapa IoT de un caso con los seis elementos de la Figura 2 identificados.
- Presenta los tres problemas candidatos elegidos con su justificación.
- Muestra el enlace al repositorio del equipo con un *commit* propio.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué un termómetro digital que no se conecta a nada no es un sistema IoT? ¿Qué le faltaría para serlo?
2. En uno de tus casos investigados, señala qué elemento mide, cuál transmite, cuál decide y cuál actúa.
3. ¿Por qué tu equipo no debe publicar todavía los detalles de su idea en el repositorio público?

### 4.6 Rúbrica de evaluación

**Tabla 2. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Claridad y precisión | 25 | Describe los tres casos y el mapa IoT con todos sus elementos correctamente identificados y delimita con claridad los problemas candidatos. | Describe los casos y el mapa con uno o dos elementos imprecisos. | Describe los casos de forma general; el mapa omite varios elementos. | Descripción confusa o incompleta; no presenta el mapa. | |
| 2. Rigor técnico | 25 | Usa la terminología IoT con precisión y cita todas las fuentes en APA 7; las fuentes son actuales y confiables. | Terminología correcta con errores menores de cita. | Terminología imprecisa o fuentes sin formato. | Sin fuentes o con conceptos errados. | |
| 3. Creatividad y presentación | 25 | Informe ordenado, con capturas válidas (reloj y usuario), mapa claro y problemas candidatos originales y bien justificados. | Informe ordenado con detalles menores de presentación. | Informe desordenado o con capturas incompletas. | Informe sin estructura o sin capturas válidas. | |
| 4. Comprensión del concepto de IoT y del reto del semestre* | 25 | Responde las preguntas de defensa con seguridad y explica la importancia de la confidencialidad y del cuaderno de laboratorio. | Responde con errores menores. | Responde de forma parcial o memorística. | No logra responder. | |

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

**Resumen breve:** el IoT une tres cosas: objetos que miden o actúan, una red que los conecta y un uso inteligente del dato. Es el resultado de décadas de evolución (internet, RFID, IPv6, microcontroladores baratos) y hoy se aplica en agricultura, salud, hogar, industria y ciudades. Tu equipo ya tiene repositorio, roles, acuerdo de titularidad y cuaderno de laboratorio para empezar su invención.

**Dinámica participativa:** "Medir, conectar, decidir": cada equipo dice en voz alta uno de sus problemas candidatos en una sola frase con esa estructura (por ejemplo: "medir la humedad del suelo, enviarla por Wi-Fi y decidir cuándo regar").

**Metacognición:** ¿Qué parte del sistema IoT entiendes mejor hoy y cuál todavía te resulta abstracta?

**Proyección:** en la S2 abrirás la "caja" del nodo: conocerás los sensores, actuadores y microcontroladores, conectarás tu primer sensor a la ESP32 y aprenderás a buscar antecedentes en bases de patentes para saber si tu idea ya existe.

## Bibliografía

- Ashton, K. (2009, 22 de junio). That "Internet of Things" thing. *RFID Journal*. <https://www.rfidjournal.com/that-internet-of-things-thing>
- Ccamerccoa, V. (2019). *Implementación de un sistema automatizado para gestionar la seguridad de accesos en viviendas juliaqueñas mediante aplicativo móvil e internet de las cosas* [Tesis de pregrado, Universidad Peruana Unión].
- Evans, D. (2011). *The Internet of Things: How the next evolution of the Internet is changing everything*. Cisco Internet Business Solutions Group.
- ITU-T. (2012). *Recommendation Y.2060: Overview of the Internet of things*. International Telecommunication Union.
- Mamani, A. (2019). *Desarrollo de un sistema domótico controlado mediante dispositivos móviles para la vigilancia remota de viviendas familiares* [Tesis de pregrado, Universidad Peruana Unión].
- Pizarro, J. (2023). *Internet de las cosas IoT con ESP. Manual práctico*. Paraninfo.
