# Guía para Mensajes de Commit

Este documento establece las convenciones para los mensajes de commit en nuestro proyecto. Mantener un formato consistente nos ayuda a generar un historial de Git legible y a automatizar tareas como la generación de notas de lanzamiento.

---

## Formato del Mensaje

El formato del mensaje debe seguir la siguiente convención:

`<tipo>(<ámbito>): <descripción>`

### 1. Tipo (`<tipo>`)

El tipo es una palabra clave que describe la naturaleza del cambio. Usa una de las siguientes opciones:

* `feat`: Una nueva funcionalidad.
* `fix`: Una corrección de un error (bug).
* `docs`: Cambios en la documentación (ej. `README.md`, Javadoc).
* `style`: Cambios en el formato del código (espacios, puntos y comas, etc.).
* `refactor`: Un cambio en el código que no agrega funcionalidad ni corrige errores.
* `test`: Añadir o corregir pruebas unitarias o de integración.
* `chore`: Cambios en la configuración, scripts de build o herramientas auxiliares.

### 2. Ámbito (`<ámbito>`)

El ámbito es opcional y sirve para indicar la parte del proyecto que se vio afectada por el cambio. En nuestro caso, los ámbitos más comunes son:

* `mqtt-listener`
* `alarm-service`
* `database`
* `api`
* `config`

### 3. Descripción (`<descripción>`)

La descripción debe ser breve y clara. Sigue estas reglas:

* Debe ser un mensaje en tiempo **imperativo y en presente**. Piensa como si le estuvieras dando una orden al código.
    * **CORRECTO:** "Agrega validación de umbral de alarma."
    * **INCORRECTO:** "Agregada la validación del umbral de alarma."
* No uses mayúscula al inicio.
* No termines la línea con un punto.

---

## Ejemplos de Mensajes de Commit Válidos