# AI usage log

## Week 1
- Tool(s):- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:


## Week 2
- Tool(s): ChatGPT
- What I asked for: Help fixing a Vite error in Header.jsx stating that cartCount had already been declared. I also asked for help understanding how cartCount works with the cart state in App.jsx.
- What I kept, changed or rejected, and why: I kept the suggested fix of removing const cartCount = 0 from Header.jsx because cartCount was already received as a prop from App.jsx. This allows the header to display the actual number of items in the cart.
- One thing the AI got wrong and how I fixed it:The initial example used simplified JSX that did not include my original header structure. I kept my original JSX and applied only the necessary change to avoid the duplicate declaration error.

## Week 3
- Tool(s): Gemini
- What I asked for: Help understanding JSON data fetching, cart management, and tag-based menu filtering in React.
- What I kept, changed or rejected, and why: I kept the explanations that helped me understand how useEffect, useState, and array methods work in my application.
- One thing the AI got wrong and how I fixed it: The initial explanation did not clearly distinguish menu tags from dietary tags, so I checked my code and corrected my understanding.

## Week 4
- Tool(s): Gemini
- What I asked for: Help troubleshooting React Router errors in my CampusEats project, including a Vite error saying it could not resolve `react-router` and a blank page after setting up the routes.
- What I kept, changed or rejected, and why: I followed the troubleshooting steps to check the installed React Router packages, correct the import statements, and restart the Vite development server using `npm run dev -- --force`.
- One thing the AI got wrong and how I fixed it: The initial instructions were inconsistent about using `react-router` and `react-router-dom`. I checked the installed packages and referred to my lecturer's lab instructions to use the correct imports.

## Week 5
- Tool(s): Gemini
- What I asked for: Help troubleshooting a blank white page that appeared on my CampusEats website after completing the Firebase Authentication implementation.
- What I kept, changed or rejected, and why: I followed the suggested troubleshooting steps to identify the cause of the blank page by checking my code, Firebase configuration and browser console.
- One thing the AI got wrong and how I fixed it: The initial troubleshooting steps did not identify the actual error immediately, so I used the browser's DevTools Console to find the errors and continue debugging.

## Week 6
- Tool(s): Gemini
- What I asked for: Help implementing my dietary tag filtering feature using Firestore.
- What I kept, changed or rejected, and why: Kept the suggested code but adjusted it to match my existing project structure.
- One thing the AI got wrong and how I fixed it: The AI used the wrong parameter order in subscribeToMenu(), causing a Firebase error. I corrected the parameter order in vendors.js to match useVendor.js.

## Week 7
- Tool(s): Gemini
- What I asked for: Help implementing user roles, vendor registration and approval, the vendor dashboard, menu management and dietary tags
- What I kept, changed or rejected, and why: I used the suggested code as a guide and adapted it to my existing CampusEats project structure. I also checked the Firestore rules against the functions used in my React components.
- One thing the AI got wrong and how I fixed it: The initial menu subscription approach did not match the parameters required by my existing subscribeToMenu() function. I kept subscribeToAllMenu() for the vendor dashboard instead because it retrieves all menu items without requiring dietary filter parameters.