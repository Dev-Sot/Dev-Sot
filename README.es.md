<img src="./assets/profile/andes.jpg" width="100%" alt="Un radiotelescopio bajo un planeta naranja con anillos" />

# Dev-Sot

Diseño y desarrollo aplicaciones Android con **Flutter** y **Kotlin**. Me interesa cómo guardar el progreso sin conexión y sincronizarlo cuando el usuario cambia de dispositivo.

[English](./README.md) · [Nota técnica](./notes/pasavia/estudio.md) · [Pruebas](./notes/pasavia/progress.test.mjs)

## Aplicaciones destacadas

<p align="center">
  <a href="./assets/profile/pasavia.jpg"><img src="./assets/profile/pasavia.jpg" width="17.55%" alt="Pasavia — preparación para el examen de conducción" /></a>
  <a href="./assets/profile/sorbo.jpg"><img src="./assets/profile/sorbo.jpg" width="17.1%" alt="Sorbo — una lección de historia sobre Cleopatra" /></a>
  <a href="./assets/profile/bloom.jpg"><img src="./assets/profile/bloom.jpg" width="21.35%" alt="Bloom — estado de ánimo y hábitos del día" /></a>
  <a href="./assets/profile/mirador.jpg"><img src="./assets/profile/mirador.jpg" width="17.1%" alt="Mirador — obra del día y colecciones de fondos" /></a>
  <a href="./assets/profile/feudavia.jpg"><img src="./assets/profile/feudavia.jpg" width="19%" alt="Feudavia — un cardenal presenta una decisión ante la corte" /></a>
</p>

**[Pasavia](./notes/pasavia/estudio.md)** te permite estudiar teoría de conducción en un idioma y hacer simulacros en otro. Usé Drift para guardar el progreso en tu teléfono. Puedes practicar sin conexión, sin abrir una cuenta, y sincronizar con Firestore más adelante.

- **[Sorbo](./assets/profile/sorbo.jpg)** intercala preguntas de repaso espaciado entre lecciones de un minuto en español. La desarrollé con Kotlin y Jetpack Compose.
- **[Bloom](./assets/profile/bloom.jpg)** guarda el diario y el historial de hábitos en el dispositivo. Al restaurar una copia de seguridad, combina las entradas sin duplicarlas.
- **[Mirador](./assets/profile/mirador.jpg)** combina una colección de arte de dominio público con una herramienta que genera fondos abstractos en el teléfono.
- **[Feudavia](./assets/profile/feudavia.jpg)** es un juego narrativo que estoy desarrollando. Cada soberano hereda las consecuencias de decisiones anteriores. Los personajes son retratos de museo.

## Cómo sincronizar respuestas sin contarlas dos veces

Una persona responde 10 preguntas y luego otras dos sin conexión. El teléfono marca 12 y la copia de seguridad, 10. En este caso basta con conservar el número más alto. ¿Qué cambia si también practica en una tableta antes de que los dos dispositivos vuelvan a conectarse?

[Leer el análisis](./notes/pasavia/estudio.md) · [Ver las cinco pruebas](./notes/pasavia/progress.test.mjs)
