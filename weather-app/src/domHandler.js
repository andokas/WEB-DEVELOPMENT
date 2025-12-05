// DOM manipulation module
// Handles displaying weather data in the UI

import { formatDate, getWeatherIconUrl } from './dataProcessor';

// Store current weather data and unit
let currentWeatherData = null;
let currentUnit = 'celsius';

/**
 * Shows the loading spinner
 */
export function showLoading() {
    const loading = document.getElementById('loadingSpinner');
    const weatherDisplay = document.getElementById('weatherDisplay');
    const errorDisplay = document.getElementById('errorDisplay');
    
    loading.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
    errorDisplay.classList.add('hidden');
}

/**
 * Hides the loading spinner
 */
export function hideLoading() {
    const loading = document.getElementById('loadingSpinner');
    loading.classList.add('hidden');
}

/**
 * Converts Celsius to Fahrenheit
 * @param {number} celsius - Temperature in Celsius
 * @returns {number} Temperature in Fahrenheit
 */
function celsiusToFahrenheit(celsius) {
    return Math.round((celsius * 9/5) + 32);
}

/**
 * Converts Fahrenheit to Celsius
 * @param {number} fahrenheit - Temperature in Fahrenheit
 * @returns {number} Temperature in Celsius
 */
function fahrenheitToCelsius(fahrenheit) {
    return Math.round((fahrenheit - 32) * 5/9);
}

/**
 * Gets current temperature based on unit
 * @param {Object} weatherData - Weather data object
 * @param {string} unit - 'celsius' or 'fahrenheit'
 * @returns {number} Temperature in requested unit
 */
function getTemperature(weatherData, unit) {
    if (unit === 'fahrenheit') {
        return celsiusToFahrenheit(weatherData.temperature.current);
    }
    return weatherData.temperature.current;
}

/**
 * Gets feels like temperature based on unit
 * @param {Object} weatherData - Weather data object
 * @param {string} unit - 'celsius' or 'fahrenheit'
 * @returns {number} Temperature in requested unit
 */
function getFeelsLike(weatherData, unit) {
    if (unit === 'fahrenheit') {
        return celsiusToFahrenheit(weatherData.temperature.feelsLike);
    }
    return weatherData.temperature.feelsLike;
}

/**
 * Displays weather data on the page
 * @param {Object} weatherData - Processed weather data
 */
export function displayWeatherData(weatherData) {
    // Store weather data for unit conversion
    currentWeatherData = weatherData;
    
    // Hide loading and error displays
    hideLoading();
    const errorDisplay = document.getElementById('errorDisplay');
    errorDisplay.classList.add('hidden');
    
    // Update location
    const cityName = document.getElementById('cityName');
    cityName.textContent = `${weatherData.location.city}, ${weatherData.location.country}`;
    
    // Update date
    const currentDate = document.getElementById('currentDate');
    currentDate.textContent = formatDate(weatherData.timestamp, weatherData.timezone);
    
    // Update temperature
    const temp = document.getElementById('temp');
    temp.textContent = getTemperature(weatherData, currentUnit);
    
    // Update temperature unit
    const tempUnit = document.getElementById('tempUnit');
    tempUnit.textContent = currentUnit === 'celsius' ? '°C' : '°F';
    
    // Update weather icon using dynamic import
    const weatherIcon = document.getElementById('weatherIcon');
    weatherIcon.src = getWeatherIconUrl(weatherData.weather.icon);
    weatherIcon.alt = weatherData.weather.description;
    
    // Update weather description
    const weatherDescription = document.getElementById('weatherDescription');
    weatherDescription.textContent = weatherData.weather.description;
    
    // Update details
    const feelsLike = document.getElementById('feelsLike');
    const unitSymbol = currentUnit === 'celsius' ? '°C' : '°F';
    feelsLike.textContent = `${getFeelsLike(weatherData, currentUnit)}${unitSymbol}`;
    
    const humidity = document.getElementById('humidity');
    humidity.textContent = `${weatherData.details.humidity}%`;
    
    const windSpeed = document.getElementById('windSpeed');
    windSpeed.textContent = `${weatherData.details.windSpeed} m/s`;
    
    const pressure = document.getElementById('pressure');
    pressure.textContent = `${weatherData.details.pressure} hPa`;
    
    // Show weather display
    const weatherDisplay = document.getElementById('weatherDisplay');
    weatherDisplay.classList.remove('hidden');
}

/**
 * Displays an error message
 * @param {string} message - Error message to display
 */
export function displayError(message) {
    hideLoading();
    
    const weatherDisplay = document.getElementById('weatherDisplay');
    weatherDisplay.classList.add('hidden');
    
    const errorDisplay = document.getElementById('errorDisplay');
    const errorMessage = document.getElementById('errorMessage');
    
    errorMessage.textContent = message;
    errorDisplay.classList.remove('hidden');
}

/**
 * Toggles between Celsius and Fahrenheit
 */
export function toggleTemperatureUnit() {
    if (!currentWeatherData) return;
    
    // Toggle unit
    currentUnit = currentUnit === 'celsius' ? 'fahrenheit' : 'celsius';
    
    // Update display
    const temp = document.getElementById('temp');
    temp.textContent = getTemperature(currentWeatherData, currentUnit);
    
    const tempUnit = document.getElementById('tempUnit');
    tempUnit.textContent = currentUnit === 'celsius' ? '°C' : '°F';
    
    const feelsLike = document.getElementById('feelsLike');
    const unitSymbol = currentUnit === 'celsius' ? '°C' : '°F';
    feelsLike.textContent = `${getFeelsLike(currentWeatherData, currentUnit)}${unitSymbol}`;
    
    // Update button text
    const unitToggle = document.getElementById('unitToggle');
    unitToggle.textContent = currentUnit === 'celsius' ? 'Switch to °F' : 'Switch to °C';
}
