# Search List (React)

A simple React component that displays a searchable list of items using an input box. Built as a hands-on learning exercise following a step-by-step approach: static UI first, then filtering logic added incrementally.

## Features

- Search input box bound to state (`searchTerm`)
- Static list of items rendered from an array
- (Next step) Filter logic to show only matching items as the user types

## Tech Stack

- React (useState hook)
- Tailwind CSS for styling

## Project Structure

```
SearchList.jsx   # Main component: input + filtered list
```

## How It Works (Current Stage)

1. `searchTerm` state holds the current value typed in the input box.
2. `items` is a static array of strings.
3. The list currently renders **all** items (filtering not yet applied).

## Next Step (To Do)

Implement `.filter()` on the `items` array so only items matching `searchTerm` are shown:

```js
const filteredItems = items.filter((item) =>
  item.toLowerCase().includes(searchTerm.toLowerCase())
);
```

Then map over `filteredItems` instead of `items` in the JSX.

## Learning Approach

This project follows a hints-first learning method:
- Build the static version first
- Add functionality one feature at a time
- Write code independently, then review and refine

## Author

Somanath — Frontend Developer (React)