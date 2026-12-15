# s1-team-mealmate · Section 2 · Group 10
CampusEats for IIUM: one app, every member's shop.
Live: https://s1-team-mealmate.web.app (link after deploy)

## Members
| Matric  | Role       | Shop                 | Feature                  | Branch               | Folder                    |
|---------|------------|----------------------|--------------------------|----------------------|---------------------------|
| 2419290 | Setup lead | D'Jasmine & Co.          | Ratings and review                | feature-ratings      | src/features/ratings      |
| 2410946 | Member     | Kafe Mahallah Maryam | opening hours & sold out | feature-availability | src/features/availability |
| 2415830 | Member     | Kafe Mahallah Asma | queue estimator | feature-estimator | src/features/estimator |
| 2413486 | Member | Purrfect Cafe | Allergen and halal info | feature-allergens | src/features/allergens |
| 2419550 | Member     | Kafe Mahallah Hafsah | favourites | feature-favourites | src/features/favourites |



## Features
| Feature                  | Problem it solves (who it helps) | Screen / route | Firestore data                | Offline strategy      |
|--------------------------|----------------------------------|----------------|-------------------------------|-----------------------|
| Rating and reviews | Helps students choose a better shop and vendors improve their shop | /orders and /vendors/:id | reviews/{orderId} with shopId, orderId, studentUid, stars (1 to 5), text, createdAt | Cache the shop page and its reviews list so they still show offline
| Opening hours & sold out | Helps students avoid visiting or ordering from closed stalls or ordering unavailable menu items| /vendor, /shop/:id| vendors/{vendorId} (openHours, isOpen), vendors/{vendorId}/menu/{itemId} (available)| Stale-While-Revalidate
| Queue Estimbator | Helps students estimbate time to get the food before buying | /order /vendor, /shop/:id| vendors/{vendorId} (prepMinutes), plus open orders| Cache the latest estimated preparation time and display it as potentially outdated when offline
| Allergen and halal info | Helps students with allergies or halal needs see which dishes are safe or suitable, and lets vendors label their menu | /shop/:id (badges and allergen filter), /vendor (edit labels) | vendors/{vendorId}/menu/{itemId} (allergens, halal) | Cache the menu so badges and the allergen filter still work offline
| Favourites | Helps students to save favourite items and reorder them fast| /favourites, /orders /vendor| users/{uid}/favourites/{favId} (vendorId, itemId, addedAt) | Save favourites on the user's device so they work offline. Update the screen instantly when a user taps a favourite, and sync the data when the internet is back

## Run it
1. git clone <[repo URL](https://github.com/dinajasmine/s2-team-mealmate.git)> && cd s1-team-mealmate
2. npm install
3. Create .env.local with the VITE_FIREBASE_* keys (from the group chat, never on GitHub)
4. npm run dev

## Test accounts (for the demo; passwords shared privately)
| Role    | Email                   |
|---------|-------------------------|
| Admin   | admin@test.com          |
| Vendor  | vendor-mealmate@test.com |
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
