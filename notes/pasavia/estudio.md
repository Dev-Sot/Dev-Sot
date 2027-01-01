[Perfil](../../README.es.md) · [English](./README.md) · [Ejemplo ejecutable](./progress.test.mjs)

# Cuando una copia de seguridad cuenta dos veces la misma respuesta

En [Pasavia](../../assets/profile/pasavia.jpg) puedes practicar sin cuenta y sincronizar más tarde. Tomemos un solo dato de una persona en un día de estudio. ¿Cuántas preguntas ha respondido?

El teléfono guarda una copia en la nube después de 10 respuestas. La persona responde dos preguntas más sin conexión. Cuando vuelve a conectarse, el teléfono marca **12** y la nube **10**. Sumarlos daría 22 porque las diez primeras respuestas están en ambas copias.

## Una regla sencilla para copias que se solapan

Una opción es conservar **el mayor total del día**. Si la misma copia llega dos veces, la pantalla sigue mostrando 12. El orden de llegada tampoco afecta el resultado. Esta regla funciona bien cuando una copia contiene todo lo que había en la otra y el contador solo aumenta.

## El límite de un solo contador

Dos dispositivos pueden enviar las mismas cifras después de sesiones muy distintas.

| Historial | Teléfono | Tableta | Respuestas distintas |
| --- | ---: | ---: | ---: |
| Ambos parten de 10. Sin conexión, el teléfono suma 2 y la tableta suma 3. | 12 | 13 | **15** |
| La tableta recibe las 12 respuestas del teléfono y suma 1. | 12 | 13 | **13** |

El servidor recibe `(12, 13)` en ambos casos. **Con solo esos dos totales es imposible acertar siempre.** El máximo da 13 en ambos casos. Evita duplicar respuestas al reintentar, pero puede dejar por fuera parte del trabajo realizado en paralelo.

## Una alternativa para estudiar en dos dispositivos sin conexión

El ejemplo explora otro diseño. Cada instalación incrementa su propio contador y guarda una copia de los demás. Al sincronizar, se conserva el valor más alto de cada origen y luego se suman esos valores.

| Copia | Hechas en el teléfono | Hechas en la tableta | Total |
| --- | ---: | ---: | ---: |
| Teléfono | 12 | 0 | 12 |
| Tableta | 10 | 3 | 13 |
| Tras sincronizar | 12 | 3 | **15** |
| Al repetir la copia de la tableta | 12 | 3 | **15** |

Este contador solo crece. Conserva ambos incrementos a cambio de guardar un valor por instalación y día. Cada instalación necesita un identificador único y estable. Una reinstalación con el contador en cero debe recibir un identificador nuevo. Para borrar o corregir respuestas haría falta otra regla.

## Cómo reproducir la comparación

Las [cinco pruebas](./progress.test.mjs) cubren reintentos, cambios de orden y agrupación, los dos historiales y la llegada tardía de datos de un tercer dispositivo. El ejemplo usa datos ficticios y se ejecuta por separado, sin Firebase ni dependencias externas.

Desde la raíz del repositorio, con Node.js 22 o posterior, ejecuta el siguiente comando.

```sh
node --test notes/pasavia/progress.test.mjs
```
