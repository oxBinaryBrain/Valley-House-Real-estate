// Single source of truth for the property. The rebrand moves the
// page from a hard, transaction-oriented listing toward a softer
// "stay" framing: no price tag, no license number, no DRE jargon,
// no floorplan-sqft grid. The property is presented as a place you
// could spend a week, not a deal you could close.

export const listing = {
  ref: "Stay 0826",
  // Two-line title. Same italic+roman contrast the hero uses.
  title: { line1: "Valley", line2: "House" },
  subtitle: "A four-bedroom stay in the oaks above Carmel-by-the-Sea",
  lede:
    "Board-formed concrete and weathered cedar on four private acres, with a guest casita, an outdoor bath, and a 25-meter lap pool at the edge of the oaks.",
  location: "Carmel-by-the-Sea, California",
  coords: "36.5552° N · 121.9233° W",
  type: "Sleeps 8 · 4 bedrooms · 1 casita",
  // A "stay" framing instead of a real-estate license. Host = the
  // person a guest would talk to, not a licensed broker.
  agent: {
    name: "Aurelia Hart",
    role: "Host · lives in Carmel Valley",
    tenure: "Seventeen summers on the California coast",
    phone: "+1 (831) 555 · 0199",
    phoneHref: "tel:+18315550199",
    email: "aurelia@valleyhouse.co",
    emailHref: "mailto:aurelia@valleyhouse.co",
    office: {
      line1: "4 Pfeiffer Ridge Road",
      line2: "Carmel-by-the-Sea · California · 93920",
    },
  },
  brand: {
    name: "Valley House",
    shortMark: "VH",
    founded: 2023,
    quietList: "A handful of stays on the California coast.",
  },
};

// Four small facts about the stay. No plot size, no sqft count.
export const stats = [
  { label: "Sleeps", value: "8", unit: "guests" },
  { label: "Bedrooms", value: "4", unit: "+ casita" },
  { label: "Pool", value: "25", unit: "m lap" },
  { label: "To the beach", value: "6", unit: "min" },
];

// Three short quotes from guests who stayed. Not "field notes" from
// the architect, just people who were there.
export const pullQuotes = [
  {
    eyebrow: "From a guest, August",
    line: "We woke to oaks. We ate at the kitchen island. We did nothing all week, and it felt like the most considered week of our year.",
    attribution: "Hana + Theo, San Francisco",
  },
  {
    eyebrow: "From a guest, May",
    line: "The morning light comes in through the kitchen at seven-fifteen and leaves the great room at four. You set your watch by the house.",
    attribution: "Naomi, Brooklyn",
  },
  {
    eyebrow: "From a guest, October",
    line: "We walked the trail down to the cove every morning before coffee. The lap pool at dusk was the only loud thing for miles.",
    attribution: "Pablo + Inés, Mexico City",
  },
];

// Three things the stay has, framed as guest-facing amenities, not
// technical specs. No floor counts, no sqft, no "off-grid capable".
export const features = [
  {
    icon: "HomeModern",
    title: "Four bedrooms, one casita",
    body:
      "Each bedroom opens onto its own terrace through a nine-foot glass pivot door. The casita sits at the edge of the oaks for whoever wants the most privacy.",
    span: "md:col-span-7",
    accent: "from-sage-200/60 to-transparent",
  },
  {
    icon: "Sun",
    title: "A kitchen made for cooking",
    body:
      "Pietra Cardosa island, Calacatta Vagli worktops, a wood-fired oven we keep stoked. We send a box of provisions before you arrive.",
    span: "md:col-span-5",
    accent: "from-paper-200/60 to-transparent",
  },
  {
    icon: "ArrowsPointingOut",
    title: "A trail down to a private cove",
    body:
      "Ten minutes from the back gate, through the oaks, to a small beach that almost no one uses. We lend wellies and a flashlight.",
    span: "md:col-span-5",
    accent: "from-sage-200/40 to-transparent",
  },
  {
    icon: "CubeTransparent",
    title: "An outdoor bath under the stars",
    body:
      "Honed travertine, cold and hot, lit by a single bulb. Best at midnight, after the lap pool, before bed.",
    span: "md:col-span-7",
    accent: "from-clay-400/30 to-transparent",
  },
  {
    icon: "Square3Stack3D",
    title: "A library of books",
    body:
      "Around eight hundred. Mostly California writers, some cookbooks, a handful of architecture monographs. We add a few new ones each season.",
    span: "md:col-span-4",
    accent: "from-paper-200/70 to-transparent",
  },
  {
    icon: "Sparkles",
    title: "Off the grid, on the land",
    body:
      "Solar on the roof, a battery in the basement, well water and a small orchard. We compost. We do our best.",
    span: "md:col-span-4",
    accent: "from-sage-200/40 to-transparent",
  },
  {
    icon: "Sparkles",
    title: "Turnkey, with a few quirks",
    body:
      "Sheets and towels, firewood by the door, candles in the library. The espresso machine is temperamental, please be patient.",
    span: "md:col-span-4",
    accent: "from-paper-200/50 to-transparent",
  },
];

export const gallery = [
  {
    title: "The Great Room",
    caption: "Twenty-two foot ceilings, a fireplace we light every night",
    palette: ["#FAF7F2", "#E8E0D2", "#6B8159", "#23575C", "#25231F"],
  },
  {
    title: "Kitchen & Island",
    caption: "Pietra Cardosa, Calacatta Vagli, unlacquered brass",
    palette: ["#F2EDE4", "#23575C", "#A89E8C", "#E6DFD0", "#D7CFC0"],
  },
  {
    title: "Primary Suite",
    caption: "South exposure, private terrace, oak outside the window",
    palette: ["#23575C", "#6B8159", "#E8E0D2", "#A89E8C", "#25231F"],
  },
  {
    title: "Outdoor Bath",
    caption: "Honed travertine, lit by a single bulb at midnight",
    palette: ["#A89E8C", "#E6DFD0", "#C87456", "#E7C77B", "#25231F"],
  },
  {
    title: "Lap Pool at Dusk",
    caption: "Twenty-five meters, just below the oaks",
    palette: ["#6B8159", "#A89E8C", "#E8E0D2", "#E6DFD0", "#FAF7F2"],
  },
  {
    title: "The Studio",
    caption: "North light, mezzanine, a desk facing the trees",
    palette: ["#FAF7F2", "#23575C", "#E8E0D2", "#A89E8C", "#25231F"],
  },
];

// Floorplan rooms — kept as a useful diagram for guests who want
// to imagine the layout, but stripped of the spec-sheet feel.
export const rooms = [
  { code: "GREAT ROOM", area: "Open plan", height: "22 ft ceiling", layout: { x: "5%", y: "7%", w: "40%", h: "37%" } },
  { code: "KITCHEN", area: "Open to great room", height: "12 ft ceiling", layout: { x: "46%", y: "7%", w: "16%", h: "37%" } },
  { code: "PRIMARY SUITE", area: "South terrace", height: "Oak view", layout: { x: "63%", y: "7%", w: "32%", h: "24%" } },
  { code: "BATH HOUSE", area: "Indoor / outdoor", height: "Under the stars", layout: { x: "63%", y: "33%", w: "16%", h: "22%" } },
  { code: "STUDIO", area: "Mezzanine", height: "North light", layout: { x: "80%", y: "33%", w: "15%", h: "22%" } },
  { code: "LIBRARY", area: "Eight hundred books", height: "South-facing", layout: { x: "5%", y: "46%", w: "12%", h: "20%" } },
  { code: "CASITA", area: "At the edge of the oaks", height: "Most private", layout: { x: "18%", y: "46%", w: "14%", h: "20%" } },
  { code: "ORCHARD", area: "Lemon, fig, pomegranate", height: "Outdoor", layout: { x: "33%", y: "46%", w: "15%", h: "20%" } },
];

export const totals = [
  { label: "Bedrooms", value: "4 + casita" },
  { label: "Sleeps", value: "8 guests" },
  { label: "Acres", value: "4" },
  { label: "To the cove", value: "10 min walk" },
];

// Distances reframed as "things to do nearby" rather than drive-time
// matrix. Same content, softer copy.
export const distances = [
  { place: "Carmel Beach", time: "6 min" },
  { place: "The bakery on 7th", time: "8 min" },
  { place: "Post Ranch Inn (for dinner)", time: "14 min" },
  { place: "Big Sur Bakery", time: "45 min" },
  { place: "Monterey airport", time: "18 min" },
  { place: "San Francisco (drive up the coast)", time: "2 hr 40 min" },
  { place: "Los Angeles (drive up the coast)", time: "4 hr 20 min" },
];

export const climate = [
  { label: "Annual sunshine", value: "265 days" },
  { label: "Mean temperature", value: "59°F" },
  { label: "Coastal exposure", value: "Southwest" },
  { label: "Annual rainfall", value: "20 in" },
];

// Nav items. The page sections change names too: "The residence",
// "What it has", "What it looks like", "Where it is", "Stay with us".
export const navItems = [
  { label: "The house", href: "#residence" },
  { label: "What it has", href: "#estate" },
  { label: "Gallery", href: "#gallery" },
  { label: "Layout", href: "#floorplan" },
  { label: "Location", href: "#location" },
  { label: "Stay with us", href: "#contact" },
];

export const sections = [
  { id: "hero", label: "Home" },
  { id: "residence", label: "Residence" },
  { id: "estate", label: "Estate" },
  { id: "gallery", label: "Gallery" },
  { id: "floorplan", label: "Floorplan" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];
