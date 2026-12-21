# Electivo I: Conectividad de las Cosas 2027-1

![CONECTA: un nodo ESP32 mide la helada, el gateway la publica por MQTT, la IA la predice y el celular recibe la alerta](assets/img/portada.svg)

**CONECTA** es una estación IoT de alerta temprana de heladas para el altiplano que se construye sesión a sesión con ESP32, sensores, MQTT, nube e inteligencia artificial. Es el ejemplo del curso: cada equipo aplica las mismas capacidades a su propia invención, con un prototipo funcional, su postulación al Programa Patenta del INDECOPI y el documento técnico de patente.

**Repositorio:** [upeu271/271iot-corp-conecta](https://github.com/upeu271/271iot-corp-conecta)

## Producto del curso

Producto del curso = Producto U3:

```text
Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
```

Resultado esperado del curso: Diseñar e implementar soluciones IoT utilizando diversos sensores, actuadores y protocolos de comunicación, aplicando estrategias de seguridad en sistemas IoT, garantizando la integridad y confidencialidad de los datos.

## Contenido

### U1: Fundamentos de Internet de las Cosas

Producto U1: Datalogger funcional con los sensores de la invención, dataset propio persistido en base de datos y reporte de búsqueda de antecedentes con la idea elegida.

Resultado esperado U1: Reconoce y analiza los componentes, dispositivos, protocolos y arquitecturas usados en el internet de las cosas, e identifica el espacio de novedad técnica disponible para una invención propia.

| Sesión | Tema (sílabo) | Módulo que se toca | Trabajo principal |
|---|---|---|---|
| [S1](sesiones/S01_Introduccion_IoT.md) | Introducción a IoT y contextualización | Proyecto completo | Reto del semestre, equipos, titularidad y confidencialidad |
| [S2](sesiones/S02_Componentes_Fundamentales.md) | Componentes y elementos fundamentales de IoT | `conecta-nodo` | Sensores a la ESP32 por buses; búsqueda en bases de patentes |
| [S3](sesiones/S03_Arquitectura_Referencia.md) | Arquitectura de referencia en IoT | `conecta-nodo`, `conecta-datalogger` | Cadena sensor, red y base de datos; ficha de problema técnico |
| [S4](sesiones/S04_Protocolos_Estandares.md) | Protocolos y estándares de comunicación | `conecta-datalogger` | Envío por MQTT y HTTP; espacio libre y elección de la idea |
| [S5](sesiones/S05_Evaluacion_Unidad_1.md) | Evaluación de la Unidad I | `conecta-datalogger` | Sustentación del datalogger y del reporte de antecedentes |

### U2: Tecnologías y servicios en Internet de las Cosas

Producto U2: Red de sensores y dispositivos con visualización web y postulación de la invención al Programa Patenta, con su constancia.

Resultado esperado U2: Identifica y aplica las tecnologías y protocolos de comunicación que permiten la interconexión de dispositivos IoT, así como gestionar el flujo de datos en redes heterogéneas, y formaliza la postulación de su invención al Programa Patenta.

| Sesión | Tema (sílabo) | Módulo que se toca | Trabajo principal |
|---|---|---|---|
| [S6](sesiones/S06_Tecnologias_Inalambricas.md) | Tecnologías inalámbricas para IoT | `conecta-red` | Enlaces Wi-Fi, BLE y ESP-NOW; descripción de la invención para postular |
| [S7](sesiones/S07_Nube_Edge_Computing.md) | Plataformas y servicios en la nube para IoT | `conecta-web` | Dashboard web; evidencia del prototipo y revisión cruzada |
| [S8](sesiones/S08_Seguridad_IoT.md) | Seguridad en IoT | `conecta-red` | Autenticación y cifrado; postulación al Programa Patenta |
| [S9](sesiones/S09_Gestion_Dispositivos_Actuadores.md) | Gestión de dispositivos y actuadores | `conecta-actuador` | Actualización OTA y control remoto de actuadores |
| [S10](sesiones/S10_Evaluacion_Unidad_2.md) | Evaluación de la Unidad II | `conecta-red`, `conecta-web` | Sustentación de la red de sensores y constancia de postulación |

### U3: Aplicaciones y seguridad en Internet de las Cosas

Producto U3: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.

Resultado esperado U3: Diseña e implementa soluciones IoT aplicables a contextos reales, considerando aspectos críticos de seguridad, gestión de datos y normativas éticas y legales.

| Sesión | Tema (sílabo) | Módulo que se toca | Trabajo principal |
|---|---|---|---|
| [S11](sesiones/S11_Analisis_Datos_Machine_Learning.md) | Análisis de datos y machine learning aplicados a IoT | `conecta-ia` | Modelo predictivo de heladas con el dataset propio |
| [S12](sesiones/S12_Tiempo_Real_IA.md) | Análisis de datos en tiempo real con IA | `conecta-ia` | Alertas en tiempo real con procesamiento en el borde |
| [S13](sesiones/S13_Vision_Computadora.md) | Visión por computadora integrada a IoT | `conecta-vision` | Detección con cámara; reporte de viabilidad |
| [S14](sesiones/S14_Normativa_Etica_Impacto.md) | Normativa, ética e impacto del IoT | Proyecto completo | Normativa aplicada al proyecto; redacción del documento técnico |
| [S15](sesiones/S15_Evaluacion_Unidad_3.md) | Evaluación de la Unidad III | Proyecto completo | Sustentación final, póster y borrador del documento técnico |
| [S16](sesiones/S16_Continuacion_Evaluacion.md) | Continuación de la evaluación de la Unidad III | Proyecto completo | Observaciones del jurado incorporadas y versión final |

## Ruta de la patente

```mermaid
flowchart LR
    A["U1: elegir la idea<br/>antecedentes y espacio libre"] --> B["U2: postular<br/>Programa Patenta"]
    B --> C["S13: reporte<br/>de viabilidad"]
    C --> D["U3: redactar<br/>documento técnico"]
    D --> E["Asesorías<br/>Programa Patenta"]
```

## Arquitectura de CONECTA

```mermaid
flowchart TB
    S["Sensores<br/>temperatura, humedad, radiación"] --> N["conecta-nodo<br/>ESP32"]
    N -->|ESP-NOW / Wi-Fi| G["Gateway"]
    G -->|MQTT / HTTP| B["Broker y API"]
    B --> D[("Base de datos")]
    D --> W["conecta-web<br/>dashboard"]
    D --> I["conecta-ia<br/>predicción de heladas"]
    I -->|alerta| A["conecta-actuador<br/>calefacción o riego"]
```

## Enlaces

- [Sílabo 2027-1](silabo_iot_2027_1.md)
- [Guía de Proyecto Sello](proyecto-sello/index.md)
