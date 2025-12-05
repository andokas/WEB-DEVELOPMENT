import './styles.css';
import { loadHome } from './modules/home.js';
import { loadMenu } from './modules/menu.js';
import { loadContact } from './modules/contact.js';

// Load home page by default
loadHome();

// Set up event listeners for navigation
const homeBtn = document.getElementById('home-btn');
const menuBtn = document.getElementById('menu-btn');
const contactBtn = document.getElementById('contact-btn');

homeBtn.addEventListener('click', () => {
  loadHome();
});

menuBtn.addEventListener('click', () => {
  loadMenu();
});

contactBtn.addEventListener('click', () => {
  loadContact();
});