# BRI-03 · ¿Bloquearías esta PR de cinco líneas?

Esta PR propone guardar la clave de API del proveedor en un campo Text[250]. El autor sugiere ocultar el control de la página y mantener CustomerContent. El agente cuestiona el almacenamiento y dice que la tabla comparte filas entre empresas. Los símbolos de BC 29 contradicen esa última afirmación.

Nueva información para el ejercicio. A y B rotan sus claves por separado. Ana configura solo A. La tarea en segundo plano de Job Queue se ejecuta como Luis y debe poder leer la configuración de su empresa. Compara tres diseños de IsolatedStorage en el mismo módulo, con la misma clave lógica y un valor ficticio. Supón que ambos usuarios tienen permiso para ejecutar la prueba y que cada diseño parte de un almacén vacío.

Redacta un comentario de PR de hasta 100 palabras con decisión, ubicación, regla y alternativa. Añade la prueba por separado.

| DataScope | Qué separa dentro del módulo |
| --- | --- |
| Company | Empresa |
| CompanyAndUser | Empresa y usuario |
| Module | Ni empresa ni usuario |

Material para consultar · [BRI-03](README.md)

**¿Dónde encontraría Luis el valor que Ana guardó en A?**

Opciones · Solo en A / En A y B / En ninguna

1. Escritura y lectura con CompanyAndUser.<br>
   Predicción y motivo · …
2. Escritura y lectura con Module.<br>
   Predicción y motivo · …
3. Escritura y lectura con Company.<br>
   Predicción y motivo · …

## 1. Localiza el campo en la línea 11 propuesta. Responde a quien ofrece ocultar el control y mantener CustomerContent.

…

## 2. Elige un ámbito con los nuevos requisitos. Explica qué romperían las otras dos opciones. Separa el ámbito de los permisos para rotar la clave.

…

## 3. Diseña la prueba sin imprimir valores ni llamar al proveedor. Empieza sin clave en B. Después configura B, rota A y verifica ambas lecturas en segundo plano.

…

Ampliación opcional · El proveedor ofrece una cuenta común para A y B. Mañana se añade una empresa C sin contrato. ¿Qué prueba impediría elegir Module por comodidad?

## Fuente, línea y límites

Artículo y sección ·

Archivo AL y línea ·

Lo que falta comprobar ·

- [ ] Identifico el campo y el riesgo sin afirmar que hubo una filtración.
- [ ] Distingo clasificación, almacenamiento y ámbito.
- [ ] La prueba comprueba qué recupera el proceso sin mostrar secretos.
