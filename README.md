# IronLog

Registro de entrenamientos de gimnasio y calistenia pensado para el móvil. Es una web app (PWA) de un solo archivo: sin servidor, sin cuentas y sin dependencias que instalar. Todos los datos se guardan en el propio dispositivo.

## Funcionalidades

- **Sesión de hoy**: añade ejercicios desde un buscador (ignora tildes, mayúsculas y el orden de las palabras) o carga una rutina entera. Cada serie muestra como referencia los valores de la última vez que hiciste ese ejercicio.
- **Tipos de registro**: cada ejercicio se registra según su modo:
  - Peso: kg × repeticiones.
  - Peso corporal: repeticiones, con lastre opcional en kg.
  - Tiempo: segundos, para isométricos como la plancha.
  - Cardio: duración y distancia.
- **Variantes**: un ejercicio puede tener una lista de variantes de fácil a difícil (por ejemplo, flexiones inclinadas → normales → arqueras). En la sesión se elige con un desplegable, que recuerda la última usada.
- **Rutinas**: plantillas de ejercicios que se cargan de golpe en la sesión. La pestaña Hoy marca la que toca (la siguiente a la última que hiciste) y el historial muestra de qué rutina salió cada sesión. Vienen cuatro de calistenia (Torso A/B, Pierna A/B); se pueden crear, editar, reordenar y borrar, y también guardar la sesión actual como rutina.
- **Objetivos y progresión**: cada ejercicio de una rutina puede tener un objetivo de series × rango (por ejemplo, 4 × 8-15 reps, o segundos en los isométricos). Al cargar la rutina se crean esas series y el objetivo se copia en la sesión; un ejercicio añadido a mano usa el objetivo de la última vez. Si en las dos últimas sesiones hiciste todas las series en el tope del rango con la misma variante (con 3 series o más se perdona una por debajo del tope, siempre que siga dentro del rango), el ejercicio avisa de que toca subir (a la siguiente variante, o de peso en los ejercicios con peso) y ofrece un botón para cambiar de variante.
- **Cronómetro de sesión**: se pausa solo tras 15 minutos sin actividad y se reanuda al volver a editar la sesión.
- **Temporizador de descanso**: al marcar una serie con ✓ empieza una cuenta atrás (45–180 s, la duración elegida se recuerda), con botones de −15 s, +15 s y saltar. Al terminar suena un pitido. Mientras cuenta, la app pide al navegador que no apague la pantalla. Limitaciones de iOS: no vibra y no puede avisar con la pantalla bloqueada o con la app en segundo plano.
- **Borrador automático**: la sesión en curso se guarda mientras entrenas y se recupera si cierras la app.
- **Calorías estimadas**:
  - Fuerza: MET por grupo muscular, ajustado por repeticiones y carga (en los isométricos, por el tiempo aguantado).
  - Cardio: MET por actividad; en carrera con distancia se usa la ecuación del ACSM según la velocidad.
- **Resumen al terminar**: logros desbloqueados, récords personales (kg máximos en una serie, o reps y segundos máximos en una serie dentro de la misma variante; la primera vez no cuenta), qué toca subir la próxima vez y mapa muscular frontal y posterior. Cada ejercicio marca sus músculos principales y secundarios con una escala de series (1–2, 3–4, 5–7, 8+).
- **Historial**: detalle de cada sesión, que se puede editar o eliminar.
- **Estadísticas**:
  - Volumen y calorías por semana, mes (4 semanas) o año (12 meses). El volumen en kg solo cuenta pesos reales y lastre; las repeticiones de peso corporal tienen su propia métrica.
  - Calendario de días entrenados.
  - Progresión por ejercicio: peso máximo, repeticiones máximas en una serie o segundos máximos, según el modo.
- **Biblioteca de ejercicios**: 47 ejercicios por defecto (29 de gimnasio y cardio, 18 de calistenia) más los que crees tú. Se pueden renombrar sin perder el historial, porque las sesiones se vinculan por id. El modo de registro no se puede cambiar si el ejercicio ya tiene sesiones.
- **Perfil**: registro de peso corporal con gráfico (se usa para estimar calorías), acceso a la copia de seguridad y 36 logros en cinco categorías (constancia, fuerza, calistenia, quema y variedad). Cada logro conseguido muestra la fecha de la sesión con la que se consiguió, y el resumen de la sesión avisa de los logros nuevos. Los logros se calculan a partir del historial: si se borra una sesión, el logro puede volver a bloquearse.
- **Copia de seguridad**: exporta e importa todos los datos en JSON. La app avisa si llevas más de 7 días sin hacer copia.
- **Funciona sin conexión** una vez cargada, y se puede instalar en la pantalla de inicio.
- **Modo claro y oscuro** según el sistema.

## Uso

La app tiene que servirse por **https** (o `localhost`) para que funcionen el modo sin conexión y la instalación. Por ejemplo, con GitHub Pages: *Settings → Pages → Deploy from branch → `main` / root*.

**Instalar en el iPhone:** abre la URL en Safari → Compartir → *Añadir a pantalla de inicio*. Úsala siempre desde ese icono: Safari puede borrar los datos de las webs que no se abren en 7 días, pero no los de las apps instaladas.

**Probar en local:**

```sh
python -m http.server 8000
# abrir http://localhost:8000
```

La app está hecha con módulos ES, así que **no funciona abriendo `index.html` directamente como archivo** (`file://`): el navegador bloquea los módulos. Hay que servirla siempre por http(s).

## Datos

Todo se guarda en el `localStorage` del navegador, en estas claves:

| Clave | Contenido |
|---|---|
| `il_sessions` | Sesiones guardadas (la más reciente primero). Las series marcadas con ✓ llevan su hora en `doneAt` (ms); aún no se muestra en la app |
| `il_library` | Biblioteca de ejercicios |
| `il_profile` | Nombre (el sexo y la fecha de nacimiento de versiones anteriores se descartan al cargar) |
| `il_weightlog` | Registro de peso corporal |
| `il_routines` | Rutinas |
| `il_restSecs` | Duración del descanso por defecto (segundos) |
| `il_draft` | Sesión en curso |
| `il_lastBackup` | Fecha de la última exportación |

No hay sincronización entre dispositivos. Para pasar los datos a otro móvil, exporta la copia en *Perfil → Copia de seguridad* e impórtala en el otro.

Al cargar o importar datos, la app los migra automáticamente: nombres de ejercicios antiguos, sesiones sin `libraryId`, ejercicios por defecto añadidos en versiones nuevas, modo y variantes de los ejercicios por defecto guardados antes de existir y fechas de peso inválidas. Las copias anteriores a las rutinas se importan conservando las rutinas actuales.

## Estructura

| Archivo | Descripción |
|---|---|
| `index.html` | Página: carga React 18 y Chart.js desde cdnjs (UMD, sin JSX ni build), los estilos y `js/main.js` |
| `css/app.css` | Estilos |
| `js/main.js` | Arranque: monta la app y registra el service worker |
| `js/storage.js` | Lectura y escritura en `localStorage` |
| `js/core/` | Lógica pura, sin React ni DOM (es lo que prueban los tests) |
| `js/core/dates.js` | Fechas locales y formatos |
| `js/core/library.js` | Ejercicios por defecto, migraciones, modos de registro y búsqueda |
| `js/core/sessions.js` | Qué cuenta como serie, ejercicios nuevos, totales y calorías |
| `js/core/routines.js` | Rutinas por defecto, objetivos y rutina que toca |
| `js/core/progression.js` | Consejo de progresión y récords personales |
| `js/core/achievements.js` | Logros y fecha de desbloqueo |
| `js/core/body.js` | Músculos por ejercicio y carga por zona del cuerpo |
| `js/core/backup.js` | Validación de copias y saneado de perfil y peso |
| `js/ui/` | Componentes de React: `app` (raíz y navegación), `workout` (Hoy), `library` (Ejercicios y rutinas), `history`, `stats`, `profile`, `backup`, `summary` (resumen de sesión), `exercise` (bloque de series y formularios) y `common` (gráficos, buscador, hooks) |
| `tests/` | Tests de `js/core/` con el runner de Node |
| `package.json` | Sin dependencias: solo marca los `.js` como módulos ES para Node y define `npm test` |
| `sw.js` | Service worker: red primero para los archivos propios, caché primero para las librerías del CDN |
| `manifest.json` | Manifiesto de la PWA |
| `icon-180.png` | Icono de la app |

## Desarrollo

No hay paso de compilación: se edita y se recarga. Los componentes usan `React.createElement` (alias `h`) en lugar de JSX. React y Chart.js son variables globales (los carga `index.html`); el resto se importa entre módulos. Lo que no depende de React ni del DOM va en `js/core/`, para poder probarlo.

**Tests** (Node 18 o superior, sin instalar nada):

```sh
npm test
```

- **Al crear, renombrar o borrar un archivo de `js/` o `css/`, actualiza la lista `ASSETS` de `sw.js` y sube `CACHE`** (`ironlog-v2` → `ironlog-v3`). Si falta un archivo en la lista, la app no arranca sin conexión. Lo mismo al cambiar las versiones de las librerías del CDN. Para cambios dentro de archivos que ya existen no hace falta: se sirven primero desde la red.
- Para renombrar un ejercicio por defecto, cambia su nombre en `DEFAULT_LIBRARY` y añade el nombre anterior a `LEGACY_NAMES`, así se migran los datos existentes. No cambies su `id`.
- Los músculos que trabaja cada ejercicio por defecto están en `EXERCISE_REGIONS`.
- El modo de registro de un ejercicio está en su campo `mode` (`weight` si falta, `bodyweight` o `time`); los de cardio usan `isCardio`. Cada ejercicio de sesión guarda su propio `mode` y su `variant`, así que el historial no cambia aunque se edite la biblioteca.
- Las rutinas por defecto están en `DEFAULT_ROUTINES` y solo se cargan si no existe la clave `il_routines`. Sus objetivos están en `targets` (por libraryId); las rutinas por defecto guardadas antes de existir los objetivos los reciben al cargar.
- Cada ejercicio de sesión guarda una copia de su objetivo (`target`), igual que `mode` y `variant`: el consejo de progresión se calcula con el objetivo que había ese día, no con el actual de la rutina.
