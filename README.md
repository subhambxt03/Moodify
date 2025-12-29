Moodify – All India Places Recommender
1. Project Description

Moodify is a location-based recommendation web application that helps users discover nearby places across India based on their current mood or intent. The application uses real-time place data to suggest restaurants, cafes, parks, entertainment venues, and other points of interest tailored to the user’s emotional state and location.

2. Key Features
2.1 Mood-Based Recommendations

Eight Mood Categories:

Work / Study

Date / Romantic

Quick Bite

Budget Friendly

Chill / Relax

Family Outing

Party / Night Out

Healthy / Fitness

Smart Categorization

Each mood is mapped to specific place categories using the Geoapify Places API

Personalized Suggestions

Recommendations adapt to the user’s mood and current location

2.2 Location Intelligence

Automatic Location Detection

Uses browser geolocation to detect the user’s current position

Manual Location Input

Search any Indian city or location manually

Preloaded Major Cities

Quick access to 20+ major Indian cities

Distance Calculation

Displays exact distance from the user to each recommended place

2.3 Interactive Map Interface

Leaflet.js Integration

Interactive map displaying all recommended places

Custom Markers

Color-coded and numbered markers for easy identification

User Location Marker

Clearly highlights the user’s current position

Map Controls

Zoom, pan, and auto fit-to-bounds functionality

2.4 Smart Filtering and Sorting

Price Filters

Inexpensive to Very Expensive

Open Now Filter

Shows only places that are currently open

Radius Selection

Search range from 1 km to 50 km

Sorting Options

Sort by distance, rating, or price

2.5 Responsive Design

Mobile-First Design

Optimized for mobile, tablet, and desktop

Mobile Navigation

Hamburger menu for smaller screens

Adaptive Layouts

UI adjusts dynamically based on screen size

Touch-Friendly Interface

Buttons and controls optimized for touch devices

2.6 Dual View Mode

List View

Grid-based cards with detailed place information

Map View

Interactive map with sidebar place listings

Seamless Switching

Toggle between views without losing results

3. Technical Stack
3.1 Frontend

HTML5 – Semantic and accessible markup

CSS3 – Custom styling, animations, and responsiveness

JavaScript (ES6+) – Modular and modern JavaScript

3.2 APIs and Libraries

Leaflet.js – Interactive maps

Geoapify Places API – Real-time place data and geocoding

Nominatim API – Reverse geocoding

OpenStreetMap – Free map tiles

Font Awesome – UI icons

4. API Keys
4.1 Geoapify API

Purpose: Place data and geocoding

Free tier supported

API key is configurable in script.js

5. Usage Instructions
5.1 Select Mood

Choose one of the 8 mood buttons

Each mood has a unique color and icon

5.2 Set Location

Option 1: Automatic Detection

Click Detect My Location

Option 2: Manual Entry

Enter any Indian city name and search

5.3 Find Places

Click Find Real-time Recommendations

Wait for results to load

View results in list and map modes

5.4 Apply Filters

Sort by distance, rating, or price

Filter by price level

Show only open places

Adjust search radius

6. Navigation Pages

Home – Main recommendation interface

About – Project overview

Contact – Contact form and details



Make and test changes

Submit a pull request
