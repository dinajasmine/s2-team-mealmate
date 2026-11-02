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