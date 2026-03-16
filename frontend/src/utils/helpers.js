// helpers.js

// Example 1: Capitalize first letter
export function capitalizeFirstLetter(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Example 2: Format date
export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Example 3: Check if a value is empty
export function isEmpty(value) {
  return value === null || value === undefined || value === '';
}