# Starter Project Example

A clean, minimal JavaScript project demonstrating good code organization and structure. This repository serves as a portfolio example or starting point for new projects.

## Description

This is a simple item manager application built with vanilla JavaScript, HTML, and CSS. It showcases:

- Clean folder structure
- Modular JavaScript with ES6 modules
- Well-commented, readable code
- Separation of concerns (utilities, application logic, styling)
- No external dependencies or frameworks

The application allows users to add and remove items from a list, demonstrating basic DOM manipulation and state management patterns.

## Features

- **Add Items** - Enter text and add items to a list
- **Remove Items** - Delete items with a single click
- **Item Counter** - Displays the current number of items
- **Date Tracking** - Each item shows when it was created
- **Responsive Design** - Clean UI that works on all screen sizes

## Project Structure

```
starter-project-example/
├── index.html          # Main HTML entry point
├── README.md           # Project documentation
└── src/
    ├── app.js          # Main application logic
    ├── utils.js        # Reusable utility functions
    └── styles.css      # Application styles
```

## Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/elofc/starter-project-example.git
   ```

2. **Navigate to the project folder**
   ```bash
   cd starter-project-example
   ```

3. **Open in browser**
   
   Simply open `index.html` in your web browser. No build step or server required.

   Alternatively, use a local development server:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js (npx)
   npx serve
   ```

## Usage

1. Open the application in your browser
2. Type an item name in the input field
3. Click "Add" or press Enter to add the item
4. Click "Remove" on any item to delete it
5. The item count updates automatically

### Code Examples

**Using utility functions:**
```javascript
import { formatDate, capitalize, generateId } from './src/utils.js';

const id = generateId();           // "a1b2c3d"
const name = capitalize("hello");  // "Hello"
const date = formatDate(new Date()); // "January 12, 2026"
```

**Application state management:**
```javascript
// State is managed in a simple object
const state = {
  items: [],
  initialized: false
};

// Items are added with unique IDs
state.items.push({
  id: generateId(),
  text: "New Item",
  createdAt: new Date()
});
```

## License

This project is open source and available for personal and educational use.
