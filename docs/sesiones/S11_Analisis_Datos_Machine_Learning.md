# S11 - Análisis de datos y machine learning aplicados a IoT

*Por: {{AUTOR}} - 2027*

<!-- Guía de redacción: tuteo (Perú); cada sigla se expande la primera vez; la sesión es autocontenida
(no reemplaces figuras ni tablas por enlaces); toda figura y tabla lleva "**Figura N.** / **Tabla N.**" (APA 7)
con numeración continua; contenido adaptado de terceros lleva "*Nota.* Adaptado de...". -->

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Desde la Unidad 1 tu sistema guarda datos, pero hasta hoy solo los mostraba. Una regla fija como "avisa bajo 3 °C" la eligió una persona, y siempre se equivoca de alguna forma. Hoy harás que tus propios datos encuentren la regla: verás qué puede hacer la inteligencia artificial con datos de sensores y entrenarás tu primer modelo con el dataset de tu invención.

### 1.2 Índice

1. Técnicas de análisis de datos y fundamentos de inteligencia artificial.
2. Clasificación, regresión y clustering para interpretar y predecir datos de sensores.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Entrenar, evaluar e integrar** un modelo de aprendizaje automático sobre el dataset propio, **y justificar** la técnica elegida frente a las alternativas.

### 1.4 Producto de sesión

- `conecta-ml` versión 0.1: `entrenar.py` con un modelo de regresión de `scikit-learn` que predice la temperatura a 30 minutos, evaluado contra un pronóstico ingenuo.
- `predictor.py`: publica la predicción cada 10 minutos en el broker privado.
- `conecta-web` versión 0.4: muestra la predicción con su margen de error.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Lleva tu `conecta.db` con al menos 12 horas de datos (S4) y la laptop con Python 3.10 o superior. Instala `pip install pandas scikit-learn joblib paho-mqtt`. En HiveMQ Cloud crea la credencial `ml`. | Géron (2022), capítulos 1 y 2. |
| Clase presencial | Caso del umbral, panorama de la inteligencia artificial, las tres tareas, entrenamiento y publicación de la predicción. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa | Comparación del modelo con el pronóstico ingenuo; entrega del informe autónomo. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: ¿a qué temperatura avisar?

Durante 20 noches, una estación registró la temperatura a las 20:00 y si esa madrugada heló. El productor quiere una sola regla: "si a las 20:00 hace menos de X °C, avísame". Con una X alta se levanta muchas veces para nada; con una X baja, la helada lo sorprende. Mueve el umbral y busca la mejor X (Figura 1).

**Figura 1. Busca el umbral perfecto**

<div class="cx-figura cx-deslizador" data-puntos="3.0:1;3.6:1;4.2:1;4.8:1;5.5:1;6.1:1;6.8:1;4.0:1;3.2:0;3.8:0;4.5:0;5.2:0;5.8:0;6.5:0;7.0:0;7.6:0;8.2:0;8.8:0;9.4:0;5.0:0" data-etq1="❄ Noches con helada" data-etq0="Noches sin helada">
<div class="cx-pregunta">Avisar si a las 20:00 hace menos de <span class="cx-valor">4 °C</span></div>
<input type="range" min="2" max="10" step="0.5" value="4" aria-label="Umbral de temperatura">
<svg viewBox="0 0 640 160" role="img" aria-label="Noches con y sin helada ordenadas por la temperatura de las 20:00; la zona celeste es la zona de aviso"></svg>
<div class="cx-cuentas">
<div class="cx-vp"><b data-cuenta="vp">0</b>heladas avisadas</div>
<div class="cx-fp"><b data-cuenta="fp">0</b>falsas alarmas</div>
<div class="cx-fn"><b data-cuenta="fn">0</b>heladas sin aviso</div>
</div>
<div class="cx-nota"><i>Nota.</i> Datos ilustrativos, elaborados para explicar el tema.</div>
</div>

**Preguntas de análisis**

**Activación de conocimientos previos**

1. En la S7, ¿qué umbral usaba la alerta en el borde y quién lo eligió?

**Comprensión**

1. ¿Existe un umbral que deje cero falsas alarmas y cero heladas sin aviso? ¿Por qué?
2. ¿Qué otro dato de tus sensores ayudaría a separar las noches con helada de las noches sin helada?

### 1.7 Ubicación en el curso

- Unidad: U3 - Aplicaciones y seguridad en Internet de las Cosas.
- Producto del curso: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Producto de unidad: Aplicación funcional de IoT integrada a inteligencia artificial para el análisis de datos, póster de las jornadas de investigación y borrador del documento técnico de patente.
- Avance del producto en esta sesión: primer modelo entrenado con el dataset propio y su predicción en el dashboard; lectura guiada de un documento de patente.

**Figura 2. Roadmap del producto de la unidad**

<div class="cx-figura">
<div class="cx-roadmap">
<div class="cx-hito-r cx-hoy"><div class="cx-punto"><span>S11</span></div><div class="cx-txt"><b>Datos que predicen</b>Modelo con el dataset propio; partes de una patente.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S12</span></div><div class="cx-txt"><b>Tiempo real en el borde</b>Eventos detectados en la ESP32; reivindicaciones.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S13</span></div><div class="cx-txt"><b>Visión por computadora</b>Cámara que detecta; reporte de viabilidad.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S14</span></div><div class="cx-txt"><b>Normativa, ética e impacto</b>Mesa redonda; documento técnico completo.</div></div>
<div class="cx-hito-r"><div class="cx-punto"><span>S15</span></div><div class="cx-txt"><b>Aplicación funcional, póster y borrador de patente</b>Producto de la Unidad 3 y del curso.</div></div>
</div>
</div>

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 3. Dónde vive el modelo**

<div class="cx-figura cx-flujo">
<svg viewBox="0 0 840 230" role="img" aria-label="El historial en SQLite alimenta el entrenamiento; el predictor usa el modelo entrenado, publica en el broker y el dashboard lo muestra">
<path id="cx-s11-a" class="cx-ruta" d="M90,70 H300 V170 H540"/>
<path id="cx-s11-b" class="cx-ruta" d="M90,70 V170 H540 V70 H760"/>
<text class="cx-etq" x="195" y="58" font-size="13" text-anchor="middle">dataset</text>
<text class="cx-etq" x="420" y="160" font-size="13" text-anchor="middle">modelo.joblib</text>
<text class="cx-etq" x="650" y="58" font-size="13" text-anchor="middle">predicción</text>
<circle class="cx-paquete" r="7"><animateMotion dur="4s" repeatCount="indefinite"><mpath href="#cx-s11-a"/></animateMotion></circle>
<circle class="cx-paquete" r="6" style="fill:#2e7d32"><animateMotion dur="5s" repeatCount="indefinite" begin="-1s"><mpath href="#cx-s11-b"/></animateMotion></circle>
<g transform="translate(90,70)"><g class="cx-nodo" data-orden="1" data-tit="Historial (SQLite)" data-info="Las lecturas que guardó suscriptor.py desde la Unidad 1. Sin datos propios no hay modelo propio."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🗄️</text><text class="cx-tit" y="19" text-anchor="middle">Historial</text></g></g>
<g transform="translate(300,70)"><g class="cx-nodo" data-orden="2" data-tit="entrenar.py" data-info="Se ejecuta pocas veces, cuando hay datos nuevos. Aprende de las noches pasadas y guarda el modelo en un archivo."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🎓</text><text class="cx-tit" y="19" text-anchor="middle">Entrenar</text></g></g>
<g transform="translate(540,170)"><g class="cx-nodo" data-orden="3" data-tit="predictor.py" data-info="Cada 10 minutos lee los últimos datos, le pregunta al modelo cuánto hará en 30 minutos y lo publica."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🔮</text><text class="cx-tit" y="19" text-anchor="middle">Predecir</text></g></g>
<g transform="translate(540,70)"><g class="cx-nodo" data-orden="4" data-tit="Broker privado" data-info="Recibe la predicción de la credencial ml, con TLS, como todo desde la S8."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">🏰</text><text class="cx-tit" y="19" text-anchor="middle">Broker</text></g></g>
<g transform="translate(760,70)"><g class="cx-nodo" data-orden="5" data-tit="conecta-web v0.4" data-info="Muestra la predicción junto a su margen de error: un número sin margen engaña."><rect x="-60" y="-28" width="120" height="56"/><text class="cx-ico" y="-3" text-anchor="middle">📊</text><text class="cx-tit" y="19" text-anchor="middle">Dashboard</text></g></g>
</svg>
<div class="cx-leyenda">Entrenar se hace pocas veces; predecir, siempre. Pulsa <b>▶ Reproducir recorrido</b> o haz clic en un bloque.</div>
<div class="cx-controles"><button class="cx-btn" data-cx="auto">▶ Reproducir recorrido</button><button class="cx-btn cx-sec" data-cx="siguiente">Siguiente paso →</button></div>
</div>

Lectura del diagrama: el modelo es un archivo que se aprende de los datos guardados y luego se usa con los datos nuevos. Entrenar y predecir son dos programas distintos.

### 2.2 Técnicas de análisis de datos y fundamentos de inteligencia artificial

Antes de cualquier modelo, el análisis de datos sigue siempre el mismo orden:

1. **Limpiar:** quitar lecturas imposibles (`-127 °C`), huecos y duplicados.
2. **Explorar:** graficar y calcular mínimos, máximos y promedios por hora. Muchas preguntas se responden aquí.
3. **Preparar:** convertir las lecturas en **variables de entrada** (*features*): la temperatura de ahora, la de hace 10 y 20 minutos, la humedad.
4. **Modelar y evaluar:** entrenar con una parte de los datos y medir el error con otra que el modelo **no vio**.

La **inteligencia artificial** (IA) busca que una máquina realice tareas que requieren inteligencia. El **aprendizaje automático** (*machine learning*, ML) es la parte de la IA en la que la regla no la escribe una persona: el modelo la **aprende de ejemplos**. En la Figura 1, la regla era una sola línea vertical. Con un segundo dato, la humedad, aparece una línea que sí separa las noches (Figura 4). Eso es lo que un modelo encuentra por sí solo.

**Figura 4. Con dos variables, una línea separa las noches**

<div class="cx-figura cx-helada" data-duracion="3">
<svg viewBox="0 0 620 285" role="img" aria-label="Diagrama de dispersión de temperatura a las 20:00 y humedad; las noches con helada quedan abajo a la izquierda, separadas por una línea de las noches sin helada">
<line class="cx-eje" x1="60" y1="245" x2="590" y2="245"/><line class="cx-eje" x1="60" y1="40" x2="60" y2="245"/>
<text class="cx-etq" x="60" y="262" text-anchor="middle">2 °C</text><text class="cx-etq" x="320" y="262" text-anchor="middle">6 °C</text><text class="cx-etq" x="580" y="262" text-anchor="middle">10 °C</text>
<text class="cx-etq" x="320" y="280" text-anchor="middle">temperatura a las 20:00</text>
<text class="cx-etq" x="54" y="231" text-anchor="end">20 %</text><text class="cx-etq" x="54" y="179" text-anchor="end">40 %</text><text class="cx-etq" x="54" y="127" text-anchor="end">60 %</text><text class="cx-etq" x="54" y="75" text-anchor="end">80 %</text>
<text class="cx-etq" x="66" y="40">humedad</text>
<path class="cx-curva cx-b" d="M60,133 L580,196"/>
<g fill="#1565c0" stroke="#fff" stroke-width="2"><circle cx="125" cy="188" r="7"/><circle cx="164" cy="175" r="7"/><circle cx="203" cy="201" r="7"/><circle cx="242" cy="206" r="7"/><circle cx="287" cy="214" r="7"/><circle cx="326" cy="222" r="7"/><circle cx="372" cy="227" r="7"/><circle cx="190" cy="162" r="7"/></g>
<g fill="#b0bec5" stroke="#fff" stroke-width="2"><circle cx="138" cy="71" r="7"/><circle cx="177" cy="84" r="7"/><circle cx="222" cy="97" r="7"/><circle cx="268" cy="110" r="7"/><circle cx="307" cy="92" r="7"/><circle cx="352" cy="123" r="7"/><circle cx="385" cy="136" r="7"/><circle cx="424" cy="149" r="7"/><circle cx="463" cy="162" r="7"/><circle cx="502" cy="128" r="7"/><circle cx="541" cy="175" r="7"/><circle cx="255" cy="58" r="7"/></g>
<g class="cx-marca" data-t="1"><text x="440" y="222" font-size="13" font-weight="700">frontera aprendida</text></g>
</svg>
<div class="cx-chips"><span class="cx-chip cx-b">Frontera del modelo</span><span>🔵 con helada · ⚪ sin helada</span></div>
<div class="cx-controles"><button class="cx-btn" data-cx="repetir">↻ Repetir</button></div>
<div class="cx-nota"><i>Nota.</i> Las mismas 20 noches de la Figura 1, ahora con su humedad. Datos ilustrativos.</div>
</div>

### 2.3 Clasificación, regresión y clustering para interpretar y predecir datos de sensores

Hay tres tareas básicas. Elige una para verla (Figura 5).

**Figura 5. Las tres tareas del aprendizaje automático**

<div class="cx-figura cx-selector" data-inicial="cla">
<div class="cx-controles" style="margin-top:0"><button class="cx-btn" data-sel="cla">Clasificación</button><button class="cx-btn" data-sel="reg">Regresión</button><button class="cx-btn" data-sel="clu">Clustering</button></div>
<svg viewBox="0 0 620 200" role="img" aria-label="Ejemplos gráficos de clasificación, regresión y clustering">
<line x1="40" y1="180" x2="600" y2="180" stroke="#90a4ae"/><line x1="40" y1="20" x2="40" y2="180" stroke="#90a4ae"/>
<g data-ver="cla"><g fill="#1565c0"><circle cx="100" cy="150" r="7"/><circle cx="140" cy="135" r="7"/><circle cx="120" cy="165" r="7"/><circle cx="180" cy="155" r="7"/><circle cx="160" cy="120" r="7"/></g><g fill="#b0bec5"><circle cx="380" cy="60" r="7"/><circle cx="430" cy="90" r="7"/><circle cx="470" cy="50" r="7"/><circle cx="520" cy="80" r="7"/><circle cx="330" cy="80" r="7"/></g><line x1="160" y1="30" x2="400" y2="180" stroke="#f9a825" stroke-width="3" stroke-dasharray="6 4"/><text x="440" y="150" font-size="13" font-weight="700">¿helada sí o no?</text></g>
<g data-ver="reg"><g fill="#c62828"><circle cx="80" cy="50" r="6"/><circle cx="140" cy="70" r="6"/><circle cx="200" cy="80" r="6"/><circle cx="260" cy="105" r="6"/><circle cx="320" cy="115" r="6"/><circle cx="380" cy="138" r="6"/></g><line x1="60" y1="45" x2="520" y2="170" stroke="#1565c0" stroke-width="3"/><circle cx="480" cy="159" r="9" fill="#f9a825" stroke="#111" stroke-width="2"/><text x="330" y="40" font-size="13" font-weight="700">¿cuántos °C a las 05:00?</text></g>
<g data-ver="clu"><g fill="#2e7d32"><circle cx="110" cy="60" r="6"/><circle cx="135" cy="75" r="6"/><circle cx="100" cy="85" r="6"/><circle cx="130" cy="50" r="6"/></g><g fill="#6a1b9a"><circle cx="300" cy="140" r="6"/><circle cx="330" cy="150" r="6"/><circle cx="310" cy="160" r="6"/><circle cx="345" cy="130" r="6"/></g><g fill="#ef6c00"><circle cx="500" cy="70" r="6"/><circle cx="520" cy="95" r="6"/><circle cx="480" cy="90" r="6"/><circle cx="530" cy="65" r="6"/></g><g fill="none" stroke="#90a4ae" stroke-dasharray="4 4"><circle cx="118" cy="68" r="38"/><circle cx="322" cy="145" r="38"/><circle cx="507" cy="80" r="38"/></g><text x="200" y="40" font-size="13" font-weight="700">¿qué tipos de noche hay?</text></g>
</svg>
<div class="cx-info" data-ver="cla"><b>Clasificación:</b> predice una <b>categoría</b>. Aprende de ejemplos que traen su respuesta (aprendizaje supervisado). En CONECTA: "esta noche helará: sí o no". Modelos típicos: regresión logística, árbol de decisión.</div>
<div class="cx-info" data-ver="reg"><b>Regresión:</b> predice un <b>número</b>. También es supervisada. En CONECTA: "en 30 minutos habrá 1,8 °C". Modelos típicos: regresión lineal, bosque aleatorio.</div>
<div class="cx-info" data-ver="clu"><b>Clustering (agrupamiento):</b> encuentra <b>grupos parecidos</b> sin que nadie dé las respuestas (aprendizaje no supervisado). En CONECTA: descubrir que hay noches "despejadas y secas", "nubladas" y "con viento". Modelo típico: k-medias.</div>
<div class="cx-nota"><i>Nota.</i> Adaptado de Géron (2022).</div>
</div>

**Cómo saber si un modelo sirve.** Hoy aplicarás tres reglas:

- **Separa en el tiempo:** entrena con las primeras horas y prueba con las últimas. Si mezclas al azar, el modelo "ve el futuro" y su error parece menor de lo que es.
- **Compara con lo ingenuo:** el pronóstico "dentro de 30 minutos hará lo mismo que ahora" es gratis. Si tu modelo no lo supera, no sirve.
- **Reporta el error en unidades reales:** el **MAE** (*mean absolute error*, error absoluto medio) dice cuántos grados se equivoca en promedio.

**Pon a prueba la idea.** ¿Qué tarea es?

<div class="cx-quiz">
<div class="cx-preg" data-ops="Clasificación|Regresión|Clustering" data-resp="Regresión"><div class="cx-enun">1. Estimar cuántos litros de agua quedarán mañana en el reservorio.</div><div class="cx-fb">Predice un número: regresión.</div></div>
<div class="cx-preg" data-ops="Clasificación|Regresión|Clustering" data-resp="Clasificación"><div class="cx-enun">2. Decidir si una lectura del sensor es una falla del equipo o un dato real.</div><div class="cx-fb">Predice una categoría (falla o real): clasificación.</div></div>
<div class="cx-preg" data-ops="Clasificación|Regresión|Clustering" data-resp="Clustering"><div class="cx-enun">3. Descubrir patrones de consumo de energía de 50 nodos, sin etiquetas.</div><div class="cx-fb">Sin respuestas conocidas, se buscan grupos: clustering.</div></div>
<div class="cx-preg" data-ops="Sí|No" data-resp="No"><div class="cx-enun">4. Un modelo tiene un MAE de 0,6 °C y el pronóstico ingenuo, de 0,5 °C. ¿Sirve?</div><div class="cx-fb">Es peor que no hacer nada: no sirve.</div></div>
<div class="cx-marcador"></div>
</div>

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** Entrenar un modelo de regresión con el dataset propio, compararlo con el pronóstico ingenuo y mostrar su predicción en el dashboard (Producto de la sesión en 1.4).

**Propósito de la actividad:** que la inteligencia artificial de tu invención se apoye en tus datos y en una evaluación honesta, no en una demostración bonita.

**Orientaciones metodológicas:** en equipo. Un integrante prepara el dataset, otro entrena y evalúa, y el tercero integra la predicción al dashboard. En clase todos siguen el ejemplo de CONECTA; en la actividad autónoma cada equipo aplica la técnica que su invención necesita.

**Actividades para realizar:**

- **3.1** Verificar el punto de partida.
- **3.2** Limpiar y explorar el dataset.
- **3.3** Entrenar y comparar con el pronóstico ingenuo.
- **3.4** Publicar la predicción.
- **3.5** Mostrar la predicción en el dashboard.

### 3.1 Verificar el punto de partida

- `conecta.db` tiene al menos 12 horas continuas en la tabla `lecturas` (S4). Si tu equipo no las tiene, usa hoy la base de otro equipo y completa la tuya para la actividad autónoma.
- Las librerías se importan sin error: `python -c "import pandas, sklearn, joblib, paho.mqtt"`.
- La credencial `ml` existe en HiveMQ Cloud, con permiso para publicar en `<prefijo>/conecta-ml/#`.

**Producto del paso:** los tres requisitos cumplidos.

### 3.2 Limpiar y explorar el dataset

Crea `rasgos.py`. Lo usarán los dos programas, para que entrenar y predecir preparen los datos **igual**:

```python title="rasgos.py"
import sqlite3
import pandas as pd

NODO = "conecta-nodo"        # el nombre de tu nodo en la tabla lecturas

def serie(bd="conecta.db"):
    with sqlite3.connect(bd) as con:
        df = pd.read_sql("SELECT recibido_en, temperatura, humedad FROM lecturas WHERE nodo = ?",
                         con, params=(NODO,), parse_dates=["recibido_en"])
    df = df[df.temperatura.between(-40, 60)]                      # limpiar: fuera lecturas imposibles
    return df.set_index("recibido_en").resample("10min").mean().interpolate(limit=3)

def rasgos(s):                                                    # preparar: variables de entrada
    return pd.DataFrame({"t": s.temperatura,
                         "t_10": s.temperatura.shift(1),          # hace 10 min
                         "t_20": s.temperatura.shift(2),          # hace 20 min
                         "h": s.humedad})
```

Explora en una consola de Python:

```python
from rasgos import serie
s = serie()
print(s.describe())                                          # cuántos datos, mínimo, máximo, promedio
print(s.temperatura.groupby(s.index.hour).mean().round(1))   # temperatura promedio por hora
```

**Producto del paso:** captura del resumen y respuesta a: ¿a qué hora hace más frío en tu dataset?

**Error frecuente:** `describe()` muestra `count` en 0 para todo. El valor de `NODO` no coincide con el de la tabla: revísalo con `SELECT DISTINCT nodo FROM lecturas`.

### 3.3 Entrenar y comparar con el pronóstico ingenuo

```python title="entrenar.py"
import joblib
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from rasgos import serie, rasgos

PASOS = 3                                        # 3 × 10 min = predecir a 30 min
X = ["t", "t_10", "t_20", "h"]

s = serie()
datos = rasgos(s).assign(y=s.temperatura.shift(-PASOS)).dropna()
corte = int(len(datos) * 0.7)                    # 70 % para entrenar, EN ORDEN DE TIEMPO
ent, pru = datos.iloc[:corte], datos.iloc[corte:]

modelo = LinearRegression().fit(ent[X], ent.y)
mae = mean_absolute_error(pru.y, modelo.predict(pru[X]))
ingenuo = mean_absolute_error(pru.y, pru.t)      # "en 30 min hará lo mismo que ahora"

print(f"Datos: {len(datos)} · MAE modelo: {mae:.2f} °C · MAE ingenuo: {ingenuo:.2f} °C")
print("Pesos:", {x: round(float(w), 3) for x, w in zip(X, modelo.coef_)})
joblib.dump({"modelo": modelo, "mae": round(mae, 2)}, "modelo.joblib")
```

```text title="Salida de ejemplo (tus números serán otros)"
Datos: 64 · MAE modelo: 0.31 °C · MAE ingenuo: 0.48 °C
Pesos: {'t': 1.62, 't_10': -0.71, 't_20': 0.05, 'h': -0.004}
```

Lee los pesos: un peso alto en `t` y negativo en `t_10` significa que el modelo usa la **tendencia**, es decir, cuánto bajó la temperatura en los últimos 10 minutos.

**Producto del paso:** captura con los dos MAE y una frase: ¿el modelo supera al pronóstico ingenuo?

**Error frecuente:** `Datos: 0` o `Found array with 0 sample(s)`. Tu nodo no mide humedad (`DS18B20`) y `dropna()` borró todo: quita `"h"` de `X` y de `rasgos()`.

### 3.4 Publicar la predicción

```python title="predictor.py"
import os, json, time, joblib
import paho.mqtt.client as mqtt
from rasgos import serie, rasgos

PREFIJO = "upeu271/equipo07"
BROKER = "abc123.s1.eu.hivemq.cloud"
m = joblib.load("modelo.joblib")

cli = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
cli.username_pw_set("ml", os.environ["MQTT_CLAVE_ML"])   # la clave no va en el código (S8)
cli.tls_set()
cli.connect(BROKER, 8883)
cli.loop_start()

while True:
    x = rasgos(serie()).dropna().tail(1)                  # el último instante con todos los datos
    t30 = float(m["modelo"].predict(x)[0])
    msg = {"t30": round(t30, 1), "mae": m["mae"], "base": x.index[-1].strftime("%H:%M")}
    cli.publish(f"{PREFIJO}/conecta-ml/prediccion", json.dumps(msg), qos=1, retain=True)
    print("Publicado:", msg)
    time.sleep(600)
```

Ejecútalo con la clave en una variable de entorno:

```powershell
$env:MQTT_CLAVE_ML = "clave-de-ml"; python predictor.py
```

**Producto del paso:** la terminal muestra `Publicado: {'t30': ..., 'mae': ..., 'base': ...}`.

### 3.5 Mostrar la predicción en el dashboard

```html title="index.html (agregados a la v0.3)"
<p id="prediccion">Predicción: esperando…</p>
```

```javascript
// dentro de cliente.on("connect", ...):
cliente.subscribe(PREFIJO + "/conecta-ml/prediccion");

// al inicio de cliente.on("message", ...):
if (topic === PREFIJO + "/conecta-ml/prediccion") {
  const p = JSON.parse(texto);
  document.getElementById("prediccion").textContent =
    `En 30 min: ${p.t30} °C (± ${p.mae} °C) · con el dato de las ${p.base}`;
  return;
}
```

**Producto del paso:** el dashboard publicado muestra la predicción con su margen.

**Evidencia de aprendizaje:** capturas de la comparación de los MAE, de `predictor.py` publicando y del dashboard con la predicción (refleja el 1.4).

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

1. **La técnica de tu invención:** aplica a tu dataset la técnica que tu invención necesita (clasificación, regresión o clustering), evalúala con separación en el tiempo y compárala con una referencia simple.
2. **Justificación escrita:** en media página, explica por qué elegiste esa técnica y no las otras dos, qué variables usaste y qué error obtuviste frente a la referencia.
3. **Lectura guiada de una patente:** busca en Google Patents o en el buscador de patentes del Indecopi (Instituto Nacional de Defensa de la Competencia y de la Protección de la Propiedad Intelectual) una patente cercana a tu invención. Identifica en ella el título, el resumen, el campo técnico, el estado de la técnica, el problema técnico, la descripción de la invención, la descripción de los dibujos, las reivindicaciones y los dibujos. Copia su primera reivindicación y explica con tus palabras qué protege.

### 4.2 Propósito

Que la inteligencia de tu invención esté justificada con datos propios, y que conozcas la estructura del documento que redactarás en las próximas sesiones.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de curso del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S11_Equipo##_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿En qué situación real tu modelo se equivocaría más, y qué dato te falta medir para corregirlo?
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
- El modelo usa el dataset propio, se evalúa con separación en el tiempo y se compara con una referencia simple.
- La justificación compara la técnica elegida con las otras dos.
- La lectura de la patente identifica sus partes y explica la primera reivindicación.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué no se mezclan los datos al azar antes de separar entrenamiento y prueba?
2. ¿Qué es el pronóstico ingenuo y por qué tu modelo debe superarlo?
3. ¿Qué tarea resuelve tu invención: clasificación, regresión o clustering? ¿Por qué?

### 4.6 Rúbrica de evaluación

**Tabla 2. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Innovación y relevancia | 25 | La técnica responde al problema de la invención y se justifica con datos frente a las otras dos. | Técnica pertinente con justificación general. | Técnica elegida sin justificar. | Técnica sin relación con el problema. | |
| 2. Calidad técnica y funcionalidad | 25 | Modelo con dataset propio, separación temporal, referencia superada y predicción en el dashboard. | Funciona sin uno de los elementos. | Modelo sin evaluación honesta o sin integración. | Sin modelo funcional. | |
| 3. Informe y presentación | 25 | Informe claro con evidencias, lectura de la patente completa y error diagnosticado. | Informe con omisiones menores. | Informe incompleto o sin lectura de la patente. | Sin informe. | |
| 4. Comprensión del aprendizaje automático* | 25 | Explica las tres tareas, el MAE y la separación temporal con su propio modelo. | Responde con errores menores. | Responde de forma parcial. | No logra responder. | |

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

**Resumen breve:** un modelo de aprendizaje automático es una regla aprendida de los datos; la tarea (clasificar, predecir un número o agrupar) depende de la pregunta; y un modelo solo vale si supera a lo ingenuo con datos que no vio.

**Dinámica participativa:** "¿Clasificar, predecir o agrupar?": cada equipo dice en una frase la pregunta que su invención le hace a sus datos, y el resto del salón nombra la tarea.

**Metacognición:** ¿Qué regla fija de tu invención podría aprenderla un modelo con tus datos?

**Proyección:** en la S12 llevarás el análisis al tiempo real: la `ESP32` detectará eventos en el instante, sin esperar a la nube.

## Bibliografía

- Géron, A. (2022). *Hands-on machine learning with Scikit-Learn, Keras, and TensorFlow* (3.ª ed.). O'Reilly Media.
- Mahdavinejad, M. S., Rezvan, M., Barekatain, M., Adibi, P., Barnaghi, P. y Sheth, A. P. (2018). Machine learning for Internet of Things data analysis: A survey. *Digital Communications and Networks, 4*(3), 161-175. <https://doi.org/10.1016/j.dcan.2017.10.002>
- Pedregosa, F., Varoquaux, G., Gramfort, A., Michel, V., Thirion, B., Grisel, O., Blondel, M., Prettenhofer, P., Weiss, R., Dubourg, V., Vanderplas, J., Passos, A., Cournapeau, D., Brucher, M., Perrot, M. y Duchesnay, É. (2011). Scikit-learn: Machine learning in Python. *Journal of Machine Learning Research, 12*, 2825-2830.
