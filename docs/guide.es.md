[Taller](../README.es.md) · [English](guide.en.md)

# ¿Cuándo darías por buena una recomendación?

BCQuality es un proyecto abierto de Microsoft que reúne conocimiento sobre el desarrollo en Business Central e instrucciones reutilizables para aplicarlo. Un equipo puede decidir con la misma referencia si una corrección tiene sentido, incluso cuando cambia de asistente.

Imagina una revisión. Alguien pide añadir DataClassification a un FlowField. Es un campo calculado. En Barista, la fórmula de uno de esos campos cuenta incidencias. La [regla de privacidad](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md) indica que la plataforma clasifica automáticamente los FlowFields y FlowFilters como SystemMetadata. Abre el objeto y comprueba su FieldClass antes de pedir el cambio. Todavía queda revisar la clasificación de los datos almacenados que alimentan el cálculo.

## Quién hace qué

El entorno, por ejemplo Copilot CLI, ofrece un agente. Ese agente interpreta tu petición y lee los archivos autorizados. Una **skill** le explica cómo realizar una tarea. El **plugin** pone las skills y los artículos de BCQuality a disposición del entorno. ALDC permite elegir roles especializados. Pedirle dos skills al mismo agente no demuestra que otro agente haya revisado su trabajo.

## Del encargo a la evidencia

```mermaid
flowchart LR
 A[Petición y material] --> B[Elegir la skill]
 B --> C[Localizar artículos]
 C --> D{¿Son aplicables?}
 D -->|Sí| E[Citar y contrastar con AL]
 D -->|No| F[Declarar lo que falta]
 E --> G[Decisión del equipo]
 F --> G
```

Entry dirige la tarea. READ describe cómo interpretar los artículos, DO cómo aplicar las reglas y WRITE cómo redactar conocimiento. El índice knowledge-index.json ayuda a buscar por metadatos. Para justificar una afirmación hay que leer el texto. En la grabación, cuando faltó el índice, el agente buscó directamente en las carpetas. Si el informe es parcial, pregunta qué fuentes faltaron.

Una **capa** identifica la procedencia. Microsoft contiene guías de su equipo, Community recoge aportaciones y Custom permite incorporar criterios propios. Un **dominio** agrupa temas. Privacy, Security y Testing son técnicos. Inventory y Finance se ocupan de procesos funcionales. Son dos formas de orientarte. La misma fórmula puede merecer una consulta sobre privacidad y otra sobre rendimiento.

Un **artículo** es un archivo Markdown con metadatos de alcance, una explicación de la regla y, cuando existen, ejemplos de buenas y malas prácticas. Comprueba la versión, el país y la tecnología antes de aplicarlo. Si una regla describe otro tipo de página, explica la analogía y sus límites.

### Cómo comprobar una cita en menos de un minuto

1. Abre el [artículo de Privacy](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md). En la cabecera verás `technologies: [al]`, `bc-version: [all]` y `countries: [w1]`. La regla es general para AL. No describe una localización concreta.
2. Lee la sección **Best Practice** y contrástala con [la declaración del indicador](../app/src/DataModel/BRIIncidentCue.Table.al#L13-L19). El campo tiene `FieldClass = FlowField`. Eso justifica que no lleve una clasificación explícita.
3. Vuelve a la pregunta de David. Ninguna de esas propiedades dice qué estados incluye el contador. Localiza `Status` en `CalcFormula` y, por separado, sigue el valor de `User ID Filter`. Ya tienes una afirmación documentada, otra que puedes deducir del código y una tercera que requiere observar la sesión.

### Cuando la respuesta queda incompleta

[Entry](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/entry.md) combina el objetivo con las entradas disponibles. Si devuelve `no-match`, comprueba si alguna acción habilitada acepta ese material. Por ejemplo, Planning necesita un plan. Si una consulta sí se ejecuta y no encuentra un artículo, conserva la pregunta abierta. Si devuelve `failed`, revisa el motivo del fallo antes de interpretar el resultado.

El índice se genera en la instalación de BCQuality cuando falta o no se puede confirmar su vigencia. Si PowerShell no está disponible o la generación falla, la búsqueda puede recorrer las carpetas. Pide las rutas que el agente leyó en esta sesión. Un nombre en el índice es solo una pista.

## Qué le darías al agente

| Lo que tienes | Skill | Lo que puedes exigir |
| --- | --- | --- |
| Una pregunta | al-knowledge | Una respuesta con una cita aplicable o una carencia explícita |
| Un plan escrito | al-plan-guidance, vista previa | Una restricción y una prueba que podrían faltar |
| Un archivo o un diff | al-code-review | Hallazgos acotados, con ubicación y fundamento |
| Solo una petición | al-feature-design, experimental | Un diseño provisional y decisiones que debe tomar el equipo |

En la demo de Knowledge, la guía explica la clasificación. El valor real del filtro depende de la página y de la sesión. Esa diferencia entre fuente, lectura de código y prueba te acompañará durante todo el taller.

[Entrar en BRI-01](../labs/es/01-knowledge/README.md) · [Guía oficial](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/docs/using-bcquality.md)
