# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Imperative UI means we manually tell the browser step by step what to create, change or update. In React, declarative UI means we describe how the interface should look and the React would handles the updates for us.

2. Why must a component name start with a capital letter?
React can recognise it as a custom component instead of a normal HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?
A fragment allows us to group multiple JSX elements without adding an extra HTML element to the page. <div> will be use when theree is no additional container needed in the HTML structure.

4. Name one benefit of splitting the UI into small components.
It easier to reuse the same component in different parts of the application.


# Week 6 reflection
1. What happens when I click Place Order?
    - When I click Place Order, `CheckoutForm` first validates the information and calls `handlePlaceOrder()` in `CartPage`. 
    - This function calls `placeOrders()` from `orders.js`, which groups the cart items by vendor and prepares the order documents. 
    - The orders are then saved to Firestore using `writeBatch()` and `batch.commit()`. 
    - On the Orders page, `useMyOrders()` calls `subscribeToMyOrders()` to listen for orders belonging to the logged-in user. 
    - Firestore uses `onSnapshot()` to detect new orders and automatically updates the page through `setOrders`. 
    - I do not manually call `setOrders` because the real-time Firestore listener handles the updates.


2. Why this shape?
    - The `orders` collection is stored at the top level because orders belong to students and may involve different vendors. 
    - This makes it easier to retrieve all orders belonging to one student using `studentUid`. 
    - Each order stores `vendorName` so the vendor's name remains available without looking up the vendor document again. 
    - It also copies each item's name and price so the order history remains accurate even if the menu item is later changed or deleted.


3. Personal Feature – Dietary Tags
    - My personal feature is the dietary tag filter. 
    - Its data is stored in `vendors/{vendorId}/menu/{itemId}` under the `tags` field, which contains an array of tags for each menu item. 
    - The data is retrieved using Firestore's `array-contains-any` query. - The line responsible for filtering is: `where('tags', 'array-contains-any', selectedTags)`


4. 3 Bug Encountered and Fixed
    - I encountered a Firebase error stating that a non-empty array was required for `array-contains-any`. 
    - The cause was an incorrect parameter order in the `subscribeToMenu()` function. 
    - I corrected the function declaration in `vendors.js` to match the arguments passed from `useVendor.js`. 
    - After the correction, the dietary filters worked correctly.


# Week 7 reflection
1. One rule from your firestore.rules (the order or the menu rule)
    - allow write: if isAdmin() || (signedIn() && vendorOwn(vendorId == request.auth.uid);
    - Allow write statement controls who can add, update or delete menu items
    - isAdmin() condition is to allows administrators to manage menu items
    - signedIn() condition is to checks that the user has logged in
    - vendorOwner(vendorId) == request.auth.uid condition is to checks whether the logged-in user owns that particular shop
    - Only administrators and the actual shop owner can modify the menu
    - Students and other users are denied access because they do not meet either condition

2. Who can read and  write?
    a. users
        - Read: can read their own profile and admin can read all profiles
        - Write: user can create and update their own profile without changing their role while admin can create, update and delete profiles
    b. vedors
        - Read: everyone can read approved shops while admin and the shop owner can also read their own relevant shop documents
        - Write: admin can create, update and delete shops. A signed-in user can apply for a shop and an owner can update their shop without changing its owner or approval status
    c. menu
        - Read: everyone can read menu items
        - Write: admin and the owner of the shop can add, update and delete menu items
    d. orders
        - Read: students can read their own orders while vendors can read orders belonging to their shop and admin can read all orders
        - Write: students can create their own orders, update their pickup time while the order is received and cancel their own received orders. Vendors can only update the order status

3. Why hiding buttons is not enough to stop a student changing a menu price?
    - Users can still try to access Firestore directly or modify requests outside the application interface
    - React controls what users see but it does not provide database security
    - Firestore security rules protect the actual data by checking the user's identity, role and permissions before allowing a request
    - In CampusEats, only an admin or the owner of a shop can modify its menu items
    - This is to prevents students from changing menu prices even if they try to bypass the interface