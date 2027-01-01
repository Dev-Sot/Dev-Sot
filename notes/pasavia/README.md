[Profile](../../README.md) · [Español](./estudio.md) · [Runnable example](./progress.test.mjs)

# When a backup counts the same answer twice

In [Pasavia](../../assets/profile/pasavia.jpg), a learner can practice without an account and sync later. Consider one learner, one day and one number on the screen — the number of questions answered.

A phone uploads a backup after 10 answers. The learner answers two more questions offline. When the phone reconnects, the two copies say **12** and **10**. Adding them would give 22. Those first ten answers are in both copies.

## A simple rule for overlapping backups

One option is to keep the **larger daily count**. If the same backup arrives twice, the screen still shows 12. The order of the copies makes no difference. This works well when one copy extends the other and the count only goes up.

## Where a single count falls short

Imagine two devices send the same pair of numbers. The history behind those numbers matters.

| History | Phone | Tablet | Distinct answers |
| --- | ---: | ---: | ---: |
| Both start at 10. The phone adds 2 and the tablet adds 3 offline. | 12 | 13 | **15** |
| The tablet receives all 12 answers from the phone, then adds 1. | 12 | 13 | **13** |

The server sees `(12, 13)` either way. **No function of those two totals alone can give the right answer in both cases.** Taking the maximum gives 13 in both histories. It avoids counting retries twice but can miss independent work.

## An alternative for simultaneous offline use

The example below explores a different design. Each installation increments its own counter and carries a copy of the others. For each writer, keep the higher value. Then add the writers' counts.

| Copy | Answers from phone | Answers from tablet | Total |
| --- | ---: | ---: | ---: |
| Phone | 12 | 0 | 12 |
| Tablet | 10 | 3 | 13 |
| After sync | 12 | 3 | **15** |
| After replaying the tablet backup | 12 | 3 | **15** |

This is a grow-only counter. It preserves both increments at the cost of storing one value per writer per day. Writers need distinct, stable IDs. A reinstall must not reuse an ID with a reset counter. Deletions and corrections would need a separate design.

## Reproduce the comparison

[Five tests](./progress.test.mjs) cover retries, ordering, grouping, the two histories above and a delayed third device. The example uses synthetic data and runs independently of the app, with no Firebase connection or packages to install.

From the root of this repository, run with Node.js 22 or later.

```sh
node --test notes/pasavia/progress.test.mjs
```
