# Electivo I: Conectividad de las Cosas - Producto de Unidad 3

**Plantilla-ejemplo del producto.** La estructura es exigible; el contenido se adapta al dominio del equipo.

## Producto

**Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.**

El proyecto es sustentado evidenciando la construcción de una aplicación funcional de Internet de las Cosas, con una arquitectura adecuada al caso de aplicación, el póster presentado en las jornadas de investigación y el borrador de su documento técnico de patente. La versión final del documento se completa con las asesorías del Programa Patenta.

## 1. Componentes del producto

**Tabla 1. Componentes mínimos**

| Componente | Rol | Sesión |
|---|---|---|
| Red de sensores y actuadores de la Unidad 2 | Mide, comunica con seguridad y actúa. | S6-S9 |
| Modelo de IA con el dataset propio | Predice, clasifica o agrupa; supera una referencia simple con datos que no vio. | S11 |
| Procesamiento en tiempo real en el borde | Valida los datos y detecta el evento de la invención sin depender de internet. | S12 |
| Visión por computadora, si la invención la requiere | Detecta en imágenes lo que los sensores no ven, sin enviar las imágenes. | S13 |
| Dashboard web publicado | Integra lecturas, predicciones, eventos, detecciones, control y latido. | S7-S13 |
| Inventario de datos, matriz normativa y tabla de impacto | Demuestran el cumplimiento legal y el diseño responsable. | S14 |
| Póster de las jornadas de investigación | Comunica el problema, la solución y los resultados. | S15 |
| Borrador del documento técnico de patente | Memoria descriptiva, reivindicaciones, dibujos, resumen y tabla de correspondencia. | S11-S14 |

*Nota.* Según el sílabo, cada equipo implementa en profundidad solo la técnica de inteligencia que su invención requiere y sustenta por escrito por qué esa y no las restantes.

**Figura 1. Producto de la unidad completo**

<div class="cx-figura cx-escalonado">
<div class="cx-pilas">
<div class="cx-pila">
<h4>Producto final de CONECTA, en capas</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:0"><b>Percepción y actuación</b>Nodos con <code>DHT22</code> y <code>DS18B20</code>, cámara del celular y relé de riego</div>
<div class="cx-capa cx-k2 cx-a" style="--i:1"><b>Red</b>ESP-NOW en la parcela; MQTT con TLS y credenciales por cliente hacia la nube</div>
<div class="cx-capa cx-k3 cx-a" style="--i:2"><b>Procesamiento</b>Ventana y modelo en el gateway; detector en el celular; <code>predictor.py</code> e historial</div>
<div class="cx-capa cx-k4 cx-a" style="--i:3"><b>Aplicación</b><code>conecta-web</code> con lecturas, predicción, eventos, cámara, riego y latido</div>
<div class="cx-capa cx-k5 cx-a" style="--i:4"><b>Gestión, seguridad y normativa</b>OTA, LWT, secretos fuera del código, inventario de datos y privacidad desde el diseño</div>
</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Ejemplo del proyecto de referencia. Cada equipo reemplaza los componentes por los de su invención.</div>
</div>

### 1.1 Estructura de la documentación técnica

1. **Problema y solución:** problema real, usuarios y propuesta de valor.
2. **Arquitectura:** diagrama en capas actualizado y justificación de cada decisión.
3. **Inteligencia artificial:** dataset, técnica elegida frente a las alternativas, evaluación y error frente a la referencia (S11).
4. **Tiempo real:** evento, ventana, regla o modelo en el borde y prueba simulada (S12).
5. **Visión por computadora:** prueba de aciertos y límites, o la justificación de por qué la invención no la usa (S13).
6. **Seguridad, normativa e impacto:** matriz de riesgos (S8), inventario de datos, matriz normativa y tabla de impacto (S14).
7. **Puesta en marcha y registro de incidencias:** actualizados desde la Unidad 2.
8. **Póster:** versión presentada en las jornadas.

**Anexo confidencial**, solo en el PDF al docente: borrador del documento técnico de patente con la tabla de correspondencia entre reivindicaciones, figuras y evidencia física del prototipo.

## 2. Rúbrica de evaluación

<!-- Los criterios se copian carácter por carácter del sílabo; toda desviación se justifica en prosa. -->
**Tabla 2. Rúbrica de evaluación**

| Criterio | Peso | CE / Nivel | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Calificación obtenida |
|---|---:|---|---|---|---|---|---:|
| 1. Innovación y relevancia: pertinencia y originalidad de la solución propuesta en función del problema identificado. | 20 | CE0XX-N{{N}} | La solución responde a un problema real con evidencia propia y se distingue del estado de la técnica. | Solución pertinente con diferencias poco sustentadas. | Solución genérica o poco relacionada con el problema. | Sin problema identificado. | |
| 2. Integración de seguridad: aplicación de estrategias y protocolos de seguridad en la solución IoT. | 20 | CE0XX-N{{N}} | TLS y credenciales por cliente, secretos fuera del código, validación de datos y privacidad desde el diseño, todo demostrado en vivo. | Falta uno de los elementos. | Faltan dos o más. | Sin medidas de seguridad. | |
| 3. Calidad técnica y funcionalidad: funcionamiento correcto del prototipo y coherencia en la integración de todos los componentes. | 20 | CE0XX-N{{N}} | Supera las cinco pruebas en vivo de la S15 con un sistema integrado. | Supera cuatro pruebas. | Supera dos o tres. | Supera una o ninguna. | |
| 4. Informe y presentación: calidad del documento técnico, del póster de las jornadas de investigación, claridad en la exposición y capacidad de argumentación sobre las decisiones de diseño. | 20 | CE0XX-N{{N}} | Documento técnico completo con tabla de correspondencia, póster claro y decisiones defendidas con datos. | Documento y póster con omisiones menores. | Documento incompleto o póster poco claro. | Sin documento técnico o sin póster. | |
| 5. Sustentación | 20 | CG | Cumple los seis subaspectos de la Tabla 3. | Cumple cuatro o cinco. | Cumple dos o tres. | Cumple uno o ninguno. | |

Nota final = suma de (`Peso` / 100 × `Puntos de la calificación obtenida`) = ____ / 20.

**Tabla 3. Subaspectos de la sustentación**

| Subaspecto | Qué observa |
|---|---|
| 1. Aporte individual | Cada integrante demuestra lo que construyó. |
| 2. Comunicación y orden | Claridad, estructura, tiempo y lenguaje técnico. |
| 3. Presentación personal y actitud | Puntualidad, vestimenta adecuada, actitud profesional, honestidad y coherencia con los valores institucionales. |
| 4. Repositorio y estándares | Topics académicos, organización y commits ([guía](index.md)). |
| 5. MkDocs o equivalente | Documentación publicada, navegable y alineada. |
| 6. Pitch o demo ejecutiva | Introducción breve del producto y su avance. |

## 3. Trazabilidad

**Tabla 4. Del sílabo a la evidencia**

| Criterio del sílabo | Evidencia en el producto | Sesiones |
|---|---|---|
| Innovación y relevancia | Problema con datos propios, estado de la técnica, reivindicaciones y tabla de impacto. | S11, S12, S13, S14 |
| Integración de seguridad | Broker privado con TLS, validación en el borde, etiquetas en vez de imágenes, inventario de datos. | S8, S12, S13, S14 |
| Calidad técnica y funcionalidad | Aplicación integrada con IA y las cinco pruebas en vivo. | S11, S12, S13, S15 |
| Informe y presentación | Documentación técnica, póster y borrador del documento técnico de patente. | S14, S15 |
| Sustentación | Subaspectos de la Tabla 3. | S15, S16 |

*Nota.* Criterios: sílabo, sección V (Unidad 3). Pesos (sílabo, sección VII): 25% en la evaluación del producto y 10% en la evaluación de sesiones.
