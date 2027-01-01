<img src="./assets/profile/night.jpg" width="100%" alt="An astronaut coding above a neon skyline at night" />

# Dev-Sot

I design and build Android apps with **Flutter** and **Kotlin**. I’m interested in how apps save progress offline and keep it in sync when people switch devices.

[Portfolio](https://portafolio-ng-gamma.vercel.app/) · [Sync lab](https://portafolio-ng-gamma.vercel.app/#lab) · [Engineering note](./notes/pasavia/README.md) · [Tests](./notes/pasavia/progress.test.mjs)

## Selected apps

<p align="center">
  <a href="https://portafolio-ng-gamma.vercel.app/projects/pasavia"><img src="./assets/profile/pasavia.jpg" width="17.55%" alt="Pasavia — driving test readiness" /></a>
  <a href="https://portafolio-ng-gamma.vercel.app/projects/sorbo"><img src="./assets/profile/sorbo.jpg" width="17.1%" alt="Sorbo — a history lesson about Cleopatra" /></a>
  <a href="https://portafolio-ng-gamma.vercel.app/projects/bloom"><img src="./assets/profile/bloom.jpg" width="21.35%" alt="Bloom — daily check-in and habits" /></a>
  <a href="https://portafolio-ng-gamma.vercel.app/projects/mirador"><img src="./assets/profile/mirador.jpg" width="17.1%" alt="Mirador — artwork of the day and wallpaper collections" /></a>
  <a href="https://portafolio-ng-gamma.vercel.app/projects/feudavia"><img src="./assets/profile/feudavia.jpg" width="19%" alt="Feudavia — a cardinal brings a decision to the court" /></a>
</p>

**[Pasavia](https://portafolio-ng-gamma.vercel.app/projects/pasavia)** lets you study driving theory in one language and take practice tests in another. I built it around a local database with Drift so you can practice offline, skip sign-up and sync with Firestore later.

- **[Sorbo](https://portafolio-ng-gamma.vercel.app/projects/sorbo)** weaves spaced review questions into a feed of one-minute lessons in Spanish. Built with Kotlin and Jetpack Compose.
- **[Bloom](https://portafolio-ng-gamma.vercel.app/projects/bloom)** keeps a journal and habit history on the device. Restoring a backup merges entries without duplicating them.
- **[Mirador](https://portafolio-ng-gamma.vercel.app/projects/mirador)** pairs a collection of public-domain art with a tool that generates abstract wallpapers on the phone.
- **[Feudavia](https://portafolio-ng-gamma.vercel.app/projects/feudavia)** is a narrative game I’m developing. Each ruler inherits the consequences of earlier decisions. I cast figures from museum portraits as members of the court.

## Syncing answers without counting them twice

A learner answers 10 questions, then two more offline. The phone shows 12 and the backup shows 10. Keeping the larger number works here. What changes if the learner also practices on a tablet before either device reconnects?

[Read the analysis](./notes/pasavia/README.md) · [View the five tests](./notes/pasavia/progress.test.mjs)
