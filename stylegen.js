/* eslint-disable prettier/prettier */
/* eslint-disable linebreak-style */
/* eslint-disable import/extensions */
import { generateStyle } from "./index.js";
import fs from "node:fs";

const style = generateStyle({
  sourcesUrl: "https://cdn.digitransit.fi/", // <-- You can override the default sources URL. The default is https://api.digitransit.fi/
  // OR sourcesUrl: ["https://cdn.digitransit.fi/", "vector"], // <---- [{ HOST_URL }, { SOURCE_NAME }] Use this to replace the specified source URL as a whole instead of only the hostname
  glyphsUrl: "", // Possibility to overwrite fonts url, an empty string does nothing
  spriteUrl: "", // Possibility to overwrite sprite url
  queryParams: [
    // It's possible to add query parameters to urls, for example apikeys.
    {
      url: "https://cdn.digitransit.fi/", // Url pattern where the parameter should be added
      name: "digitransit-subscription-key",
      value: "bbc7a56df1674c59822889b1bc84e7ad",
    },
  ],

  components: {
    // Set each layer you want to include to true

    // Styles
    base: { enabled: true }, // Enabled by default
    municipal_borders: { enabled: true },
    routes: { enabled: false },
    text: { enabled: true }, // Enabled by default
    subway_entrance: { enabled: true },
    poi: { enabled: true },
    park_and_ride: { enabled: false },
    ticket_sales: { enabled: false },
    stops: { enabled: true },
    citybikes: { enabled: false },
    ticket_zones: { enabled: true },
    ticket_zone_labels: { enabled: true },

    // Themes
    text_sv: { enabled: false },
    text_fisv: { enabled: false },
    text_en: { enabled: true },
    regular_routes: { enabled: false },
    near_bus_routes: { enabled: false },
    routes_with_departures_only: { enabled: true },
    regular_stops: { enabled: true },
    near_bus_stops: { enabled: false },
    print: { enabled: false },
    greyscale: { enabled: false },
    simplified: { enabled: false },
    "3d": { enabled: true },
    driver_info: { enabled: false },
  },
});

fs.writeFile("style.json", JSON.stringify(style), (err) => {if (err) throw err});
