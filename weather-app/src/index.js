// Main application entry point
import './style.css';
import { getWeatherData } from './weatherAPI';
import { processWeatherData } from './dataProcessor';
import { displayWeatherData, displayError, showLoading, toggleTemperatureUnit } from './domHandler';

/**
 * Handles the form submission
 * @param {Event} event - Form submit event
 */
async function handleFormSubmit(event) {
    event.preventDefault();
    
    const locationInput = document.getElementById('locationInput');
    const location = locationInput.value.trim();
    
    if (!location) {
        displayError('Please enter a location');
        return;
    }
    
    // Show loading spinner
    showLoading();
    
    try {
        // Fetch weather data
        const rawData = await getWeatherData(location);
        
        // Process the data
        const processedData = processWeatherData(rawData);
        
        // Display the data
        displayWeatherData(processedData);
        
        // Clear input
        locationInput.value = '';
        
    } catch (error) {
        displayError(error.message);
    }
}

/**
 * Initialize the application
 */
function init() {
    console.log('Weather App initialized');
    
    // Get form element
    const weatherForm = document.getElementById('weatherForm');
    
    // Add event listener for form submission
    weatherForm.addEventListener('submit', handleFormSubmit);
    
    // Add event listener for unit toggle button
    const unitToggle = document.getElementById('unitToggle');
    unitToggle.addEventListener('click', toggleTemperatureUnit);
    
    console.log('Form listener attached. Ready to fetch weather data!');
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
