# BRI-03 · ¿Bloquearías esta PR de cinco líneas?

La primera revisión cuestionaba guardar la clave en un campo normal. Después se corrigió una afirmación del agente sobre la tabla. Ahora debes responder a la alternativa del autor sin repetir aquella suposición.

El autor propone ocultar el control en la página, mantener CustomerContent y dejar que un proceso en segundo plano lea la clave. Responde como revisor. El diff es una propuesta para la tabla de configuración de ventas. El proveedor aún no ha confirmado si comparte cuenta entre empresas.

Un comentario de PR de hasta 100 palabras con decisión, línea, fuente, alternativa y pregunta abierta. Añade la prueba por separado.

## 1. En el diff, la primera línea añadida sería la 11 del archivo propuesto. Explica qué protege cada medida y qué riesgo sigue presente.

…

## 2. Para dos empresas, compara una cuenta por empresa con una cuenta común. ¿Qué preguntarías sobre la rotación antes de elegir el ámbito de almacenamiento?

…

## 3. Diseña una prueba en segundo plano con dos empresas y valores ficticios. Incluye qué ocurriría si falta el de una empresa. No imprimas valores ni contactes con el proveedor.

…

Ampliación opcional · El administrador rota la clave y la cola se ejecuta con otra identidad. ¿Qué fallaría si el almacenamiento estuviera ligado solo al usuario que la introdujo?

## Fuente, línea y límites

Artículo y sección ·

Archivo AL y línea ·

Lo que falta comprobar ·

- [ ] Identifico el campo y el riesgo sin afirmar que hubo una filtración.
- [ ] Distingo clasificación, almacenamiento y ámbito.
- [ ] La prueba comprueba qué recupera el proceso sin mostrar secretos.
