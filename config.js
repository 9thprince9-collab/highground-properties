// HIGHGROUNDPROPERTIES  •  START HERE
// Edit text inside quotes. Leave missing links empty (""). Save, then refresh.
// This file is public. Never put a password, private token or API key here.
window.PROPERTY_SITE = {
  // 1. Branding. Replace the picture file or change its path below.
  brand: "HighGroundProperties",
  logo: "images/logo.png",
  location: "Santa Maria, Laguna",
  showIntro: true,
  introSound: "", // Optional, e.g. "videos/ambience.mp3". Sound starts muted.

  // 2. Contact details. Use a full https:// link for Facebook.
  phone: "",          // e.g. "+63 9XX XXX XXXX"
  email: "",          // [YOUR_EMAIL]
  facebook: "",       // [YOUR_FACEBOOK_LINK]
  whatsapp: "",       // [YOUR_WHATSAPP_NUMBER] Include the country code. Leave blank for "Coming soon".
  office: "",         // [YOUR_OFFICE_ADDRESS]
  hours: "",          // [YOUR_BUSINESS_HOURS]

  // 3. Jotform. Paste the public form URL, not an HTML embed snippet.
  // Example format "https://form.jotform.com/123456789012345"
  // Without a URL the page prepares a copyable inquiry and sends nothing.
  jotform: "",
  // Match each value to the "Unique Name" of the corresponding Jotform field.
  fields: { lot: "lotType", area: "lotArea", reason: "inquiryType", price: "estimatedPrice" },
  forwardUTM: true, // Pass only standard campaign parameters to the opened form.

  // Site visits. Paste your public Calendly event link between the quotes.
  // Leave blank to show "Coming soon" and keep the visit inquiry available.
  calendly: "https://calendly.com/contact-highgroundproperties/others",
  // 4. Replace these sample visuals with your own before advertising.
  // Keep the photo disclosure on until ALL sample photos have been replaced.
  samplePhotos: true,
  panoramas: ["images/sunrise.webp", "images/hills.webp", "images/coconut-road.webp"],
  droneVideo: "", // [YOUR_DRONE_VIDEO] relative MP4 path or full YouTube URL
  videoPoster: "images/forest.webp",
  sampleReel: "videos/preview.mp4",
  mapEmbed: "",  // Google Maps > Share > Embed a map. Paste only the src URL here.
  directions: "", // Exact public map link. Empty shows the municipality only.
  landmarks: [],  // e.g. ["Verified place — 12 min by car", "Another place — 20 min"]

  // 5. Lot prices are pesos per square meter. Use plain numbers without commas.
  // Keep the first entry as Regular Inner Lot. The headline uses this rate.
  lots: [
    { name: "Regular Inner Lot", rate: 3000, image: "images/meadow.webp",
      description: "Our lowest rate per square meter for an interior parcel." },
    { name: "Prime Inner Lot", rate: 3200, image: "images/roadside.webp",
      description: "Compare prime interior locations on the current lot plan." },
    { name: "Corner Lot", rate: 3500, image: "images/corner.webp",
      description: "Ask about the frontage and dimensions of a corner parcel." },
    { name: "Commercial Lot (CML)", rate: 3500, image: "images/commercial.webp",
      description: "Check the permitted uses for the business you have in mind." }
  ],

  // 6. Gallery. Each pair contains a file path followed by its description.
  gallery: [
    ["images/coconut-road.webp", "A road through coconut palms"],
    ["images/hills.webp", "Sunlit grassland and distant hills"],
    ["images/palms.webp", "Coconut palms beside open fields"],
    ["images/river.webp", "A winding road beside a stream"],
    ["images/valley.webp", "Farmland below a mountain ridge"],
    ["images/aerial.webp", "Green terraces from above"]
  ],

  // 7. Add verified answers in your own words. No empty answer is shown.
  answers: {
    area: "",        // [MINIMUM_AND_MAXIMUM_LOT_AREA]
    terms: "",       // [YOUR_PAYMENT_TERMS]
    reservation: "", // [RESERVATION_FEE]
    titles: "",      // [TITLE_AND_OWNERSHIP_DETAILS]
    utilities: "",   // [WATER_AND_ELECTRICITY]
    fees: ""         // [ADDITIONAL_COSTS]
  },

  // 8. Optional marketing placeholders only. These do NOT load any trackers.
  googleAnalyticsId: "", // [YOUR_GOOGLE_ANALYTICS_ID]
  metaPixelId: ""        // [YOUR_META_PIXEL_ID]
};
