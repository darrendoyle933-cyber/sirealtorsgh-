export type Listing = {
  id: string; title: string; location: string; area: string; type: "Sale" | "Rent";
  category: string; priceGhs: number; period?: "month" | "plot"; originalUsd?: number;
  bedrooms: number | null; bathrooms: number | null; size: string; acres?: number;
  image: string; description: string; highlights: string[]; amenities: string[];
  sample?: boolean; updated: string;
};

const sourceNote = "Additional property specifications were not included in the supplied source brief.";
export const initialListings: Listing[] = [
  { id:"flat-accra-3", title:"Three-bedroom flat", location:"Accra", area:"Accra", type:"Rent", category:"Apartment", priceGhs:9456, period:"month", originalUsd:800, bedrooms:3, bathrooms:null, size:"Size not stated in source", image:"/images/home-illustrative-2.png", description:`A three-bedroom flat in Accra. ${sourceNote}`, highlights:["Three bedrooms","Accra location","Monthly rental"], amenities:[], updated:"2026-12-04" },
  { id:"ogbojo-plots", title:"Twelve plots in Ogbojo", location:"Ogbojo, Accra", area:"Accra", type:"Sale", category:"Land", priceGhs:1654800, period:"plot", originalUsd:140000, bedrooms:null, bathrooms:null, size:"12 plots; size per plot not stated", image:"/images/home-illustrative-1.png", description:`Twelve plots in Ogbojo, priced per plot. ${sourceNote}`, highlights:["12 plots","Price is per plot","Ogbojo"], amenities:[], updated:"2026-12-04" },
  { id:"duplex-tseaddo", title:"Two-bedroom townhouse duplex", location:"Tseaddo", area:"Accra", type:"Rent", category:"Townhouse", priceGhs:17730, period:"month", originalUsd:1500, bedrooms:2, bathrooms:null, size:"Size not stated in source", image:"/images/home-illustrative-3.png", description:`A two-bedroom townhouse duplex in Tseaddo. ${sourceNote}`, highlights:["Two bedrooms","Townhouse duplex","Tseaddo"], amenities:[], updated:"2026-12-04" },
  { id:"apartment-tseaddo-3", title:"Three-bedroom apartment", location:"Tseaddo", area:"Accra", type:"Rent", category:"Apartment", priceGhs:9000, period:"month", bedrooms:3, bathrooms:null, size:"Size not stated in source", image:"/images/home-illustrative-2.png", description:`A three-bedroom apartment in Tseaddo. ${sourceNote}`, highlights:["Three bedrooms","Tseaddo","Monthly rental"], amenities:[], updated:"2026-12-04" },
  { id:"labone-house-4", title:"Contemporary four-bedroom home", location:"Labone", area:"Accra", type:"Sale", category:"House", priceGhs:7683000, originalUsd:650000, bedrooms:4, bathrooms:null, size:"Size not stated in source", image:"/images/home-illustrative-1.png", description:`A contemporary four-bedroom home in Labone. The supplied source describes the price as negotiable. ${sourceNote}`, highlights:["Four bedrooms","Negotiable","One Labone listing"], amenities:[], updated:"2026-12-04" },
  { id:"executive-tseaddo-4", title:"Executive four-bedroom house", location:"Tseaddo", area:"Accra", type:"Rent", category:"House", priceGhs:20094, period:"month", originalUsd:1700, bedrooms:4, bathrooms:null, size:"Size not stated in source", image:"/images/home-illustrative-1.png", description:`An executive four-bedroom house in Tseaddo. ${sourceNote}`, highlights:["Four bedrooms","Tseaddo","Monthly rental"], amenities:[], updated:"2026-12-04" },
  { id:"spintex-land-132", title:"1.32-acre land", location:"Spintex", area:"Accra", type:"Sale", category:"Land", priceGhs:37824000, originalUsd:3200000, bedrooms:null, bathrooms:null, size:"1.32 acres", acres:1.32, image:"/images/home-illustrative-1.png", description:`A 1.32-acre land listing in Spintex. ${sourceNote}`, highlights:["1.32 acres","Spintex","Sale"], amenities:[], updated:"2026-12-04" },
  { id:"executive-accra-6", title:"Six-bedroom executive home", location:"Accra", area:"Accra", type:"Rent", category:"House", priceGhs:41370, period:"month", originalUsd:3500, bedrooms:6, bathrooms:null, size:"Size not stated in source", image:"/images/home-illustrative-1.png", description:`A six-bedroom executive home in Accra. ${sourceNote}`, highlights:["Six bedrooms","Accra","Monthly rental"], amenities:[], updated:"2026-12-04" },
  { id:"tema-warehouse", title:"Commercial warehouse", location:"Tema", area:"Tema", type:"Sale", category:"Warehouse", priceGhs:23640000, originalUsd:2000000, bedrooms:null, bathrooms:null, size:"2,500 sqm · 1.8 acres", acres:1.8, image:"/images/commercial-illustrative.png", description:"A commercial warehouse in Tema, covering 2,500 sqm on 1.8 acres. Bedroom and bathroom counts do not apply to this commercial property.", highlights:["Commercial warehouse","2,500 sqm","1.8 acres"], amenities:[], updated:"2026-12-04" },
  { id:"aburi-uncompleted", title:"Uncompleted house", location:"Aburi", area:"Aburi", type:"Sale", category:"House", priceGhs:600000, bedrooms:null, bathrooms:null, size:"Size and bedroom count not stated in source", image:"/images/home-illustrative-3.png", description:`An uncompleted house in Aburi. ${sourceNote}`, highlights:["Uncompleted house","Aburi","Sale"], amenities:[], updated:"2026-12-04" },
  { id:"tseaddo-bq", title:"Four-bedroom home with boys’ quarters", location:"Tseaddo", area:"Accra", type:"Sale", category:"House", priceGhs:8865000, originalUsd:750000, bedrooms:4, bathrooms:null, size:"Size not stated in source", image:"/images/home-illustrative-1.png", description:`An executive four-bedroom house with boys’ quarters in Tseaddo. ${sourceNote}`, highlights:["Four bedrooms","Boys’ quarters","Tseaddo"], amenities:[], updated:"2026-12-04" },
  { id:"sample-kumasi-home", title:"Sample family home", location:"Kumasi", area:"Kumasi", type:"Sale", category:"House", priceGhs:3200000, bedrooms:3, bathrooms:2, size:"Approx. 185 sqm · sample specification", image:"/images/home-illustrative-1.png", description:"Sample listing for demonstration only. This is not a verified live property.", highlights:["Sample listing","Three bedrooms","Two bathrooms"], amenities:["Fitted kitchen","Covered parking"], sample:true, updated:"2026-12-03" },
  { id:"sample-takoradi-flat", title:"Sample coastal apartment", location:"Takoradi", area:"Takoradi", type:"Rent", category:"Apartment", priceGhs:7800, period:"month", bedrooms:2, bathrooms:2, size:"Approx. 110 sqm · sample specification", image:"/images/home-illustrative-2.png", description:"Sample listing for demonstration only. This is not a verified live property.", highlights:["Sample listing","Two bedrooms","Two bathrooms"], amenities:["Balcony","Secure parking"], sample:true, updated:"2026-12-02" },
  { id:"sample-accra-villa", title:"Sample garden residence", location:"Accra", area:"Accra", type:"Sale", category:"House", priceGhs:4400000, bedrooms:4, bathrooms:3, size:"Approx. 220 sqm · sample specification", image:"/images/home-illustrative-3.png", description:"Sample listing for demonstration only. This is not a verified live property.", highlights:["Sample listing","Four bedrooms","Three bathrooms"], amenities:["Garden","Covered parking"], sample:true, updated:"2026-12-01" },
  { id:"sample-kumasi-apartment", title:"Sample Kumasi apartment", location:"Kumasi", area:"Kumasi", type:"Rent", category:"Apartment", priceGhs:6500, period:"month", bedrooms:2, bathrooms:1, size:"Approx. 95 sqm · sample specification", image:"/images/home-illustrative-2.png", description:"Sample listing for demonstration only. This is not a verified live property.", highlights:["Sample listing","Two bedrooms","One bathroom"], amenities:["Balcony","Shared garden"], sample:true, updated:"2026-11-30" }
];

export const services = [
  ["Property Acquisition","Support for identifying and acquiring property in Ghana."],
  ["Investment Advisory","Property investment guidance rooted in diligence and transparency."],
  ["Designing & Construction","Design and construction support for property projects."],
  ["Development Consultancy","Consultancy for property development decisions and delivery."],
  ["Valuation & Survey","Property valuation and survey services."],
  ["Property / Facility Management","Property and facility management services."],
  ["Personal Client Services","Personal support shaped around each client's property needs."]
] as const;

export const team = [
  ["Abdul-Rahman Sowah Anyetei","Managing Director"],
  ["Fiifi Pappie Aggrey","Managing Partner (Sales)"],
  ["Winifred Adu Agyemang","Communications Manager"],
  ["Sesinam Ahedor","General Manager (Administration)"],
  ["Eric Atigah","Realtor (Operations)"],
  ["Majeed Abubakar","Realtor (Marketing & Facilities Management)"],
  ["Daniel Dodzi Dogbe","Building Design & Construction Manager"],
  ["Beatrice Annan","Secretary"],
  ["Martin Mintah","Accounts"],
  ["Justice Kloutse","Branding & Content Developer"],
  ["PERTER DURY","Spelling pending confirmation"]
] as const;
export const partners = ["NOVA YR Group","BBB","Sanctuary","Atlas Meridian","Harmattan"];
export const projects = [
  ["Zenith Heights","Mixed-use residential and retail","Airport City"],
  ["Nile Business Park","Industrial and logistics hub","Near Tema Port"],
  ["Verdant Greens","Eco-friendly housing","Cape Coast"]
] as const;
export const articles = [
  "How to Prepare a Ghana Property for Sale or Rent in 2026",
  "How to Buy Property Safely in Ghana: A 12-Step Checklist",
  "Title Verification Is Becoming a Market Standard"
];
export type Testimonial = { id: string; name: string; quote: string; service: string; rating: number; initials: string; sample: true };
export const initialTestimonials: Testimonial[] = [
  { id:"t-buy", name:"Ama Serwaa Mensah", quote:"The team kept each step clear while we worked through buying our home in Accra. I always knew what came next.", service:"Property acquisition · Accra", rating:5, initials:"AM", sample:true },
  { id:"t-rent", name:"Kofi Agyeman Boateng", quote:"They listened to what mattered for my family and helped us find a rental in Tema without making the process feel rushed.", service:"Rental search · Tema", rating:5, initials:"KB", sample:true },
  { id:"t-invest", name:"Abena Nyarko Owusu", quote:"Their investment advice helped me ask better questions and take a more considered view of a property opportunity.", service:"Investment advisory · Accra", rating:5, initials:"AO", sample:true },
  { id:"t-manage", name:"Kwame Nii Laryea", quote:"Having a team to coordinate property management made it easier to stay informed about my Accra property.", service:"Property management · Accra", rating:5, initials:"KL", sample:true }
];

export const phonePrimary = "+233 24 212 4051";
export const phoneSecondary = "+233 20 926 8092";
export const email = "Info@sirealtors.com";
export const address = "Plot 154A, Opposite Ernest Chemists, Community 16, Spintex Road, Accra, Ghana";
export const exchangeRate = 11.82;

export function formatGhs(value: number, period?: Listing["period"]) {
  const amount = `GH₵${new Intl.NumberFormat("en-GH", { maximumFractionDigits: 0 }).format(value)}`;
  return period === "month" ? `${amount} / month` : period === "plot" ? `${amount} / plot` : amount;
}
export function formatPrice(listing: Listing) {
  const main = formatGhs(listing.priceGhs, listing.period);
  if (!listing.originalUsd) return main;
  const usd = `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(listing.originalUsd)}${listing.period === "month" ? " / month" : listing.period === "plot" ? " / plot" : ""}`;
  return { main, usd };
}
export function fact(value: number | null, unit: string) {
  return value === null ? `Not stated / not applicable · ${unit}` : `${value} ${unit}`;
}
export function whatsapp(message: string, phone = "233242124051") {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
