// Geoapify API Key - Using the provided working API key
const GEOAPIFY_API_KEY = 'e5bbd9749f4a48cdbd4c39f1d525fca2';

// Mood definitions with specific Geoapify categories
const moods = [
    {
        id: 'work_study',
        name: 'Work / Study',
        icon: 'fas fa-laptop',
        categories: ['accommodation', 'commercial', 'education'],
        placeTypes: ['Coworking Space', 'Library', 'Cafe', 'Study Center']
    },
    {
        id: 'date_romantic',
        name: 'Date / Romantic',
        icon: 'fas fa-heart',
        categories: ['catering', 'entertainment', 'tourism'],
        placeTypes: ['Restaurant', 'Park', 'Cinema', 'Fine Dining']
    },
    {
        id: 'quick_bite',
        name: 'Quick Bite',
        icon: 'fas fa-hamburger',
        categories: ['catering.fast_food', 'catering', 'commercial.food_and_drink'],
        placeTypes: ['Fast Food', 'Restaurant', 'Cafe', 'Food Court']
    },
    {
        id: 'budget_friendly',
        name: 'Budget Friendly',
        icon: 'fas fa-wallet',
        categories: ['catering', 'commercial', 'commercial.supermarket'],
        placeTypes: ['Restaurant', 'Supermarket', 'Local Market', 'Affordable Eatery']
    },
    {
        id: 'chill_relax',
        name: 'Chill / Relax',
        icon: 'fas fa-couch',
        categories: ['leisure', 'catering.cafe', 'natural'],
        placeTypes: ['Park', 'Cafe', 'Spa', 'Garden']
    },
    {
        id: 'family_outing',
        name: 'Family Outing',
        icon: 'fas fa-users',
        categories: ['leisure', 'entertainment', 'tourism'],
        placeTypes: ['Park', 'Zoo', 'Amusement Park', 'Family Restaurant']
    },
    {
        id: 'party_night',
        name: 'Party / Night Out',
        icon: 'fas fa-glass-cheers',
        categories: ['catering.bar', 'catering.pub', 'entertainment'],
        placeTypes: ['Bar', 'Pub', 'Nightclub', 'Lounge']
    },
    {
        id: 'healthy_fitness',
        name: 'Healthy / Fitness',
        icon: 'fas fa-running',
        categories: ['sport', 'leisure', 'commercial.health_and_beauty'],
        placeTypes: ['Fitness Centre', 'Park', 'Health Food', 'Yoga Studio']
    }
];

// Category to icon mapping
const categoryIconMap = {
    'catering': 'fas fa-utensils',
    'catering.restaurant': 'fas fa-utensils',
    'catering.cafe': 'fas fa-coffee',
    'catering.bar': 'fas fa-cocktail',
    'catering.pub': 'fas fa-beer',
    'catering.fast_food': 'fas fa-hamburger',
    'commercial': 'fas fa-store',
    'commercial.supermarket': 'fas fa-shopping-cart',
    'commercial.food_and_drink': 'fas fa-utensils',
    'commercial.health_and_beauty': 'fas fa-spa',
    'leisure': 'fas fa-tree',
    'entertainment': 'fas fa-theater-masks',
    'entertainment.cinema': 'fas fa-film',
    'entertainment.nightclub': 'fas fa-music',
    'sport': 'fas fa-running',
    'sport.fitness_centre': 'fas fa-dumbbell',
    'education': 'fas fa-book',
    'education.library': 'fas fa-book',
    'tourism': 'fas fa-camera',
    'accommodation': 'fas fa-hotel',
    'natural': 'fas fa-mountain',
    'default': 'fas fa-map-marker-alt'
};

// Major Indian cities for reference
const indianCities = {
    'mumbai': { lat: 19.0760, lng: 72.8777, name: 'Mumbai, Maharashtra' },
    'delhi': { lat: 28.6139, lng: 77.2090, name: 'Delhi' },
    'bangalore': { lat: 12.9716, lng: 77.5946, name: 'Bangalore, Karnataka' },
    'chennai': { lat: 13.0827, lng: 80.2707, name: 'Chennai, Tamil Nadu' },
    'kolkata': { lat: 22.5726, lng: 88.3639, name: 'Kolkata, West Bengal' },
    'hyderabad': { lat: 17.3850, lng: 78.4867, name: 'Hyderabad, Telangana' },
    'pune': { lat: 18.5204, lng: 73.8567, name: 'Pune, Maharashtra' },
    'ahmedabad': { lat: 23.0225, lng: 72.5714, name: 'Ahmedabad, Gujarat' },
    'jaipur': { lat: 26.9124, lng: 75.7873, name: 'Jaipur, Rajasthan' },
    'lucknow': { lat: 26.8467, lng: 80.9462, name: 'Lucknow, Uttar Pradesh' },
    'patna': { lat: 25.5941, lng: 85.1376, name: 'Patna, Bihar' },
    'bhopal': { lat: 23.2599, lng: 77.4126, name: 'Bhopal, Madhya Pradesh' },
    'chandigarh': { lat: 30.7333, lng: 76.7794, name: 'Chandigarh' },
    'dehradun': { lat: 30.3165, lng: 78.0322, name: 'Dehradun, Uttarakhand' },
    'kochi': { lat: 9.9312, lng: 76.2673, name: 'Kochi, Kerala' },
    'goa': { lat: 15.2993, lng: 74.1240, name: 'Goa' },
    'indore': { lat: 22.7196, lng: 75.8577, name: 'Indore, Madhya Pradesh' },
    'nagpur': { lat: 21.1458, lng: 79.0882, name: 'Nagpur, Maharashtra' },
    'guwahati': { lat: 26.1445, lng: 91.7362, name: 'Guwahati, Assam' },
    'jammu': { lat: 32.7266, lng: 74.8570, name: 'Jammu, Jammu & Kashmir' }
};

// State management
const appState = {
    selectedMood: null,
    userLocation: null,
    locationName: null,
    places: [],
    filteredPlaces: [],
    loading: false,
    currentPage: 'home',
    currentView: 'list',
    map: null,
    markers: [],
    currentPlaceIndex: 0,
    userMarker: null,
    mapInitialized: false
};

// DOM elements
const moodContainer = document.getElementById('moodContainer');
const getLocationBtn = document.getElementById('getLocationBtn');
const locationText = document.getElementById('locationText');
const recommendBtn = document.getElementById('recommendBtn');
const resultsCount = document.getElementById('resultsCount');
const placesList = document.getElementById('placesList');
const loadingIndicator = document.getElementById('loadingIndicator');
const noResults = document.getElementById('noResults');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
const sortBy = document.getElementById('sortBy');
const priceFilter = document.getElementById('priceFilter');
const openNowFilter = document.getElementById('openNowFilter');
const radiusFilter = document.getElementById('radiusFilter');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const listViewBtn = document.getElementById('listViewBtn');
const mapViewBtn = document.getElementById('mapViewBtn');
const placesListSidebar = document.getElementById('placesListSidebar');
const mapResults = document.getElementById('mapResults');
const searchLocationInput = document.getElementById('searchLocationInput');
const searchLocationBtn = document.getElementById('searchLocationBtn');
const manualLocationInput = document.getElementById('manualLocationInput');
const setManualLocationBtn = document.getElementById('setManualLocationBtn');
const mapLoading = document.getElementById('mapLoading');

// Header and navigation sections
const mainNav = document.getElementById('mainNav');
const mainHeader = document.getElementById('mainHeader');

// Navigation elements
const homeLink = document.getElementById('homeLink');
const navHome = document.getElementById('navHome');
const navAbout = document.getElementById('navAbout');
const navContact = document.getElementById('navContact');
const footerHome = document.getElementById('footerHome');
const footerAbout = document.getElementById('footerAbout');
const footerContact = document.getElementById('footerContact');

// Page containers
const homePage = document.getElementById('homePage');
const aboutPage = document.getElementById('aboutPage');
const contactPage = document.getElementById('contactPage');

// Contact form
const contactForm = document.getElementById('contactForm');

// Initialize the app
function initApp() {
    renderMoodButtons();
    setupEventListeners();
    
    // Select a default mood but don't auto-detect location
    setTimeout(() => {
        selectMood('work_study');
    }, 500);
    
    // Check for saved location
    const savedLocation = localStorage.getItem('moodify_location');
    if (savedLocation) {
        try {
            const location = JSON.parse(savedLocation);
            if (location.lat && location.lng) {
                appState.userLocation = { lat: location.lat, lng: location.lng };
                appState.locationName = location.name || 'Saved Location';
                locationText.textContent = appState.locationName;
                updateRecommendButtonState();
            }
        } catch (e) {
            console.log('Error loading saved location:', e);
        }
    }
}

// Initialize Leaflet Map
function initMap() {
    if (appState.mapInitialized) return;
    
    try {
        console.log('Initializing map...');
        
        // Show loading indicator
        if (mapLoading) {
            mapLoading.classList.remove('hidden');
        }
        
        // Default center (Central India)
        const defaultCenter = [20.5937, 78.9629];
        
        // Create map with explicit dimensions
        appState.map = L.map('map', {
            center: defaultCenter,
            zoom: 5,
            zoomControl: false,
            preferCanvas: true,
            tap: true,
            touchZoom: true,
            dragging: true,
            scrollWheelZoom: true
        });
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Powered by <a href="https://www.geoapify.com/">Geoapify</a>',
            maxZoom: 19,
            minZoom: 5,
            noWrap: true,
        }).addTo(appState.map);
        
        // Add zoom control
        L.control.zoom({
            position: 'topleft',
            zoomInTitle: 'Zoom in',
            zoomOutTitle: 'Zoom out'
        }).addTo(appState.map);
        
        // Add scale control
        L.control.scale({
            imperial: false,
            metric: true,
            position: 'bottomleft'
        }).addTo(appState.map);
        
        // Hide loading indicator
        setTimeout(() => {
            if (mapLoading) {
                mapLoading.classList.add('hidden');
            }
            
            // Invalidate map size
            setTimeout(() => {
                if (appState.map) {
                    appState.map.invalidateSize();
                }
            }, 100);
        }, 1000);
        
        appState.mapInitialized = true;
        console.log('Map initialized successfully');
        
    } catch (error) {
        console.error('Error initializing map:', error);
        if (mapLoading) {
            mapLoading.innerHTML = '<p style="color: #c62828;">Map failed to load. Please refresh the page.</p>';
        }
    }
}

// Ensure map is properly sized when shown
function ensureMapSize() {
    if (appState.map) {
        setTimeout(() => {
            appState.map.invalidateSize();
        }, 300);
    }
}

// Update user marker on map
function updateUserMarker(lat, lng) {
    if (!appState.map) return;
    
    // Remove existing user marker
    if (appState.userMarker) {
        appState.map.removeLayer(appState.userMarker);
    }
    
    // Create custom user marker
    const userIcon = L.divIcon({
        className: 'user-marker',
        html: '<div style="background-color: #00ABE4; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
    
    // Add user marker
    appState.userMarker = L.marker([lat, lng], { icon: userIcon }).addTo(appState.map);
    
    // Add popup
    appState.userMarker.bindPopup("Your Location").openPopup();
}

// Render mood buttons
function renderMoodButtons() {
    moodContainer.innerHTML = '';
    
    moods.forEach(mood => {
        const moodButton = document.createElement('button');
        moodButton.className = 'mood-btn';
        moodButton.dataset.moodId = mood.id;
        moodButton.setAttribute('aria-label', `Select ${mood.name} mood`);
        
        moodButton.innerHTML = `
            <i class="${mood.icon}"></i>
            <span>${mood.name}</span>
        `;
        
        moodButton.addEventListener('click', () => selectMood(mood.id));
        moodContainer.appendChild(moodButton);
    });
}

// Select a mood
function selectMood(moodId) {
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const selectedButton = document.querySelector(`[data-mood-id="${moodId}"]`);
    selectedButton.classList.add('active');
    
    appState.selectedMood = moodId;
    updateRecommendButtonState();
}

// Get user location using Browser Geolocation API
function getUserLocation() {
    if (!navigator.geolocation) {
        showError("Geolocation is not supported by your browser.");
        return;
    }
    
    appState.loading = true;
    
    // Show loading state
    getLocationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting Location...';
    getLocationBtn.disabled = true;
    
    navigator.geolocation.getCurrentPosition(
        handleLocationSuccess,
        handleLocationError,
        { 
            enableHighAccuracy: true, 
            timeout: 15000,
            maximumAge: 0 
        }
    );
}

// Handle successful location retrieval
async function handleLocationSuccess(position) {
    const { latitude, longitude, accuracy } = position.coords;
    appState.userLocation = { lat: latitude, lng: longitude };
    
    console.log('Location detected with accuracy:', accuracy, 'meters');
    
    // Try to get location name
    try {
        const locationName = await reverseGeocode(latitude, longitude);
        appState.locationName = locationName || `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`;
        locationText.textContent = appState.locationName;
    } catch (error) {
        appState.locationName = `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`;
        locationText.textContent = appState.locationName;
    }
    
    locationText.style.color = "#333";
    
    // Initialize map if not already done
    if (!appState.mapInitialized) {
        initMap();
    }
    
    // Center map on user location
    if (appState.map) {
        setTimeout(() => {
            const zoomLevel = accuracy < 1000 ? 15 : 14;
            appState.map.setView([latitude, longitude], zoomLevel);
            updateUserMarker(latitude, longitude);
        }, 500);
    }
    
    // Save location to localStorage
    localStorage.setItem('moodify_location', JSON.stringify({
        lat: latitude,
        lng: longitude,
        name: appState.locationName,
        accuracy: accuracy
    }));
    
    appState.loading = false;
    updateRecommendButtonState();
    
    showSuccess(`Location detected: ${appState.locationName}`);
    
    // Reset button text
    getLocationBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Detect My Location';
    getLocationBtn.disabled = false;
}

// Handle location error
function handleLocationError(error) {
    let errorMsg = "Unable to retrieve your location.";
    
    switch(error.code) {
        case error.PERMISSION_DENIED:
            errorMsg = "Location permission denied. Please enable location access in your browser settings or search for a location manually.";
            break;
        case error.POSITION_UNAVAILABLE:
            errorMsg = "Location information is unavailable. Please try the search function instead.";
            break;
        case error.TIMEOUT:
            errorMsg = "Location request timed out. Please check your connection or search manually.";
            break;
    }
    
    showError(errorMsg);
    appState.loading = false;
    
    // Reset button
    getLocationBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Detect My Location';
    getLocationBtn.disabled = false;
}

// Handle manual location input
async function handleManualLocation() {
    const query = manualLocationInput.value.trim().toLowerCase();
    if (!query) {
        showError("Please enter a location name.");
        return;
    }
    
    appState.loading = true;
    setManualLocationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Setting...';
    setManualLocationBtn.disabled = true;
    
    try {
        // Check if it's a predefined Indian city
        if (indianCities[query]) {
            const location = indianCities[query];
            setLocation(location.lat, location.lng, location.name, true);
            showSuccess(`Location set to: ${location.name}`);
            return;
        }
        
        // Try with Nominatim API
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', India')}&limit=1&addressdetails=1`);
        
        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data && data.length > 0) {
            const { lat, lon, display_name } = data[0];
            setLocation(parseFloat(lat), parseFloat(lon), display_name, true);
            showSuccess(`Location set to: ${display_name}`);
        } else {
            showError(`Location "${query}" not found. Try "Mumbai", "Delhi", "Bangalore", etc.`);
        }
    } catch (error) {
        console.error('Error setting manual location:', error);
        showError("Error setting location. Please try a different name.");
    } finally {
        appState.loading = false;
        setManualLocationBtn.innerHTML = '<i class="fas fa-map-marker-alt"></i> Set This Location';
        setManualLocationBtn.disabled = false;
    }
}

// Search for a location by name
async function handleSearchLocation(query, isDefault = false) {
    if (!query.trim()) {
        if (!isDefault) showError("Please enter a location to search.");
        return;
    }
    
    appState.loading = true;
    if (!isDefault) {
        searchLocationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
        searchLocationBtn.disabled = true;
    }
    
    try {
        // First check if it's a predefined Indian city
        const lowerQuery = query.toLowerCase();
        if (indianCities[lowerQuery]) {
            const location = indianCities[lowerQuery];
            setLocation(location.lat, location.lng, location.name, isDefault);
            
            if (!isDefault) {
                showSuccess(`Location set to: ${location.name}`);
            }
            return;
        }
        
        // Try with Nominatim API
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', India')}&limit=1&addressdetails=1`);
        
        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data && data.length > 0) {
            const { lat, lon, display_name } = data[0];
            setLocation(parseFloat(lat), parseFloat(lon), display_name, isDefault);
            
            if (!isDefault) {
                showSuccess(`Location set to: ${display_name}`);
            }
        } else {
            if (!isDefault) {
                showError(`Location "${query}" not found. Try "Mumbai", "Delhi", "Bangalore", etc.`);
            }
        }
    } catch (error) {
        console.error('Error searching location:', error);
        if (!isDefault) {
            showError("Error searching for location. Please try again.");
        }
    } finally {
        appState.loading = false;
        if (!isDefault) {
            searchLocationBtn.innerHTML = '<i class="fas fa-search"></i> Search';
            searchLocationBtn.disabled = false;
        }
    }
}

// Helper function to set location
function setLocation(lat, lng, name, isManual = false) {
    appState.userLocation = { lat: lat, lng: lng };
    appState.locationName = name;
    
    locationText.textContent = name;
    locationText.style.color = "#333";
    
    // Initialize map if not already done
    if (!appState.mapInitialized) {
        initMap();
    }
    
    // Center map on found location
    if (appState.map) {
        setTimeout(() => {
            const zoomLevel = isManual ? 13 : 14;
            appState.map.setView([lat, lng], zoomLevel);
            updateUserMarker(lat, lng);
        }, 500);
    }
    
    // Save location
    localStorage.setItem('moodify_location', JSON.stringify({
        lat: lat,
        lng: lng,
        name: name
    }));
    
    updateRecommendButtonState();
}

// Reverse geocode to get location name
async function reverseGeocode(lat, lng) {
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
        
        if (!response.ok) {
            throw new Error(`Reverse geocoding failed with status ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data && data.display_name) {
            return data.display_name;
        }
    } catch (error) {
        console.error('Reverse geocoding error:', error);
    }
    
    return `Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`;
}

// Update recommend button state
function updateRecommendButtonState() {
    if (appState.selectedMood && appState.userLocation) {
        recommendBtn.disabled = false;
    } else {
        recommendBtn.disabled = true;
    }
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    successMessage.style.display = 'none';
    
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

// Show success message
function showSuccess(message) {
    successMessage.textContent = message;
    successMessage.style.display = 'block';
    errorMessage.style.display = 'none';
    
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
}

// Function to calculate open status more realistically
function calculateOpenStatus(placeType, currentDay, currentTimeInMinutes) {
    const isWeekend = currentDay === 0 || currentDay === 6; // Sunday or Saturday
    
    // Define opening hours based on place type
    switch(placeType.toLowerCase()) {
        case 'cafe':
        case 'coffee shop':
            // Cafes: 7 AM - 10 PM weekdays, 8 AM - 11 PM weekends
            if (isWeekend) {
                return currentTimeInMinutes >= 8*60 && currentTimeInMinutes <= 23*60;
            } else {
                return currentTimeInMinutes >= 7*60 && currentTimeInMinutes <= 22*60;
            }
            
        case 'restaurant':
            // Restaurants: 11 AM - 11 PM daily, some open later on weekends
            if (isWeekend) {
                return currentTimeInMinutes >= 11*60 && currentTimeInMinutes <= 23.5*60; // Until 11:30 PM
            } else {
                return currentTimeInMinutes >= 11*60 && currentTimeInMinutes <= 23*60; // Until 11 PM
            }
            
        case 'bar':
        case 'pub':
        case 'nightclub':
            // Bars: 5 PM - 2 AM (next day)
            if (currentTimeInMinutes >= 17*60 || currentTimeInMinutes <= 2*60) {
                return true; // Open from 5 PM to 2 AM
            }
            return false;
            
        case 'shopping mall':
        case 'supermarket':
            // Shopping: 10 AM - 9 PM weekdays, 10 AM - 10 PM weekends
            if (isWeekend) {
                return currentTimeInMinutes >= 10*60 && currentTimeInMinutes <= 22*60;
            } else {
                return currentTimeInMinutes >= 10*60 && currentTimeInMinutes <= 21*60;
            }
            
        case 'gym':
        case 'fitness centre':
            // Gyms: 5 AM - 11 PM daily
            return currentTimeInMinutes >= 5*60 && currentTimeInMinutes <= 23*60;
            
        case 'park':
            // Parks: 6 AM - 8 PM daily
            return currentTimeInMinutes >= 6*60 && currentTimeInMinutes <= 20*60;
            
        case 'hotel':
            // Hotels: 24/7 for reception, restaurants/bars have specific hours
            return true;
            
        case 'library':
            // Libraries: 9 AM - 8 PM weekdays, 10 AM - 6 PM weekends
            if (isWeekend) {
                return currentTimeInMinutes >= 10*60 && currentTimeInMinutes <= 18*60;
            } else {
                return currentTimeInMinutes >= 9*60 && currentTimeInMinutes <= 20*60;
            }
            
        case 'cinema':
        case 'movie theater':
            // Cinemas: 10 AM - 11:30 PM daily
            return currentTimeInMinutes >= 10*60 && currentTimeInMinutes <= 23.5*60;
            
        case 'fast food':
            // Fast food: 10 AM - 11 PM weekdays, 10 AM - 12 AM weekends
            if (isWeekend) {
                return currentTimeInMinutes >= 10*60 && currentTimeInMinutes <= 24*60;
            } else {
                return currentTimeInMinutes >= 10*60 && currentTimeInMinutes <= 23*60;
            }
            
        case 'spa':
        case 'salon':
            // Spas/Salons: 9 AM - 8 PM daily
            return currentTimeInMinutes >= 9*60 && currentTimeInMinutes <= 20*60;
            
        default:
            // Default for other places: 9 AM - 9 PM weekdays, 10 AM - 8 PM weekends
            if (isWeekend) {
                return currentTimeInMinutes >= 10*60 && currentTimeInMinutes <= 20*60;
            } else {
                return currentTimeInMinutes >= 9*60 && currentTimeInMinutes <= 21*60;
            }
    }
}

// Fetch real places from Geoapify API
async function fetchPlacesFromAPI(categories, lat, lng, radius) {
    if (!categories || categories.length === 0) {
        throw new Error("No categories specified");
    }
    
    console.log('Fetching places from Geoapify API...');
    console.log('Location:', lat, lng, 'Radius:', radius, 'm');
    console.log('Categories:', categories);
    
    try {
        // Use the correct Geoapify Places API endpoint
        const categoriesParam = categories.join(',');
        
        // Correct API endpoint for places search - including opening hours
        const apiUrl = `https://api.geoapify.com/v2/places?categories=${encodeURIComponent(categoriesParam)}&filter=circle:${lng},${lat},${radius}&limit=50&apiKey=${GEOAPIFY_API_KEY}`;
        
        console.log('API URL:', apiUrl);
        
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Response Error:', errorText);
            
            // If the first approach fails, try a simpler approach
            return await fetchPlacesFallback(categories, lat, lng, radius);
        }
        
        const data = await response.json();
        console.log('API Response data:', data);
        
        if (data && data.features && data.features.length > 0) {
            console.log(`Found ${data.features.length} places from Geoapify`);
            
            const places = data.features.map(feature => {
                const properties = feature.properties;
                const coordinates = feature.geometry.coordinates;
                
                // Calculate distance from user location in km
                const distance = calculateDistance(lat, lng, coordinates[1], coordinates[0]);
                
                // Get appropriate icon based on categories
                let icon = 'fas fa-map-marker-alt';
                if (properties.categories) {
                    // Find first matching category in icon map
                    const categoryKeys = Object.keys(properties.categories);
                    for (const category of categoryKeys) {
                        if (categoryIconMap[category]) {
                            icon = categoryIconMap[category];
                            break;
                        }
                    }
                }
                
                // Extract place type from categories
                let placeType = 'Local Place';
                if (properties.categories) {
                    const categoryKeys = Object.keys(properties.categories);
                    if (categoryKeys.length > 0) {
                        // Get the main category name
                        const mainCategory = categoryKeys[0];
                        placeType = mainCategory.split('.').pop()
                            .replace(/_/g, ' ')
                            .replace(/\b\w/g, l => l.toUpperCase());
                    }
                } else if (properties.name) {
                    // Try to determine type from name
                    const nameLower = properties.name.toLowerCase();
                    if (nameLower.includes('cafe') || nameLower.includes('coffee')) {
                        placeType = 'Cafe';
                        icon = 'fas fa-coffee';
                    } else if (nameLower.includes('restaurant') || nameLower.includes('dining')) {
                        placeType = 'Restaurant';
                        icon = 'fas fa-utensils';
                    } else if (nameLower.includes('hotel')) {
                        placeType = 'Hotel';
                        icon = 'fas fa-hotel';
                    } else if (nameLower.includes('mall') || nameLower.includes('shopping')) {
                        placeType = 'Shopping Mall';
                        icon = 'fas fa-shopping-cart';
                    } else if (nameLower.includes('park')) {
                        placeType = 'Park';
                        icon = 'fas fa-tree';
                    } else if (nameLower.includes('bar') || nameLower.includes('pub')) {
                        placeType = 'Bar';
                        icon = 'fas fa-beer';
                    } else if (nameLower.includes('gym') || nameLower.includes('fitness')) {
                        placeType = 'Gym';
                        icon = 'fas fa-dumbbell';
                    }
                }
                
                // Get rating (simulated since API might not provide it)
                let rating = 3.5 + Math.random() * 1.5;
                
                // Get address
                let address = properties.formatted || properties.address_line2 || properties.address_line1 || properties.name || 'Address not available';
                
                // Get name
                const name = properties.name || placeType;
                
                // Determine if open - IMPROVED LOGIC
                const now = new Date();
                const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
                const currentHour = now.getHours();
                const currentMinute = now.getMinutes();
                const currentTimeInMinutes = currentHour * 60 + currentMinute;
                
                // More realistic opening hours based on place type
                let open = false;
                
                // Get opening hours from properties if available
                if (properties.opening_hours) {
                    // Try to parse opening hours from the API
                    try {
                        const openingHours = properties.opening_hours;
                        // Check if it's a standard opening hours format
                        if (typeof openingHours === 'string') {
                            // Simple check for common patterns
                            const hoursLower = openingHours.toLowerCase();
                            if (hoursLower.includes('24/7') || hoursLower.includes('24 hours')) {
                                open = true;
                            } else if (hoursLower.includes('open')) {
                                open = true; // Assume open if it says "open"
                            } else {
                                // Fallback to our algorithm
                                open = calculateOpenStatus(placeType, currentDay, currentTimeInMinutes);
                            }
                        } else {
                            // Fallback to our algorithm
                            open = calculateOpenStatus(placeType, currentDay, currentTimeInMinutes);
                        }
                    } catch (e) {
                        // Use our algorithm if parsing fails
                        open = calculateOpenStatus(placeType, currentDay, currentTimeInMinutes);
                    }
                } else {
                    // Use our algorithm
                    open = calculateOpenStatus(placeType, currentDay, currentTimeInMinutes);
                }
                
                // Generate price level (1-4) based on place type
                let price = 2; // default moderate
                const nameLower = name.toLowerCase();
                if (nameLower.includes('cafe') || nameLower.includes('fast') || nameLower.includes('street') || nameLower.includes('dhaba')) {
                    price = 1; // inexpensive
                } else if (nameLower.includes('luxury') || nameLower.includes('premium') || nameLower.includes('five star') || nameLower.includes('five-star')) {
                    price = 4; // very expensive
                } else if (nameLower.includes('fine dining') || nameLower.includes('restaurant') || nameLower.includes('hotel')) {
                    price = 3; // expensive
                } else if (placeType === 'Bar' || placeType === 'Pub') {
                    price = 3; // bars/pubs are usually moderate to expensive
                }
                
                return {
                    id: properties.place_id || properties.osm_id || `place_${Math.random().toString(36).substr(2, 9)}`,
                    name: name,
                    type: placeType,
                    rating: parseFloat(rating.toFixed(1)),
                    distance: parseFloat(distance.toFixed(2)),
                    price: price,
                    open: open,
                    icon: icon,
                    lat: coordinates[1],
                    lng: coordinates[0],
                    address: address,
                    description: placeType,
                    categories: properties.categories || {},
                    rawData: properties,
                    isRealData: true
                };
            });
            
            // Sort by distance by default
            places.sort((a, b) => a.distance - b.distance);
            
            return places;
        } else {
            console.log('No places found from main Geoapify API');
            // Try fallback approach
            return await fetchPlacesFallback(categories, lat, lng, radius);
        }
        
    } catch (error) {
        console.error('Error fetching from Geoapify API:', error);
        // Try fallback approach
        return await fetchPlacesFallback(categories, lat, lng, radius);
    }
}

// Fallback method for fetching places
async function fetchPlacesFallback(categories, lat, lng, radius) {
    console.log('Trying fallback method...');
    
    try {
        // Use simpler categories that work with the API
        const simpleCategories = ['catering', 'commercial', 'leisure', 'tourism'];
        const categoriesParam = simpleCategories.join(',');
        
        const apiUrl = `https://api.geoapify.com/v2/places?categories=${categoriesParam}&filter=circle:${lng},${lat},${radius}&limit=30&apiKey=${GEOAPIFY_API_KEY}`;
        
        console.log('Fallback API URL:', apiUrl);
        
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error(`Fallback API failed: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data && data.features && data.features.length > 0) {
            console.log(`Found ${data.features.length} places from fallback API`);
            
            return data.features.map(feature => {
                const properties = feature.properties;
                const coordinates = feature.geometry.coordinates;
                
                // Calculate distance
                const distance = calculateDistance(lat, lng, coordinates[1], coordinates[0]);
                
                // Determine place type and icon
                let placeType = 'Place';
                let icon = 'fas fa-map-marker-alt';
                
                const now = new Date();
                const currentDay = now.getDay();
                const currentHour = now.getHours();
                const currentMinute = now.getMinutes();
                const currentTimeInMinutes = currentHour * 60 + currentMinute;
                
                if (properties.categories) {
                    const cats = Object.keys(properties.categories);
                    if (cats.some(c => c.includes('catering'))) {
                        placeType = 'Restaurant';
                        icon = 'fas fa-utensils';
                    } else if (cats.some(c => c.includes('commercial'))) {
                        placeType = 'Shopping';
                        icon = 'fas fa-shopping-cart';
                    } else if (cats.some(c => c.includes('leisure'))) {
                        placeType = 'Leisure';
                        icon = 'fas fa-tree';
                    } else if (cats.some(c => c.includes('tourism'))) {
                        placeType = 'Tourist Spot';
                        icon = 'fas fa-camera';
                    }
                }
                
                // Calculate open status using the new function
                const open = calculateOpenStatus(placeType, currentDay, currentTimeInMinutes);
                
                // Get rating
                const rating = 3.5 + Math.random() * 1.5;
                
                // Get address
                const address = properties.formatted || properties.name || 'Local Address';
                
                // Get name
                const name = properties.name || placeType + ' ' + Math.floor(Math.random() * 100);
                
                // Price level
                const price = 1 + Math.floor(Math.random() * 3);
                
                return {
                    id: properties.place_id || `fallback_${Math.random().toString(36).substr(2, 9)}`,
                    name: name,
                    type: placeType,
                    rating: parseFloat(rating.toFixed(1)),
                    distance: parseFloat(distance.toFixed(2)),
                    price: price,
                    open: open,
                    icon: icon,
                    lat: coordinates[1],
                    lng: coordinates[0],
                    address: address,
                    description: placeType,
                    categories: properties.categories || {},
                    rawData: properties,
                    isRealData: true
                };
            });
        }
        
        return [];
        
    } catch (error) {
        console.error('Fallback API also failed:', error);
        return [];
    }
}

// Calculate distance between two coordinates in km
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// Find real-time places based on selected mood
async function findPlaces() {
    if (!appState.selectedMood || !appState.userLocation) {
        showError("Please select a mood and your location first.");
        return;
    }
    
    loadingIndicator.style.display = 'block';
    noResults.style.display = 'none';
    placesList.innerHTML = '';
    placesListSidebar.innerHTML = '';
    
    clearMarkers();
    
    try {
        const selectedMood = moods.find(m => m.id === appState.selectedMood);
        const categories = selectedMood.categories;
        const radius = parseInt(radiusFilter.value);
        const { lat, lng } = appState.userLocation;
        
        console.log('Finding places for mood:', selectedMood.name);
        console.log('User location:', appState.locationName);
        console.log('Radius:', radius, 'meters');
        
        // Fetch places from Geoapify API
        const places = await fetchPlacesFromAPI(categories, lat, lng, radius);
        
        appState.places = places;
        
        applyFilters();
        
        loadingIndicator.style.display = 'none';
        updateResultsCount();
        
        if (appState.currentView === 'map') {
            updateMapWithPlaces();
        }
        
        const locationShortName = appState.locationName ? appState.locationName.split(',')[0] : 'your location';
        
        if (places.length > 0) {
            showSuccess(`Found ${appState.filteredPlaces.length} places matching "${selectedMood.name}" mood near ${locationShortName}`);
        } else {
            showError(`No places found for "${selectedMood.name}" mood in this area. Try increasing search radius to 10km or 20km, or select a different location like Mumbai, Delhi, or Bangalore.`);
        }
        
    } catch (error) {
        console.error('Error finding places:', error);
        loadingIndicator.style.display = 'none';
        showError("Error fetching places. Please check your internet connection and try again.");
    }
}

// Apply filters and sorting
function applyFilters() {
    let filtered = [...appState.places];
    
    const priceValue = priceFilter.value;
    if (priceValue !== 'all') {
        filtered = filtered.filter(place => place.price === parseInt(priceValue));
    }
    
    const openValue = openNowFilter.value;
    if (openValue === 'open') {
        filtered = filtered.filter(place => place.open);
    }
    
    const sortValue = sortBy.value;
    if (sortValue === 'distance') {
        filtered.sort((a, b) => a.distance - b.distance);
    } else if (sortValue === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortValue === 'price') {
        filtered.sort((a, b) => a.price - b.price);
    }
    
    appState.filteredPlaces = filtered;
    renderPlaces();
    renderSidebarPlaces();
}

// Render places in list view
function renderPlaces() {
    placesList.innerHTML = '';
    
    if (appState.filteredPlaces.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    appState.filteredPlaces.forEach((place, index) => {
        const placeCard = document.createElement('div');
        placeCard.className = 'place-card';
        placeCard.dataset.placeId = place.id;
        placeCard.setAttribute('role', 'button');
        placeCard.setAttribute('tabindex', '0');
        placeCard.setAttribute('aria-label', `View details for ${place.name}, ${place.distance.toFixed(1)} km away, rating ${place.rating}, ${place.open ? 'Open' : 'Closed'}`);
        
        const priceLevels = ['', 'Inexpensive', 'Moderate', 'Expensive', 'Very Expensive'];
        const priceText = priceLevels[place.price] || 'Price not available';
        
        const distanceText = place.distance < 1 
            ? `${(place.distance * 1000).toFixed(0)} m away` 
            : `${place.distance.toFixed(1)} km away`;
        
        placeCard.innerHTML = `
            <div class="place-image">
                <i class="${place.icon}"></i>
            </div>
            <div class="place-details">
                <div class="place-header">
                    <div class="place-name">${place.name}</div>
                    <div class="place-rating">
                        <i class="fas fa-star"></i> ${place.rating}
                    </div>
                </div>
                
                <div class="place-info">
                    <div class="place-info-item">
                        <i class="fas fa-walking"></i> ${distanceText}
                    </div>
                    <div class="place-type">${place.type}</div>
                </div>
                
                <p style="color: #666; font-size: 0.9rem; margin: 10px 0;">${place.address}</p>
                
                <div class="place-footer">
                    <div class="price-level">${priceText}</div>
                    <div class="open-status ${place.open ? 'open' : 'closed'}">
                        ${place.open ? 'Open Now' : 'Closed'}
                    </div>
                </div>
            </div>
        `;
        
        placeCard.addEventListener('click', () => {
            if (appState.currentView === 'map' && appState.map) {
                showPlaceOnMap(place, index);
            }
        });
        
        placesList.appendChild(placeCard);
    });
}

// Render places in sidebar
function renderSidebarPlaces() {
    placesListSidebar.innerHTML = '';
    
    if (appState.filteredPlaces.length === 0) {
        return;
    }
    
    appState.filteredPlaces.forEach((place, index) => {
        const placeCard = document.createElement('div');
        placeCard.className = 'place-card-sidebar';
        placeCard.dataset.placeId = place.id;
        placeCard.dataset.index = index;
        placeCard.setAttribute('role', 'button');
        placeCard.setAttribute('tabindex', '0');
        placeCard.setAttribute('aria-label', `Select ${place.name}, ${place.distance.toFixed(1)} km away`);
        
        const priceLevels = ['', 'Inexpensive', 'Moderate', 'Expensive', 'Very Expensive'];
        const priceText = priceLevels[place.price] || 'Price not available';
        
        const distanceText = place.distance < 1 
            ? `${(place.distance * 1000).toFixed(0)} m away` 
            : `${place.distance.toFixed(1)} km away`;
        
        placeCard.innerHTML = `
            <div class="place-name-sidebar">${place.name}</div>
            <div class="place-info-sidebar">
                <div class="place-rating-sidebar">
                    <i class="fas fa-star"></i> ${place.rating}
                </div>
                <div class="place-type-sidebar">${place.type}</div>
            </div>
            <div class="place-info-item">
                <i class="fas fa-walking"></i> ${distanceText} • <i class="fas fa-dollar-sign"></i> ${priceText}
            </div>
            <div style="font-size: 0.8rem; color: #666; margin-top: 5px;">${place.address.split(',')[0] || place.address}</div>
            <div class="open-status ${place.open ? 'open' : 'closed'}" style="display: inline-block; margin-top: 5px;">
                ${place.open ? 'Open Now' : 'Closed'}
            </div>
        `;
        
        placeCard.addEventListener('click', () => {
            document.querySelectorAll('.place-card-sidebar').forEach(card => {
                card.classList.remove('active');
            });
            
            placeCard.classList.add('active');
            showPlaceOnMap(place, index);
        });
        
        placesListSidebar.appendChild(placeCard);
    });
    
    if (appState.filteredPlaces.length > 0) {
        const firstCard = placesListSidebar.querySelector('.place-card-sidebar');
        if (firstCard) {
            firstCard.classList.add('active');
            appState.currentPlaceIndex = 0;
        }
    }
}

// Update map with places
function updateMapWithPlaces() {
    if (!appState.map || appState.filteredPlaces.length === 0) {
        console.log('Cannot update map: no map or no places');
        return;
    }
    
    clearMarkers();
    
    const bounds = [];
    
    appState.filteredPlaces.forEach((place, index) => {
        // Create custom marker
        const markerColor = '#00ABE4';
        const markerIcon = L.divIcon({
            className: 'place-marker',
            html: `<div style="background-color: ${markerColor}; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 3px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5); font-size: 14px;">${index + 1}</div>`,
            iconSize: [38, 38],
            iconAnchor: [19, 19]
        });
        
        const marker = L.marker([place.lat, place.lng], { 
            icon: markerIcon,
            title: place.name
        }).addTo(appState.map);
        
        const priceLevels = ['', 'Inexpensive', 'Moderate', 'Expensive', 'Very Expensive'];
        const priceText = priceLevels[place.price] || 'Price not available';
        
        const distanceText = place.distance < 1 
            ? `${(place.distance * 1000).toFixed(0)} m away` 
            : `${place.distance.toFixed(1)} km away`;
        
        const popupContent = `
            <div style="padding: 10px; max-width: 250px;">
                <h3 style="margin: 0 0 5px 0; color: #333;">${place.name}</h3>
                <div style="color: #333; margin-bottom: 5px;">
                    <i class="fas fa-star" style="color: #FFD166;"></i> ${place.rating} • ${place.type}
                </div>
                <div style="color: #333; margin-bottom: 5px;">
                    <i class="fas fa-walking"></i> ${distanceText}
                </div>
                <div style="color: #333; margin-bottom: 5px;">
                    <i class="fas fa-dollar-sign"></i> ${priceText}
                </div>
                <div style="color: #333; margin-bottom: 5px; font-size: 0.9rem;">
                    ${place.address}
                </div>
                <div style="color: #333;">
                    ${place.open ? '<span style="color: #2e7d32; font-weight: bold;">Open Now</span>' : '<span style="color: #c62828; font-weight: bold;">Closed</span>'}
                </div>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        
        marker.on('click', () => {
            document.querySelectorAll('.place-card-sidebar').forEach(card => {
                card.classList.remove('active');
            });
            
            const sidebarCard = document.querySelector(`.place-card-sidebar[data-index="${index}"]`);
            if (sidebarCard) {
                sidebarCard.classList.add('active');
                sidebarCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
            
            appState.currentPlaceIndex = index;
        });
        
        appState.markers.push(marker);
        bounds.push([place.lat, place.lng]);
    });
    
    // Add user location to bounds
    if (appState.userLocation) {
        bounds.push([appState.userLocation.lat, appState.userLocation.lng]);
    }
    
    if (bounds.length > 0) {
        if (bounds.length > 1) {
            appState.map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
        } else {
            appState.map.setView(bounds[0], 15);
        }
    }
    
    if (appState.filteredPlaces.length > 0) {
        showPlaceOnMap(appState.filteredPlaces[0], 0);
    }
    
    console.log('Map updated with', appState.markers.length, 'markers');
}

// Show specific place on map
function showPlaceOnMap(place, index) {
    if (!appState.map) return;
    
    appState.map.setView([place.lat, place.lng], 16);
    
    if (appState.markers[index]) {
        appState.markers[index].openPopup();
    }
    
    appState.currentPlaceIndex = index;
}

// Clear all markers from map
function clearMarkers() {
    appState.markers.forEach(marker => {
        appState.map.removeLayer(marker);
    });
    appState.markers = [];
}

// Update results count
function updateResultsCount() {
    const count = appState.filteredPlaces.length;
    const locationName = appState.locationName ? appState.locationName.split(',')[0] : 'your location';
    resultsCount.textContent = `${count} ${count === 1 ? 'place' : 'places'} found near ${locationName}`;
}

// Switch view between list and map
function switchView(view) {
    appState.currentView = view;
    
    listViewBtn.classList.remove('active');
    mapViewBtn.classList.remove('active');
    
    if (view === 'list') {
        listViewBtn.classList.add('active');
        placesList.style.display = 'grid';
        mapResults.style.display = 'none';
    } else {
        mapViewBtn.classList.add('active');
        placesList.style.display = 'none';
        mapResults.style.display = 'block';
        
        // Initialize map if not already done
        if (!appState.mapInitialized) {
            initMap();
        }
        
        // Ensure map is properly sized
        setTimeout(() => {
            ensureMapSize();
            
            if (appState.filteredPlaces.length > 0) {
                updateMapWithPlaces();
            } else if (appState.userLocation && appState.map) {
                appState.map.setView([appState.userLocation.lat, appState.userLocation.lng], 15);
            }
        }, 300);
    }
}

// Switch between pages
function switchPage(page) {
    homePage.classList.remove('active');
    aboutPage.classList.remove('active');
    contactPage.classList.remove('active');
    
    navHome.classList.remove('active');
    navAbout.classList.remove('active');
    navContact.classList.remove('active');
    
    if (page === 'home') {
        homePage.classList.add('active');
        navHome.classList.add('active');
        appState.currentPage = 'home';
        
        mainNav.style.display = 'flex';
        mainHeader.style.display = 'block';
        
        document.querySelector('.hero-section').style.paddingTop = '30px';
    } else if (page === 'about') {
        aboutPage.classList.add('active');
        navAbout.classList.add('active');
        appState.currentPage = 'about';
        
        mainNav.style.display = 'flex';
        mainHeader.style.display = 'none';
        
        document.querySelector('.hero-section').style.paddingTop = '20px';
    } else if (page === 'contact') {
        contactPage.classList.add('active');
        navContact.classList.add('active');
        appState.currentPage = 'contact';
        
        mainNav.style.display = 'flex';
        mainHeader.style.display = 'none';
        
        document.querySelector('.hero-section').style.paddingTop = '20px';
    }
    
    closeMobileMenu();
}

// Toggle mobile menu
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// Close mobile menu
function closeMobileMenu() {
    navLinks.classList.remove('active');
    const icon = mobileMenuBtn.querySelector('i');
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
}

// Handle contact form submission
function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    alert(`Thank you ${name}! Your message has been received. We'll contact you at ${email} or ${phone} soon.`);
    
    contactForm.reset();
}

// Setup event listeners
function setupEventListeners() {
    homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('home');
    });
    
    navHome.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('home');
    });
    
    navAbout.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('about');
    });
    
    navContact.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('contact');
    });
    
    footerHome.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('home');
    });
    
    footerAbout.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('about');
    });
    
    footerContact.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('contact');
    });
    
    getLocationBtn.addEventListener('click', getUserLocation);
    recommendBtn.addEventListener('click', findPlaces);
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    contactForm.addEventListener('submit', handleContactFormSubmit);
    
    listViewBtn.addEventListener('click', () => switchView('list'));
    mapViewBtn.addEventListener('click', () => switchView('map'));
    
    sortBy.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
    openNowFilter.addEventListener('change', applyFilters);
    radiusFilter.addEventListener('change', () => {
        if (appState.selectedMood && appState.userLocation) {
            findPlaces();
        }
    });
    
    searchLocationBtn.addEventListener('click', () => {
        handleSearchLocation(searchLocationInput.value);
    });
    
    searchLocationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSearchLocation(searchLocationInput.value);
        }
    });
    
    setManualLocationBtn.addEventListener('click', handleManualLocation);
    
    manualLocationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleManualLocation();
        }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-links') && !e.target.closest('.mobile-menu-btn')) {
            closeMobileMenu();
        }
    });
    
    // Handle window resize for map
    window.addEventListener('resize', () => {
        if (appState.map) {
            setTimeout(() => {
                appState.map.invalidateSize();
            }, 300);
        }
    });
}

// Initialize the application
window.addEventListener('DOMContentLoaded', initApp);