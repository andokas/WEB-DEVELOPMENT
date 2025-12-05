// Data processing module
// Processes raw weather API data and returns only what we need

/**
 * Processes raw weather data from API
 * @param {Object} rawData - Raw data from OpenWeatherMap API
 * @returns {Object} Processed weather data with only required fields
 */
export function processWeatherData(rawData) {
    console.log('Processing weather data...');
    
    const processedData = {
        location: {
            city: rawData.name,
            country: rawData.sys.country,
        },
        temperature: {
            current: Math.round(rawData.main.temp),
            feelsLike: Math.round(rawData.main.feels_like),
            min: Math.round(rawData.main.temp_min),
            max: Math.round(rawData.main.temp_max),
        },
        weather: {
            main: rawData.weather[0].main,
            description: rawData.weather[0].description,
            icon: rawData.weather[0].icon,
        },
        details: {
            humidity: rawData.main.humidity,
            pressure: rawData.main.pressure,
            windSpeed: rawData.wind.speed,
            windDeg: rawData.wind.deg,
        },
        timestamp: rawData.dt,
        timezone: rawData.timezone,
    };
    
    console.log('Processed weather data:', processedData);
    
    return processedData;
}

/**
 * Formats the timestamp to a readable date string
 * @param {number} timestamp - Unix timestamp
 * @param {number} timezone - Timezone offset in seconds
 * @returns {string} Formatted date string
 */
export function formatDate(timestamp, timezone) {
    const date = new Date((timestamp + timezone) * 1000);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleString('en-US', options);
}

/**
 * Gets the appropriate weather icon URL
 * @param {string} iconCode - Icon code from API
 * @returns {string} Full URL to weather icon
 */
export function getWeatherIconUrl(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}
