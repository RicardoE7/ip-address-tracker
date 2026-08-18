# Reflection

I started by locking in typography, colors, and input size, then built the page around a search form, results card, and map. Custom CSS came first; I later moved the UI to Tailwind so layout and breakpoints sat next to the markup.

The main challenge was wiring IPify and Leaflet so one failure did not kill the other. Map setup originally ran first. If Leaflet did not load, the script crashed before any lookup. I split those paths, and I dropped the idea that the map needed its own API key—OpenStreetMap tiles were enough. Serving the folder over HTTP also mattered, because opening the file directly can block `fetch`.

The ISP field stayed empty even when the rest of the card and pin updated. IPify often omits `isp` and stores the provider under `as.name`. A formatter now uses `isp`, then the AS name, then a dash. When a lookup fails, the message lands in the Location field so the rest of the UI does not go silent.

I also fixed hover (a pointer cursor on the search button), kept the card stacked until the viewport could hold four columns, and stopped using a `left: 50%` trick that caused a horizontal scrollbar at 320px. I finished by rewriting the README as a product doc rather than a walkthrough, then deployed the tracker on Vercel.

Next I would hide the IPify key behind a small backend, add a clearer loading state, compile Tailwind instead of using the browser runtime, and add tests that a lookup fills the card and moves the marker.
