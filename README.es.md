# BCQuality in Action

[English](README.md) · **Castellano**

[Presentación interactiva](https://javiarmesto.github.io/bcquality-in-action-preview/#es/talk/1) · [Laboratorios de Barista](https://javiarmesto.github.io/bcquality-in-action-preview/#es/labs) · [Descargar ZIP](https://github.com/javiarmesto/bcquality-in-action-preview/archive/refs/heads/main.zip)

**BCQuality Task Force** es la sesión interactiva. Avanza con las flechas o elige una diapositiva. Cada caso te permite ver la grabación, jugar el reto arcade o abrir el ejercicio. Desde el laboratorio puedes volver al mismo caso. Las cuatro introducciones son [Knowledge](https://javiarmesto.github.io/bcquality-in-action-preview/#es/talk/9), [Planning](https://javiarmesto.github.io/bcquality-in-action-preview/#es/talk/11), [Review](https://javiarmesto.github.io/bcquality-in-action-preview/#es/talk/13) y [Feature Design](https://javiarmesto.github.io/bcquality-in-action-preview/#es/talk/15).

BCQuality reúne buenas prácticas de desarrollo para Business Central. En este taller aprenderás a contrastar las respuestas de un asistente con las fuentes y el código AL. Los cuatro laboratorios usan Barista, una extensión que permite a un servicio técnico gestionar averías de cafeteras.

**Empieza en dos minutos.** Descarga el ZIP del repositorio, descomprímelo y abre [index.html](index.html) en el navegador. Elige ES o EN. Si prefieres leer en GitHub, usa los enlaces de la tabla. Para la versión interactiva conserva las carpetas workshop y recordings junto al HTML.

Puedes completar el taller sin cuenta, suscripción, servidor ni sandbox. Reserva unos **70 minutos** a tu ritmo. Ayuda saber leer tablas y páginas de AL. Si es tu primer contacto con BCQuality, empieza por [la guía de conceptos](docs/guide.es.md).

| Laboratorio | Qué muestra la demo | Qué vas a entregar |
| --- | --- | --- |
| [01 · Knowledge](labs/es/01-knowledge/README.md) · 15 min | Por qué un FlowField puede contar incidencias ya resueltas | La comparación de tres filtros sobre cinco filas y una prueba de navegación |
| [02 · Planning](labs/es/02-planning/README.md) · 20 min | ¿Detectaría la prueba que Cancelar también guarda la nota? | Una restricción y dos pruebas para notas de incidencias distintas |
| [03 · Review](labs/es/03-review/README.md) · 15 min | El riesgo de guardar una clave de API en un campo de texto | Un comentario de PR y una prueba de aislamiento entre empresas |
| [04 · Feature Design](labs/es/04-feature/README.md) · 20 min | Cómo mantener un responsable durante un cambio de turno | Una tabla de estados y dos pruebas con una pantalla desactualizada |

Si empiezas desde cero, abre la presentación y sigue las preguntas. Si ya desarrollas en AL, entra directamente en un caso y prueba la ampliación opcional. Al pulsar una marca de tiempo, el vídeo se detiene en la afirmación que debes comprobar.

En cada laboratorio encontrarás una definición, el código, una grabación de Copilot CLI, un problema nuevo y una solución razonada. Haz las predicciones y compruébalas antes de redactar tu propuesta. La web explica cada respuesta y conserva tus elecciones al cambiar de idioma. La decisión final la justificas tú. Las cinco grabaciones conservan el terminal en castellano. La guía sincronizada resume las decisiones en inglés y castellano.

## Elige cómo trabajar

- **Sin conexión.** Usa la web local o los archivos Markdown. Escribe en el cuaderno y exporta tus notas antes de cerrar. Algunos navegadores limitan el almacenamiento de archivos locales. Las casillas reflejan tu autoevaluación.
- **Con un asistente.** Sigue la [preparación del entorno](docs/setup.es.md). Abre [Barista.code-workspace](Barista.code-workspace) en VS Code y pega el prompt del laboratorio en un chat nuevo. ALDC es opcional.
- **Con Business Central.** La [extensión para BC 29](app/app.json) es opcional. Publica únicamente en un sandbox aislado de demostración. Todos los ejercicios se pueden hacer leyendo el código.
- **Para impartirlo.** Consulta la [guía del facilitador](docs/teach.es.md). Para aportar mejoras, lee [CONTRIBUTING](CONTRIBUTING.md).

El piloto grabado de diseño se probó aparte de la versión 1.11 del taller. El [adaptador que figura en el repositorio oficial](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) sigue marcado como experimental en esa revisión. Comprueba qué ofrece tu instalación.

[Procedencia y uso](NOTICE.md) · [Microsoft BCQuality](https://github.com/microsoft/BCQuality) · [Guía de grabaciones](recordings/README.md)

[Javier Armesto · @javiarmesto](https://github.com/javiarmesto)
