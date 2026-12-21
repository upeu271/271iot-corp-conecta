<p align="center">
  <img src="docs/assets/img/portada.svg" alt="CONECTA: un nodo ESP32 mide, el gateway publica por MQTT, la nube y la IA analizan y el celular recibe la alerta" width="100%" />
</p>

<h3 align="center">Aprende Internet de las Cosas construyendo una invención real:<br />del sensor a la nube y a la inteligencia artificial</h3>

<p align="center">Proyecto de referencia del curso <b>Electivo I: Conectividad de las Cosas</b> · Universidad Peruana Unión · 2027-1</p>

<p align="center">
  <img src="https://cdn.simpleicons.org/espressif/E7352C" alt="ESP32" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/arduino/00878F" alt="Arduino" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/mqtt/660066" alt="MQTT" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/python/3776AB" alt="Python" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/scikitlearn/F7931E" alt="scikit-learn" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/tensorflow/FF6F00" alt="TensorFlow.js" height="40" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ESP32-ESP--NOW_·_Wi--Fi_·_BLE-E7352C?style=flat-square&logo=espressif&logoColor=white" alt="ESP32" />
  <img src="https://img.shields.io/badge/MQTT-TLS_8883-660066?style=flat-square&logo=mqtt&logoColor=white" alt="MQTT con TLS" />
  <img src="https://img.shields.io/badge/Python-SQLite_·_scikit--learn-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/IA-borde_·_nube_·_visión-7E57C2?style=flat-square&logo=tensorflow&logoColor=white" alt="Inteligencia artificial" />
  <img src="https://img.shields.io/badge/Patente-Programa_Patenta-2E7D32?style=flat-square" alt="Programa Patenta" />
  <a href="https://github.com/upeu271/271iot-corp-conecta/actions/workflows/deploy.yml"><img src="https://github.com/upeu271/271iot-corp-conecta/actions/workflows/deploy.yml/badge.svg" alt="Publicación del sitio" /></a>
</p>

<p align="center">
  <a href="#qué-es-conecta">Qué es</a> &nbsp;·&nbsp;
  <a href="#cómo-funciona">Cómo funciona</a> &nbsp;·&nbsp;
  <a href="#recorrido-del-curso">Recorrido</a> &nbsp;·&nbsp;
  <a href="#kit-de-trabajo">Kit</a> &nbsp;·&nbsp;
  <a href="#para-los-equipos">Equipos</a> &nbsp;·&nbsp;
  <a href="https://upeu271.github.io/271iot-corp-conecta/"><b>Abrir el curso ↗</b></a>
</p>

---

## Qué es CONECTA

**CONECTA** es el proyecto con el que se aprende el curso: un sistema IoT completo que se construye **sesión a sesión**, con sensores, comunicación inalámbrica, nube, seguridad, actuadores e inteligencia artificial. Con él, cada equipo desarrolla su **propia invención** hasta postularla al Programa Patenta y redactar su documento técnico de patente.

El caso de ejemplo es la alerta temprana de heladas en el altiplano: medir la temperatura en la parcela, avisar antes al celular del productor y activar el riego aunque se caiga internet. Cada equipo lo reemplaza por el problema real que su invención resuelve.

<table>
  <tr>
    <td align="center" width="25%"><b>16</b><br /><sub>sesiones animadas e interactivas</sub></td>
    <td align="center" width="25%"><b>3</b><br /><sub>unidades: datos, red e inteligencia</sub></td>
    <td align="center" width="25%"><b>1 ESP32</b><br /><sub>por estudiante, en todas las clases</sub></td>
    <td align="center" width="25%"><b>1 invención</b><br /><sub>por equipo, postulada a patente</sub></td>
  </tr>
</table>

---

## Cómo funciona

```mermaid
flowchart LR
    N["🌡️ Nodo ESP32<br/>DHT22 · DS18B20"] -->|ESP-NOW| G["🧠 Gateway ESP32<br/>alerta, ventana y modelo"]
    G -->|al instante| B["🔔 Buzzer y 🚿 riego"]
    G -->|MQTT + TLS| M["🏰 Broker en la nube"]
    C["📷 Cámara con IA<br/>TensorFlow.js"] -->|solo etiquetas| M
    M --> W["📱 Dashboard web<br/>GitHub Pages"]
    M --> H["🗄️ Historial<br/>Python + SQLite"]
    H --> I["🔮 Modelo de IA<br/>scikit-learn"]
    I -->|predicción| M
```

| Capa | En CONECTA |
|---|---|
| Percepción y actuación | `ESP32` con `DHT22` y `DS18B20`; relé de riego, buzzer y cámara del celular |
| Red | ESP-NOW en la parcela; Wi-Fi y MQTT con TLS y credenciales por cliente hacia la nube |
| Procesamiento | Alerta, ventana deslizante y modelo en el gateway (borde); predicción e historial en la nube |
| Aplicación | `conecta-web`: lecturas, predicción, alertas, cámara, control del riego y latido |
| Gestión y seguridad | OTA, LWT, secretos fuera del código, inventario de datos y privacidad desde el diseño |

---

## Recorrido del curso

| Unidad | Sesiones | Producto |
|---|---|---|
| **I. Fundamentos de IoT** | [S1](https://upeu271.github.io/271iot-corp-conecta/sesiones/S01_Introduccion_IoT/) · [S2](https://upeu271.github.io/271iot-corp-conecta/sesiones/S02_Componentes_Fundamentales/) · [S3](https://upeu271.github.io/271iot-corp-conecta/sesiones/S03_Arquitectura_Referencia/) · [S4](https://upeu271.github.io/271iot-corp-conecta/sesiones/S04_Protocolos_Estandares/) · [S5](https://upeu271.github.io/271iot-corp-conecta/sesiones/S05_Evaluacion_Unidad_1/) | 🌡️ Datalogger con los sensores de la invención, dataset propio y reporte de antecedentes. |
| **II. Tecnologías y servicios** | [S6](https://upeu271.github.io/271iot-corp-conecta/sesiones/S06_Tecnologias_Inalambricas/) · [S7](https://upeu271.github.io/271iot-corp-conecta/sesiones/S07_Nube_Edge_Computing/) · [S8](https://upeu271.github.io/271iot-corp-conecta/sesiones/S08_Seguridad_IoT/) · [S9](https://upeu271.github.io/271iot-corp-conecta/sesiones/S09_Gestion_Dispositivos_Actuadores/) · [S10](https://upeu271.github.io/271iot-corp-conecta/sesiones/S10_Evaluacion_Unidad_2/) | 📡 Red de sensores y actuadores con visualización web y constancia de postulación al Programa Patenta. |
| **III. Aplicaciones y seguridad** | [S11](https://upeu271.github.io/271iot-corp-conecta/sesiones/S11_Analisis_Datos_Machine_Learning/) · [S12](https://upeu271.github.io/271iot-corp-conecta/sesiones/S12_Tiempo_Real_IA/) · [S13](https://upeu271.github.io/271iot-corp-conecta/sesiones/S13_Vision_Computadora/) · [S14](https://upeu271.github.io/271iot-corp-conecta/sesiones/S14_Normativa_Etica_Impacto/) · [S15](https://upeu271.github.io/271iot-corp-conecta/sesiones/S15_Evaluacion_Unidad_3/) · [S16](https://upeu271.github.io/271iot-corp-conecta/sesiones/S16_Continuacion_Evaluacion/) | 🧠 Aplicación con inteligencia artificial, póster de las jornadas y borrador del documento técnico de patente. |

Cada sesión trae un **caso interactivo** distinto (dos celulares, un mapa de alcance, una consola sin internet, un chat de alertas falsas, un reservorio que se vacía, un umbral que se desliza, un flujo de datos en vivo, una cámara que se equivoca, una mesa redonda), diagramas animados y una práctica guiada con la `ESP32`.

---

## Kit de trabajo

Cada estudiante trae **su propia `ESP32` y su kit** a todas las clases:

| Componente | Para qué |
|---|---|
| `ESP32 DevKit V1` y cable USB de datos | El corazón de cada práctica |
| `DHT22`, `DS18B20`, `BME280` y fotorresistencia | Temperatura, humedad, presión y luz |
| Pantalla `OLED SSD1306` y módulo `microSD` | Ver y guardar datos en el propio nodo |
| Relé de 1 canal, buzzer y servo `SG90` | Actuar y alertar |
| Protoboard, cables dupont, LED, resistencias, pulsador y potenciómetro | Montar sin soldar |

<sub>Lista completa en la <a href="https://upeu271.github.io/271iot-corp-conecta/sesiones/S01_Introduccion_IoT/">S1</a>.</sub>

---

## Para los equipos

1. **Tu repositorio:** créalo con el nombre que indica la [guía de la plantilla](PLANTILLA.md).
2. **Tu invención:** aplica cada sesión de CONECTA a tu propio problema; cambia los sensores, el actuador y la técnica de IA por los que tu invención necesita.
3. **Tus entregables:** sigue los productos de cada unidad: [U1](docs/proyecto-sello/u1-producto.md) · [U2](docs/proyecto-sello/u2-producto.md) · [U3](docs/proyecto-sello/u3-producto.md).

> 🔐 Nunca subas claves (`secretos.h`, contraseñas del broker o del Wi-Fi) ni datos personales al repositorio. El borrador de patente se entrega en PDF confidencial al docente.

<details>
<summary><b>Ver el sitio del curso en tu computadora</b></summary>
<br />

```powershell
git clone https://github.com/upeu271/271iot-corp-conecta.git
cd 271iot-corp-conecta
pip install mkdocs-material
mkdocs serve
```

Abre **http://127.0.0.1:8000**. Cada `git push` a `main` publica el sitio en GitHub Pages.

</details>

<details>
<summary><b>Estructura del repositorio</b></summary>
<br />

```text
.
|-- .github/workflows/      publica el sitio en GitHub Pages
|-- docs/
|   |-- index.md            página principal del curso
|   |-- silabo_*.md         sílabo 2027-1
|   |-- assets/             estilos, animaciones y portada
|   |-- proyecto-sello/     guía, brief, productos U1-U3 y matriz
|   `-- sesiones/           S1 a S16
|-- overrides/
`-- mkdocs.yml
```

</details>

---

<p align="center"><sub>Electivo I: Conectividad de las Cosas · Universidad Peruana Unión · 2027-1</sub></p>
