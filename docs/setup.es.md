[Taller](../README.es.md) · [English](setup.en.md)

# Preparación del entorno

## Solo con el navegador

Descomprime todo el ZIP. Abre index.html, elige ES y pulsa Ir a los laboratorios y después Empezar el taller. Cada laboratorio tiene cuatro vistas. Aprende el concepto, abre la demo y el código, escribe la solución del ejercicio y compárala con la propuesta. Exporta tus notas como Markdown. El cuaderno es local y no se envía al repositorio. Usa datos ficticios.

## Con el código y un asistente

1. Abre la **raíz** del repositorio en VS Code, por ejemplo con [Barista.code-workspace](../Barista.code-workspace). Empieza en main. No hace falta cambiar de rama.
2. En Copilot CLI, si necesitas instalar el plugin desde el repositorio de Microsoft, usa `copilot plugin install microsoft/BCQuality`. Abre una sesión nueva y comprueba qué skills aparecen. Esa instalación sigue el contenido que ofrezca el origen. Para auditar la versión de referencia consulta [la revisión usada en las demos](../NOTICE.md).
3. En Copilot Chat abre un chat nuevo, selecciona Agent y escribe `/bcquality:`. Comprueba la lista de ese entorno. La configuración de CLI y la de Chat pueden diferir. Si el cliente expone el nombre sin prefijo, elige la skill en su selector y pega el resto del prompt. Si no está disponible, trabaja con la grabación. En Claude Code comprueba también la disponibilidad en su propio selector.
4. Abre el prompt del laboratorio, revisa los archivos solicitados y pégalo. Si tienes ALDC puedes usar al-architect en Planning o al-reviewer en Review. En el diseño, una propuesta de al-architect sin la skill experimental es una propuesta de ALDC. No la atribuyas a BCQuality.
5. Contrasta cada conclusión con los archivos indicados. El índice pertenece a la instalación de BCQuality. Si falta, sigue [las instrucciones del proyecto](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/entry.md) en una copia donde tengas permiso de escritura. Para los ejercicios basta con abrir los artículos enlazados.

Con Node.js 20 o posterior puedes usar **Terminal → Ejecutar tarea → Barista** en VS Code o los comandos siguientes desde la raíz. Solo imprimen texto o crean una hoja de trabajo en answers, sin sobrescribirla. Ninguno envía la consulta.

```sh
node tools/check.cjs
node tools/lab.cjs es 02 demo
node tools/lab.cjs es 02 prompt
node tools/lab.cjs es 02 worksheet
```

Sustituye 02 por 01, 03, 04-A o 04-B. Para repetir, abre un chat nuevo. Conserva tus notas exportadas y usa una copia nueva de la hoja si la necesitas.

### Review sin modificar la aplicación

Abre [el diff de cinco líneas](../labs/BRI-03.diff). El taller público se mantiene en main. Puedes comprobar el parche sin cambiar archivos con `git apply --check labs/BRI-03.diff`.

## Sandbox opcional de BC 29

Para compilar, abre **app/** como proyecto AL independiente. Usa la extensión AL Language compatible con BC 29. En tu propio entorno crea una configuración para un sandbox de pruebas, descarga los símbolos con **AL: Download Symbols** y ejecuta **AL: Package**. Verifica app.json, el rango 50900–50949 y la ausencia de otras copias de Barista. La extensión no actualiza la semilla. Usa una empresa de demostración sin datos privados.

Si decides probarla, publica solo desde main en ese sandbox. Necesitas permisos de configuración, clientes y series, además del rol BRI-ADMIN. Comprueba que exista la configuración de ventas y elige una serie de prueba con línea abierta para la fecha de trabajo y números disponibles. Abre **Barista Incidents Setup Wizard**. Genera datos de demo una sola vez en una empresa limpia. Abre **BRI Incidents** y busca **Grinder not working**. En la semilla está En curso y asignada a David. El caso Resolved es una hipótesis de trabajo. No reinicies series ni borres registros para repetir el taller. La instalación no implementa Add Comment, la exportación ni el relevo.
