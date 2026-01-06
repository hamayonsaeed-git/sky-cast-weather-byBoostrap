// --- CONFIGURATION ---
let apiKey = '054ad2b915de587d1378951bbef29a87';

// --- ELEMENT REFERENCES ---
const conditionWeather = document.getElementById("condition");
const TemperatureWeather = document.getElementById("temperature");
const feelWeather = document.getElementById("feel");
const locationWeather = document.getElementById("location");
const searchInput = document.getElementById("search");
const searchButton = document.getElementById("search-button"); 
const famousLocationDropdown = document.querySelector('.dropdown-menu'); 


/**
 * Fetches the current weather data for a specified city from OpenWeatherMap.
 * @param {string} city - The name of the city (e.g., "Lahore").
 */
async function getWeatherForCity(city) {
    if (!city) {
        console.error("No city name provided.");
        return;
    }
    
    const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
    
    // Construct the full URL using the city name, your API key, and metric units
    let url = `${BASE_URL}?q=${city}&appid=${apiKey}&units=metric`;

    console.log(`\n--- Searching for: ${city} ---`);
    locationWeather.innerText = `Searching for ${city}...`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            const errorData = await response.json();
            
            locationWeather.innerText = `City Not Found.`; 
            
            if (response.status === 401) {
                console.error("🔴 API KEY CHECK FAILED: 401 Unauthorized.");
            } else {
                console.error(`🔴 API Error (${response.status}): ${errorData.message}`);
            }
            return;
        }

        const data = await response.json();
        
        // --- DATA EXTRACTION ---
        const temp = data.main.temp.toFixed(1);
        const description = data.weather[0].description.toUpperCase();
        const windSpeed = data.wind.speed.toFixed(1);
        const name = data.name;

        console.log("✅ Data Received successfully.");
        
        // --- UPDATING HTML ELEMENTS ---
        locationWeather.innerText = name; 
        TemperatureWeather.innerText = `${temp}°C`;
        feelWeather.innerText = `${windSpeed} m/s`; // Displaying wind speed in the 'feel' card
        conditionWeather.innerText = description; 

    } catch (error) {
        console.error("\n❌ Network Error:", error.message);
        locationWeather.innerText = "Connection Error";
    }
}


/**
 * Handles the click on the search button.
 * Prevents form submission and calls the API with the input value.
 */
function handleSearchClick(event) {
    // PREVENTS PAGE REFRESH (The crucial fix!)
    event.preventDefault(); 
    let searchValue = searchInput.value.trim(); 
    
    if (searchValue) {
        getWeatherForCity(searchValue);
        searchInput.value = ''; // Clear the input after searching
    } else {
        locationWeather.innerText = "Please enter a city.";
        console.log("Search value is empty.");
    }
}


/**
 * Handles clicks on the famous location dropdown using Event Delegation.
 */
function handleDropdownClick(event) {
    // Check if the clicked element is a link (<a>) within the dropdown list
    if (event.target.tagName === 'A' && event.target.closest('.dropdown-menu')) {
        
        // Extract the city name from the link's text content
        let selectedCity = event.target.innerText.trim();
        
        // Ensure it's not an empty string or the divider placeholder
        if (selectedCity && selectedCity.length > 1) { 
            getWeatherForCity(selectedCity);
        }
    }
}


// --- INITIALIZATION AND EVENT LISTENERS ---

// 1. Search button listener
searchButton.addEventListener('click', handleSearchClick);

// 2. Dropdown menu listener
famousLocationDropdown.addEventListener('click', handleDropdownClick);

// 3. Optional default city search when the page first loads
getWeatherForCity("lahore");