/**
 * Main Application Module
 * Handles core application logic and DOM interactions
 */

import { formatDate, generateId, capitalize } from './utils.js';

// Application state
const state = {
  items: [],
  initialized: false
};

/**
 * Initializes the application
 * Sets up event listeners and renders initial content
 */
function init() {
  if (state.initialized) return;
  
  console.log('Application initialized');
  state.initialized = true;
  
  // Set up event listeners
  setupEventListeners();
  
  // Render initial content
  render();
}

/**
 * Sets up DOM event listeners
 */
function setupEventListeners() {
  const form = document.getElementById('item-form');
  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
}

/**
 * Handles form submission
 * @param {Event} event - The submit event
 */
function handleFormSubmit(event) {
  event.preventDefault();
  
  const input = document.getElementById('item-input');
  if (!input || !input.value.trim()) return;
  
  // Create new item
  const newItem = {
    id: generateId(),
    text: capitalize(input.value.trim()),
    createdAt: new Date()
  };
  
  // Add to state and re-render
  state.items.push(newItem);
  input.value = '';
  render();
}

/**
 * Removes an item from the list
 * @param {string} id - The item ID to remove
 */
function removeItem(id) {
  state.items = state.items.filter(item => item.id !== id);
  render();
}

/**
 * Renders the item list to the DOM
 */
function render() {
  const list = document.getElementById('item-list');
  if (!list) return;
  
  // Clear existing content
  list.innerHTML = '';
  
  // Render each item
  state.items.forEach(item => {
    const li = document.createElement('li');
    li.className = 'item';
    li.innerHTML = `
      <span class="item-text">${item.text}</span>
      <span class="item-date">${formatDate(item.createdAt)}</span>
      <button class="item-remove" data-id="${item.id}">Remove</button>
    `;
    
    // Add remove button listener
    const removeBtn = li.querySelector('.item-remove');
    removeBtn.addEventListener('click', () => removeItem(item.id));
    
    list.appendChild(li);
  });
  
  // Update item count
  const count = document.getElementById('item-count');
  if (count) {
    count.textContent = `${state.items.length} item${state.items.length !== 1 ? 's' : ''}`;
  }
}

// Make removeItem available globally for inline handlers if needed
window.removeItem = removeItem;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);

export { init, state };
