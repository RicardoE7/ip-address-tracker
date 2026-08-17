const API_KEY = "at_cW0ZN65xzXrw2OnSGQwRgTPzHAflj";
const IPIFY_URL = "https://geo.ipify.org/api/v2/country,city";

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const submitButton = form.querySelector("button[type='submit']");
const results = document.getElementById("results");
const ipEl = document.getElementById("ip-address");
const locationEl = document.getElementById("location");
const timezoneEl = document.getElementById("timezone");
const ispEl = document.getElementById("isp");

let map;
let marker;

function initMap() {
  if (typeof L === "undefined") {
    console.error("Leaflet did not load. The IP lookup will still run.");
    return;
  }

  map = L.map("map", { zoomControl: true }).setView([51.505, -0.09], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18,
  }).addTo(map);

  const markerIcon = L.icon({
    iconUrl: "./images/icon-location.svg",
    iconSize: [46, 56],
    iconAnchor: [23, 56],
  });

  marker = L.marker([51.505, -0.09], { icon: markerIcon }).addTo(map);
}

function updateMap(lat, lng) {
  if (!map || !marker) {
    return;
  }

  map.setView([lat, lng], 13);
  marker.setLatLng([lat, lng]);
  setTimeout(() => map.invalidateSize(), 0);
}

function isIpAddress(value) {
  const ipv4 = /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;
  const ipv6 = /^[0-9a-f:]+$/i;
  return ipv4.test(value) || (value.includes(":") && ipv6.test(value));
}

function formatLocation({ city, region, postalCode, country }) {
  const place = [city, region].filter(Boolean).join(", ");
  const withPostal = [place, postalCode].filter(Boolean).join(" ");
  return withPostal || country || "-";
}

function formatIsp(data) {
  const isp = typeof data.isp === "string" ? data.isp.trim() : "";
  const asName = typeof data.as?.name === "string" ? data.as.name.trim() : "";
  return isp || asName || "-";
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  results?.setAttribute("aria-busy", String(isLoading));
}

function showError(message) {
  ipEl.textContent = "-";
  locationEl.textContent = message;
  timezoneEl.textContent = "UTC";
  ispEl.textContent = "-";
}

function updateResults(data) {
  const { location } = data;

  ipEl.textContent = data.ip || "-";
  locationEl.textContent = formatLocation(location || {});
  timezoneEl.textContent = location?.timezone ? `UTC ${location.timezone}` : "UTC";
  ispEl.textContent = formatIsp(data);

  if (typeof location?.lat === "number" && typeof location?.lng === "number") {
    updateMap(location.lat, location.lng);
  }
}

async function lookupIpify(query) {
  const params = new URLSearchParams({ apiKey: API_KEY });

  if (query) {
    params.set(isIpAddress(query) ? "ipAddress" : "domain", query);
  }

  const response = await fetch(`${IPIFY_URL}?${params.toString()}`);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.messages || data.message || "Unable to fetch location data.";
    throw new Error(message);
  }

  return data;
}

async function handleLookup(query = "") {
  setLoading(true);

  try {
    const data = await lookupIpify(query.trim());
    updateResults(data);
  } catch (error) {
    showError(error.message);
  } finally {
    setLoading(false);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleLookup(input.value);
});

initMap();
handleLookup();
window.addEventListener("load", () => map?.invalidateSize());
