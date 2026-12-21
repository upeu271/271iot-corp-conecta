# Electivo I: Conectividad de las Cosas - Producto de Unidad 2

**Plantilla-ejemplo del producto.** La estructura es exigible; el contenido se adapta al dominio del equipo.

## Producto

**Red de sensores y dispositivos con visualización web y postulación de la invención al Programa Patenta, con su constancia.**

Construyen un modelo de IoT usando los protocolos de comunicación más adecuados al caso, el cual es visualizado en una aplicación web, y formalizan la postulación de la invención al Programa Patenta.

## 1. Componentes del producto

**Tabla 1. Componentes mínimos**

| Componente | Rol | Sesión |
|---|---|---|
| Nodos sensores (`ESP32` y sensores de la invención) | Miden y envían con la tecnología elegida para la distancia real. | S6 |
| Gateway (`ESP32`) | Recibe de los nodos, decide en el borde y publica en la nube. | S6, S7 |
| Broker privado en la nube (TLS y credenciales por cliente) | Reparte los mensajes solo a clientes autenticados. | S7, S8 |
| Actuador de la invención | Actúa con estado real, tiempo máximo y control automático. | S9 |
| Dashboard web publicado | Muestra datos, alertas, estado y latido; envía órdenes. | S7, S9 |
| Historial (`suscriptor.py` y base de datos) | Guarda los datos para la Unidad 3. | S4, S7 |
| Constancia de postulación al Programa Patenta | Formaliza la invención. | S8 |

**Figura 1. Producto de la unidad completo**

<div class="cx-figura cx-escalonado">
<div class="cx-pilas">
<div class="cx-pila">
<h4>Producto U2 de CONECTA, en capas</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:0"><b>Percepción y actuación</b>Nodos con <code>DHT22</code> y <code>DS18B20</code>; relé de la bomba de riego</div>
<div class="cx-capa cx-k2 cx-a" style="--i:1"><b>Red</b>ESP-NOW en la parcela; Wi-Fi y MQTT con TLS hacia la nube</div>
<div class="cx-capa cx-k3 cx-a" style="--i:2"><b>Procesamiento</b>Alerta e histéresis en el gateway (borde); broker privado; historial en <code>SQLite</code></div>
<div class="cx-capa cx-k4 cx-a" style="--i:3"><b>Aplicación</b><code>conecta-web</code> con datos, alertas, control y latido</div>
<div class="cx-capa cx-k5 cx-a" style="--i:4"><b>Gestión y seguridad</b>Credenciales por cliente, <code>secretos.h</code>, OTA y LWT</div>
</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Ejemplo del proyecto de referencia. Cada equipo reemplaza los componentes por los de su invención.</div>
</div>

### 1.1 Estructura de la documentación técnica

1. **Arquitectura y escenario de red:** diagrama en capas y mapa con distancias reales (S6).
2. **Componentes:** esquema de conexiones de nodos, gateway y actuador.
3. **Protocolos y tecnologías:** justificación con las mediciones propias (S4 y S6).
4. **Seguridad:** matriz de riesgos y medidas aplicadas (S8).
5. **Actuadores:** lógica de control y tabla de seguridad del actuador (S9).
6. **Puesta en marcha:** pasos para que otra persona reproduzca el sistema, incluido `secretos.ejemplo.h`.
7. **Registro de incidencias:** cada error real de la S6 a la S9, con síntoma, causa y solución.
8. **Postulación:** ficha enviada y constancia del Programa Patenta.

**Anexo confidencial**, solo en el PDF al docente: descripción completa de la invención y matriz de novedad.

## 2. Rúbrica de evaluación

<!-- Los criterios se copian carácter por carácter del sílabo; toda desviación se justifica en prosa. -->
**Tabla 2. Rúbrica de evaluación**

| Criterio | Peso | CE / Nivel | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Calificación obtenida |
|---|---:|---|---|---|---|---|---:|
| 1. Dominio técnico: correcta implementación y configuración de dispositivos y protocolos. | 20 | CE0XX-N{{N}} | Supera las cinco pruebas en vivo de la S10 con los componentes de la invención. | Supera cuatro pruebas. | Supera dos o tres pruebas. | Supera una o ninguna. | |
| 2. Documentación y soporte: elaboración de la documentación técnica y de la ficha de postulación que explican el funcionamiento y la integración de los componentes. | 20 | CE0XX-N{{N}} | Documentación con las ocho partes, reproducible por otra persona, y ficha de postulación enviada. | Ocho partes con omisiones menores. | Faltan partes o no es reproducible. | Sin documentación o sin ficha. | |
| 3. Resolución de problemas: capacidad para detectar y solucionar incidencias durante la puesta en marcha del sistema. | 20 | CE0XX-N{{N}} | Registro de incidencias con síntoma, causa y solución verificada; resuelve en vivo el caso de error. | Registro completo; resuelve con ayuda. | Registro incompleto. | Sin registro de incidencias. | |
| 4. Presentación de resultados: claridad en la exposición y defensa técnica del proyecto. | 20 | CE0XX-N{{N}} | Explica cada decisión con sus mediciones y responde con precisión. | Explica con imprecisiones menores. | Explica de forma general, sin datos. | No logra explicar el producto. | |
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
| Dominio técnico | Red en vivo: ESP-NOW, MQTT con TLS, alerta en el borde, actuador seguro y OTA. | S6, S7, S8, S9 |
| Documentación y soporte | Documentación técnica en ocho partes y ficha de postulación. | S6, S7, S8 |
| Resolución de problemas | Registro de incidencias y caso de error resuelto en la demo. | S6, S7, S8, S9 |
| Presentación de resultados | Exposición con mediciones propias y defensa individual. | S10 |
| Sustentación | Subaspectos de la Tabla 3. | S10 |

*Nota.* Criterios: sílabo, sección V (Unidad 2). Pesos (sílabo, sección VII): 30% en la evaluación del producto y 5% en la evaluación de sesiones.
