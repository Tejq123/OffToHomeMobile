import { create } from 'twrnc';

// Create a custom tailwind instance with project configuration
// Falls back gracefully if tailwind.config.js is not loaded
let twInstance;
try {
  twInstance = create(require('../../tailwind.config.js'));
} catch (e) {
  twInstance = create();
}

export const tw = twInstance;
export default tw;
