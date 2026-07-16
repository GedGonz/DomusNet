# Instrucciones Personalizadas para GitHub Copilot (Proyecto Spring Boot)

## Contexto del Proyecto
- **Lenguaje y Framework:** Java 17, Spring Boot 3.x.
- **Estilo de Codificación:** Sigue el estilo de Google Java Style Guide.
- **Lenguaje:** Todos los nombres de variables, métodos, clases y comentarios deben estar en inglés.

## Convenciones de Nombres
- **Clases e Interfaces:** Usa `PascalCase` (ej: `MqttMessageListener`, `AlarmService`). Las interfaces deben terminar en `Service`, `Repository` o `Client`.
- **Métodos:** Usa `camelCase` (ej: `handleMqttMessage`, `processEventData`).
- **Variables:** Usa `camelCase` (ej: `eventPayload`, `alarmThreshold`).
- **Constantes:** Usa `UPPER_SNAKE_CASE` (ej: `DEFAULT_TOPIC`, `MAX_RETRIES`).

## Anotaciones y Estructura
- **Inyección de Dependencias:** Prioriza la inyección por constructor. Evita usar `@Autowired` en campos. El enfoque preferido es: `public MyService(MyRepository myRepository) { this.myRepository = myRepository; }`.
- **Indentación:** Usa 2 tab para la indentación.

## Comentarios y Documentación
- **Documentación:** Usa Javadoc para documentar clases y métodos públicos. Todas las descripciones de propósito, parámetros y valores de retorno deben ser en inglés.