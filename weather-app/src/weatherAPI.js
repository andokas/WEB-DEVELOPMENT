// Weather API module
// Using OpenWeatherMap API to fetch weather data

const API_KEY = '25b64fb9e09bcce060a56f7f1b06fa83';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Fetches weather data for a given location
 * @param {string} location - City name or coordinates
 * @returns {Promise<Object>} Raw weather data from API
 */
export async function getWeatherData(location) {
    try {
        const url = `${BASE_URL}?q=${encodeURIComponent(location)}&appid=${API_KEY}&units=metric`;
        
        console.log('Fetching weather data for:', location);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Location not found. Please try another city.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your configuration.');
            } else {
                throw new Error('Failed to fetch weather data. Please try again.');
            }
        }
        
        const data = await response.json();
        console.log('Raw weather data:', data);
        
        return data;
    } catch (error) {
        console.error('Error fetching weather data:', error);
        throw error;
    }
}

/**
 * Fetches weather data by coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Raw weather data from API
 */
export async function getWeatherByCoordinates(lat, lon) {
    try {
        const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        
        console.log('Fetching weather data for coordinates:', lat, lon);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Failed to fetch weather data for your location.');
        }
        
        const data = await response.json();
        console.log('Raw weather data:', data);
        
        return data;
    } catch (error) {
        console.error('Error fetching weather data:', error);
        throw error;
    }
}
