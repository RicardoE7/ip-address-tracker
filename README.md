# IP Address Tracker

Look up any public IP address or domain and see where it maps on the globe.

The app loads your own IP on first visit, then lets you search another address. Results include location, timezone, and ISP, with a pin on an interactive map.

## Features

- Detects the visitor’s public IP and location on load
- Search by IPv4, IPv6, or domain name
- Shows IP, city/region, UTC offset, and internet provider
- Interactive map with a custom location marker
- Responsive layout from small phones to wide desktops

## Stack

- HTML and vanilla JavaScript
- [Tailwind CSS](https://tailwindcss.com/) (browser runtime)
- [IPify Geolocation API](https://geo.ipify.org/) for IP and domain lookup
- [Leaflet](https://leafletjs.com/) and [OpenStreetMap](https://www.openstreetmap.org/) for the map

No build step and no framework.

## Setup

1. Clone or download this repository.
2. Open `script.js` and set `API_KEY` to your IPify key:

```js
const API_KEY = "your_ipify_key";
```

Get a free key at [geo.ipify.org](https://geo.ipify.org/). The `country,city` endpoint is required so the map can receive latitude and longitude.

3. Serve the folder over HTTP (opening the file directly can block API requests):

```bash
npx serve .
```

Or use any local static server, then visit the URL it prints.

## Usage

- On load, the tracker requests your public IP and places a pin at that location.
- Type an IP (`8.8.8.8`) or a domain (`google.com`) and submit.
- The info card and map update together. If a lookup fails, the error appears in the Location field.

## Project structure

```
.
├── index.html              # Page markup and styles
├── script.js               # Lookup logic and map
└── images/
    ├── icon-arrow.svg      # Search button
    ├── icon-location.svg   # Map pin
    └── pattern-bg.svg      # Header background
```

## Notes

The IPify key lives in client-side JavaScript, so anyone who can view the page source can use it. IPify’s free plan does not support domain restriction. Use a key you are comfortable exposing, keep an eye on the 1,000-request monthly quota, and rotate it if this repo is public.

The Project is deployed on Vercel at https://ip-address-tracker-kappa-liart.vercel.app/
