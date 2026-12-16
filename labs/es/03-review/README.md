[Taller](../../../README.es.md) · [English](../../en/03-review/README.md)

# BRI-03 · ¿Bloquearías esta PR de cinco líneas?

¿Qué parte de un informe de revisión defenderías ante quien propone el cambio?

## Revisar el código

[al-code-review](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-code-review/SKILL.md) · 15 min · Security

Una pull request (PR) propone incorporar un cambio. Su diff muestra qué líneas cambiarían. al-code-review contrasta esas líneas con las prácticas aplicables. Pide la ubicación, la regla, el riesgo y una alternativa. Comprueba por separado cada afirmación sobre el entorno.

**Diff de la PR → Regla de Security → Comentario verificable**

## Demostración guiada

Barista necesita enviar incidencias a un proveedor. Esta propuesta de cambio (PR) guardaría su clave de API en la configuración de ventas. El envío aún no existe. Estas cinco líneas son todo el cambio. ¿Qué puedes demostrar al leerlas?

El artículo de Security recomienda IsolatedStorage para los secretos. CustomerContent clasifica el dato y ocultar un control cambia la presentación. La tabla base 311, Sales & Receivables Setup, no declara DataPerCompany en los símbolos de Base Application 29.0.54011.55644. El valor predeterminado es true. La tabla es por empresa. Queda decidir si el proveedor comparte una cuenta.

[DataPerCompany](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/properties/devenv-datapercompany-property) · [IsolatedStorage](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-isolated-storage)

**Antes de reproducir** · En la grabación, separa dos afirmaciones del agente. Cuestiona el lugar donde se guardaría la clave y afirma que todas las empresas verían el mismo dato. ¿Qué evidencia necesita cada una?

- BRI-03 · 00:35 · ¿Qué prueba que la tabla es global?
- BRI-03 · 00:49 · ¿Quién aporta la evidencia?
- BRI-03 · 00:56 · ¿Cambiarías el dictamen?

[Petición](ticket.md) · [Diff](../../BRI-03.diff)

- [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-03.mp4) · [VTT](../../../recordings/BRI-03.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

<details><summary>Qué ocurrió en el ensayo</summary>

El agente acierta al cuestionar el campo y se equivoca al llamar global a la tabla. El ponente aporta los símbolos de BC 29. El agente rectifica. Cambia la explicación de a quién afectaría el riesgo. Sigue siendo necesario revisar dónde se guarda la clave.

</details>

## De la demo al ejercicio

La primera revisión cuestionaba guardar la clave en un campo normal. Después se corrigió una afirmación del agente sobre la tabla. Ahora debes responder a la alternativa del autor sin repetir aquella suposición.

La tabla es por empresa. ¿Qué decisión sigue pendiente?

- A. Ninguna. La tabla decide quién comparte cuenta.
- B. Confirmar si el proveedor usa una cuenta por empresa o una común.

## Tu ejercicio

El autor propone ocultar el control en la página, mantener CustomerContent y dejar que un proceso en segundo plano lea la clave. Responde como revisor. El diff es una propuesta para la tabla de configuración de ventas. El proveedor aún no ha confirmado si comparte cuenta entre empresas.

1. En el diff, la primera línea añadida sería la 11 del archivo propuesto. Explica qué protege cada medida y qué riesgo sigue presente.
2. Para dos empresas, compara una cuenta por empresa con una cuenta común. ¿Qué preguntarías sobre la rotación antes de elegir el ámbito de almacenamiento?
3. Diseña una prueba en segundo plano con dos empresas y valores ficticios. Incluye qué ocurriría si falta el de una empresa. No imprimas valores ni contactes con el proveedor.

**Entrega** · Un comentario de PR de hasta 100 palabras con decisión, línea, fuente, alternativa y pregunta abierta. Añade la prueba por separado.

**Para profundizar** · El administrador rota la clave y la cola se ejecuta con otra identidad. ¿Qué fallaría si el almacenamiento estuviera ligado solo al usuario que la introdujo?

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Identifico el campo y el riesgo sin afirmar que hubo una filtración.
- [ ] Distingo clasificación, almacenamiento y ámbito.
- [ ] La prueba comprueba qué recupera el proceso sin mostrar secretos.

[Comparar con una solución](solution.md)

Una conclusión correcta puede incluir una suposición equivocada. En el siguiente laboratorio decidiremos qué hacer antes de que exista código nuevo.

[Siguiente · al-feature-design](../04-feature/README.md)
