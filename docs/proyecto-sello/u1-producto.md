# Electivo I: Conectividad de las Cosas - Producto de Unidad 1

**Plantilla-ejemplo del producto.** La estructura es exigible; el contenido se adapta al dominio del equipo.

## Producto

**Datalogger funcional con los sensores de la invención, dataset propio persistido en base de datos y reporte de búsqueda de antecedentes con la idea elegida.**

Preparan un informe analítico del proceso de desarrollo y del producto realizado, con sus respectivas referencias a las fuentes consultadas, incluido el reporte de búsqueda de antecedentes en bases de patentes y la idea de invención elegida.

## 1. Componentes del producto

**Tabla 1. Componentes mínimos**

| Componente | Rol | Sesión |
|---|---|---|
| Nodo sensor (`ESP32` y sensores definitivos de la invención) | Mide las variables de la invención y las publica. | S2, S4 |
| Broker MQTT (`Mosquitto`) | Recibe y reparte los mensajes del nodo. | S4 |
| Datalogger (`suscriptor.py` y `SQLite`) | Guarda cada lectura con su hora de llegada. | S3, S4 |
| Dataset propio (CSV de 12 horas o más) | Evidencia de experimentación y base del modelo de IA (Unidad 3). | S3, S4 |
| Diagrama de arquitectura en cuatro capas | Ubica cada componente y su protocolo. | S3 |
| Tabla comparativa de protocolos | Justifica el protocolo con mediciones propias. | S4 |
| Reporte de búsqueda de antecedentes | Estado de la técnica e idea elegida. | S2, S3, S4 |

**Figura 1. Producto de la unidad completo**

<div class="cx-figura cx-escalonado">
<div class="cx-pilas">
<div class="cx-pila">
<h4>Producto U1 de CONECTA, en capas</h4>
<div class="cx-capa cx-k1 cx-a" style="--i:0"><b>Percepción</b><code>ESP32</code> con <code>DHT22</code> y <code>DS18B20</code></div>
<div class="cx-capa cx-k2 cx-a" style="--i:1"><b>Red</b>Wi-Fi y MQTT hacia <code>Mosquitto</code></div>
<div class="cx-capa cx-k3 cx-a" style="--i:2"><b>Procesamiento</b><code>suscriptor.py</code> y <code>SQLite</code> → dataset CSV</div>
<div class="cx-capa cx-k4 cx-a" style="--i:3"><b>Aplicación</b>Consulta <code>/api/lecturas</code> y gráfico del dataset</div>
</div>
</div>
<div class="cx-controles"><button class="cx-btn cx-sec" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Ejemplo del proyecto de referencia. Cada equipo reemplaza los componentes por los de su invención.</div>
</div>

### 1.1 Estructura del informe analítico

1. **Problema técnico:** la ficha de la S3, corregida.
2. **Arquitectura:** el diagrama en cuatro capas, con protocolos sobre las flechas.
3. **Componentes:** cada sensor con su rango, precisión e interfaz tomados de su hoja de datos.
4. **Protocolo:** tabla comparativa del equipo y justificación con las mediciones propias.
5. **Datalogger y dataset:** cómo se guardan los datos, cuántas horas se registraron y un gráfico de una variable, con su interpretación.
6. **Reporte de búsqueda de antecedentes:** bases consultadas, palabras clave, clasificación CIP (Clasificación Internacional de Patentes), fecha de búsqueda y tabla de quince documentos.
7. **Idea elegida:** descripción general, sin revelar lo que la hace nueva.
8. **Referencias** en APA 7.

**Anexo confidencial**, solo en el PDF al docente: matriz de novedad y acta de elección de la idea.

## 2. Rúbrica de evaluación

<!-- Los criterios se copian carácter por carácter del sílabo; toda desviación se justifica en prosa. -->
**Tabla 2. Rúbrica de evaluación**

| Criterio | Peso | CE / Nivel | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Calificación obtenida |
|---|---:|---|---|---|---|---|---:|
| 1. Claridad y precisión: el informe describe con claridad los conceptos teóricos y estructurales de IoT y delimita el problema técnico abordado. | 25 | CE0XX-N{{N}} | Arquitectura y componentes explicados con precisión; problema técnico medible y delimitado. | Explicación clara con omisiones menores. | Conceptos confusos o problema técnico vago. | No describe la arquitectura o no delimita el problema. | |
| 2. Rigor técnico: uso correcto de la terminología, de las referencias bibliográficas y de los documentos de patente consultados. | 25 | CE0XX-N{{N}} | Datalogger funciona en vivo con los sensores definitivos; dataset de 12 horas o más; quince antecedentes verificables y bien clasificados. | Datalogger funcional; dataset o antecedentes con datos incompletos. | Datalogger parcial o menos de diez antecedentes. | Sin datalogger funcional o antecedentes no verificables. | |
| 3. Creatividad y presentación: calidad en la redacción, organización del contenido y uso de recursos visuales. | 25 | CE0XX-N{{N}} | Informe bien redactado y ordenado, con diagramas, gráficos y tablas que explican por sí solos. | Informe ordenado con detalles menores. | Informe desordenado o con pocos recursos visuales. | Sin estructura o sin recursos visuales. | |
| 4. Sustentación | 25 | CG | Cumple los seis subaspectos de la Tabla 3. | Cumple cuatro o cinco. | Cumple dos o tres. | Cumple uno o ninguno. | |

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
| Claridad y precisión | Problema técnico, arquitectura en capas y componentes con sus hojas de datos. | S1, S2, S3 |
| Rigor técnico | Datalogger en vivo, dataset propio, mediciones de protocolos y quince antecedentes. | S2, S3, S4 |
| Creatividad y presentación | Informe analítico, diagramas, gráfico del dataset y tablas. | S3, S4 |
| Sustentación | Demo en vivo (Tabla 4 de la S5) y preguntas individuales. | S5 |

*Nota.* Criterios: sílabo, sección V (Unidad 1). Pesos (sílabo, sección VII): 15% en la evaluación del producto y 5% en la evaluación de sesiones.
