<a href="https://portafolio-ng-gamma.vercel.app/"><img src="./assets/systems-engineering.webp" width="100%" alt="Dev-Sot · Systems Engineering. A project board with mobile and web layouts, a route map and a neural network." /></a>

# Dev-Sot

I study **Systems Engineering** and build websites, web applications and mobile apps. I’m currently developing an **AI system**.

[Portfolio ↗](https://portafolio-ng-gamma.vercel.app/) · [Web](#web-development) · [Mobile](#android-apps) · [Skills](#skills)

## Web development

I use React and Next.js to build interfaces, Flask for APIs and PostgreSQL for relational data. My [portfolio](https://portafolio-ng-gamma.vercel.app/) brings three TypeScript experiments into the browser. You can change the inputs and run the same code locally.

### Interactive experiments

<a href="https://portafolio-ng-gamma.vercel.app/projects/routing"><img src="./assets/experiments/routing.svg" width="32%" alt="Graph search · A* settles 764 cells on the default terrain." /></a>
<a href="https://portafolio-ng-gamma.vercel.app/projects/cache"><img src="./assets/experiments/cache.svg" width="32%" alt="Cache replay · FIFO has nine misses with three frames and ten with four." /></a>
<a href="https://portafolio-ng-gamma.vercel.app/projects/scheduling"><img src="./assets/experiments/scheduling.svg" width="32%" alt="CPU scheduling · Three schedules with a one-tick switching cost." /></a>

| Try it | What to watch for | Source |
| --- | --- | --- |
| [Graph search](https://portafolio-ng-gamma.vercel.app/projects/routing) | Move the destination and compare how many cells A* and Dijkstra visit to find the same minimum cost. | [routing.ts](./studies/routing.ts) |
| [Cache replay](https://portafolio-ng-gamma.vercel.app/projects/cache) | Step through twelve requests to see why adding a fourth frame can cause an extra miss. | [cache.ts](./studies/cache.ts) |
| [CPU scheduling](https://portafolio-ng-gamma.vercel.app/projects/scheduling) | Raise the cost of switching jobs by one tick. Which schedule takes the biggest hit? | [scheduling.ts](./studies/scheduling.ts) |

[Run locally](./studies/README.md) · [13 tests](./studies/studies.test.mjs) · [Recorded results](./studies/results.json) · [Methods & attribution](https://portafolio-ng-gamma.vercel.app/methods)

## Android apps

I built Sorbo in Kotlin with Jetpack Compose. For Pasavia, Mirador, Bloom and Feudavia, I use Flutter and Dart.

<a href="https://portafolio-ng-gamma.vercel.app/projects/pasavia"><img src="./assets/desk/pasavia.jpg" width="100%" alt="Pasavia · Study road rules in one language and practice in another. Flutter, Drift and Firebase." /></a>
<a href="https://portafolio-ng-gamma.vercel.app/projects/sorbo"><img src="./assets/desk/sorbo.jpg" width="49%" alt="Sorbo · One-minute lessons and spaced review. Kotlin and Jetpack Compose." /></a>
<a href="https://portafolio-ng-gamma.vercel.app/projects/mirador"><img src="./assets/desk/mirador.jpg" width="49%" alt="Mirador · Art and on-device wallpaper generation. Flutter and Hive." /></a>
<a href="https://portafolio-ng-gamma.vercel.app/projects/bloom"><img src="./assets/desk/bloom.jpg" width="49%" alt="Bloom · A local journal and habit tracker. Flutter and SQLite." /></a>
<a href="https://portafolio-ng-gamma.vercel.app/projects/feudavia"><img src="./assets/desk/feudavia.jpg" width="49%" alt="Feudavia · A narrative dynasty game in development. Flutter and Dart." /></a>

### When two backups disagree

A phone and a tablet both start with 10 practice answers. You do 2 more on the phone and 3 on the tablet. Now the backups say 12 and 13. Adding them gives 25. Keeping the larger count gives 13. The right answer is 15.

[How I model this problem in Pasavia](./notes/pasavia/README.md) · [Five runnable tests](./notes/pasavia/progress.test.mjs)

## Skills

| Area | Tools I’ve used |
| --- | --- |
| Mobile | Dart, Flutter, Riverpod, Kotlin, Jetpack Compose, Android platform channels |
| Data & sync | SQL, SQLite, Drift, Hive, PostgreSQL, Supabase, Firebase Auth, Cloud Firestore |
| Web & APIs | TypeScript, JavaScript, React, Next.js, HTML, CSS, Python, Flask |
| Testing & tooling | Git, Docker, Playwright, pytest, Node.js test runner |

**Coursework** includes data structures, algorithms, software architecture, database design, networking, cloud infrastructure, information security, statistics and operations research. [More coursework ↗](https://portafolio-ng-gamma.vercel.app/#studies)

**In progress** · CS50x — Introduction to Computer Science
