# s1-team-mealmate · Section 2 · Group 10
CampusEats for IIUM: one app, every member's shop.
Live: https://s1-team-mealmate.web.app 

## Members
| Matric  | Role       | Shop                 | Feature                  | Branch               | Folder                    |
|---------|------------|----------------------|--------------------------|----------------------|---------------------------|
| 2416464 | Setup lead | Kopi Dahlia          | Ratings                  | feature-ratings      | src/features/ratings      |
| 2410946 | Member     | Kafe Mahallah Maryam | opening hours & sold out | feature-availability | src/features/availability |

## Features
| Feature                  | Problem it solves (who it helps) | Screen / route | Firestore data                | Offline strategy      |
|--------------------------|----------------------------------|----------------|-------------------------------|-----------------------|
| Opening hours & sold out | Students may visit or order from | /vendor        |vendors/{vendorId} (openHours, |Stale-While-Revalidate |
|                          | stalls that are closed or have   | and            |isOpen), vendors/{vendorId}/   |                       |
|                          | sold-out items                   | /shop/:id      |menu/{itemId} (available)      |                       |
|--------------------------|----------------------------------|----------------|-------------------------------|-----------------------|
|                          |                                  |                |                               |                       |

## Run it
1. git clone <[repo URL](https://github.com/dinajasmine/s2-team-mealmate.git)> && cd s1-team-mealmate
2. npm install
3. Create .env.local with the VITE_FIREBASE_* keys (from the group chat, never on GitHub)
4. npm run dev

## Test accounts (for the demo; passwords shared privately)
| Role    | Email                   |
|---------|-------------------------|
| Admin   | admin@test.com          |
| Vendor  | vendor-2416464@test.com |
| Student | student@test.com        |

## Tech
React 19 + Vite · React Router · Context API · Firebase Auth, Firestore, Hosting · vite-plugin-pwa (Workbox)

## Releases
- v1.0 (13 Dec): every shop + every feature (screen, data, rule)
- v1.1 (27 Dec): installable, every feature works offline

## AI use
See AI_USAGE.md (each member logs their own entries under their matric).

<!-- Rules: every member's matric must be in the Members table (the status check reads it).
     Matric numbers and test emails only: no names, phone numbers, real emails or passwords. -->
