# Contribute / Colaborar

Open a change against main. Keep the exercise solvable without an AI account. Explain how a participant can reproduce the result and distinguish a proposal from an executed test. Use synthetic data only. Do not send customer records, chat logs, credentials, downloaded symbols or answers.

Abre los cambios contra main y mantén una vía sin IA. Describe cómo reproducir cada conclusión y separa una prueba propuesta de una ejecutada. Usa datos sintéticos. No incluyas registros de clientes, chats, credenciales, símbolos ni entregas particulares.

## Source files / Archivos fuente

- Edit the two languages together in [content.cjs](workshop/content.cjs), [cues.cjs](workshop/cues.cjs) and [moments.cjs](workshop/moments.cjs). Edit tickets and plans directly in labs/es and labs/en. Mantén equivalentes los requisitos de ambos idiomas.
- Run `node tools/build.cjs` to refresh the offline data, lab Markdown, prompts, worksheets, solutions and timed guides. No edites las salidas generadas a mano.
- Run `node tools/check.cjs` with Node.js 20+ from the root. No npm dependencies are needed. Comprueba también index.html con un navegador sin conexión.
- When changing AL, review line references, update the patch, compile the optional BC 29 app with your own symbols and record what you actually tested. Si cambias el código del laboratorio, revisa los enlaces, el diff y los ejemplos en ambos idiomas.

Read [NOTICE](NOTICE.md) for attribution and scope. Start new proposals on their own branch. Reserve feature/export-api-key for the exercise.
