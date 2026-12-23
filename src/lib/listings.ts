export type ListingPhoto = {
  src: string;
  alt: string;
};

export type Listing = {
  slug: string;
  status: "active" | "pending" | "sold";
  statusLabel: string;
  addressLine: string;
  cityStateZip: string;
  fullAddress: string;
  community: string;
  listPrice: number;
  mlsNumber: string;
  bedrooms: number;
  bathsFull: number;
  sqft: number;
  acres: number;
  yearBuilt: number;
  stories: string;
  garage: string;
  hoa: string;
  heroPhoto: string;
  photos: ListingPhoto[];
  videoYoutubeId: string;
  videoUrl: string;
  showingNote: string;
  neighborIntro: string;
  highlights: string[];
  specs: { label: string; value: string }[];
};

const doddPhotos: ListingPhoto[] = [
  { src: "/listings/1608-dodd-trail/fs2612211-1000.jpg", alt: "Front exterior of 1608 Dodd Trail" },
  { src: "/listings/1608-dodd-trail/fs2612211-1001.jpg", alt: "Driveway and front of the home" },
  { src: "/listings/1608-dodd-trail/fs2612211-1002.jpg", alt: "Front entry and attached garage" },
  { src: "/listings/1608-dodd-trail/fs2612211-1003.jpg", alt: "Covered front door" },
  { src: "/listings/1608-dodd-trail/fs2612211-1004.jpg", alt: "Entry hall looking toward the kitchen" },
  { src: "/listings/1608-dodd-trail/fs2612211-1005.jpg", alt: "Entry hall with storage bench" },
  { src: "/listings/1608-dodd-trail/fs2612211-1006.jpg", alt: "Living room with French doors" },
  { src: "/listings/1608-dodd-trail/fs2612211-1007.jpg", alt: "Living room seating area" },
  { src: "/listings/1608-dodd-trail/fs2612211-1008.jpg", alt: "Living room looking toward the entry" },
  { src: "/listings/1608-dodd-trail/fs2612211-1009.jpg", alt: "Living room open to the kitchen" },
  { src: "/listings/1608-dodd-trail/fs2612211-1010.jpg", alt: "Dining area beside the kitchen" },
  { src: "/listings/1608-dodd-trail/fs2612211-1011.jpg", alt: "Kitchen island and stainless appliances" },
  { src: "/listings/1608-dodd-trail/fs2612211-1012.jpg", alt: "Kitchen with new cabinets" },
  { src: "/listings/1608-dodd-trail/fs2612211-1013.jpg", alt: "Kitchen from the dining side" },
  { src: "/listings/1608-dodd-trail/fs2612211-1014.jpg", alt: "Kitchen, range, and dining area" },
  { src: "/listings/1608-dodd-trail/fs2612211-1015.jpg", alt: "Laundry closet with washer and dryer" },
  { src: "/listings/1608-dodd-trail/fs2612211-1016.jpg", alt: "Updated bathroom with new vanity" },
  { src: "/listings/1608-dodd-trail/fs2612211-1017.jpg", alt: "Bedroom with ceiling fan" },
  { src: "/listings/1608-dodd-trail/fs2612211-1018.jpg", alt: "Bedroom with dresser and ensuite door" },
  { src: "/listings/1608-dodd-trail/fs2612211-1019.jpg", alt: "Bedroom with windows" },
  { src: "/listings/1608-dodd-trail/fs2612211-1020.jpg", alt: "Bedroom with vaulted ceiling" },
  { src: "/listings/1608-dodd-trail/fs2612211-1021.jpg", alt: "Updated bathroom with tiled floor" },
  { src: "/listings/1608-dodd-trail/fs2612211-1022.jpg", alt: "Walk-in closet" },
  { src: "/listings/1608-dodd-trail/fs2612211-1023.jpg", alt: "Second bedroom with vaulted ceiling" },
  { src: "/listings/1608-dodd-trail/fs2612211-1024.jpg", alt: "Second bedroom toward the hallway" },
  { src: "/listings/1608-dodd-trail/fs2612211-1025.jpg", alt: "Rear exterior of the home" },
  { src: "/listings/1608-dodd-trail/fs2612211-1026.jpg", alt: "Backyard" },
  { src: "/listings/1608-dodd-trail/fs2612211-1027.jpg", alt: "Side and rear yard" },
  { src: "/listings/1608-dodd-trail/fs2612211-1028.jpg", alt: "Rear French doors and patio" },
  { src: "/listings/1608-dodd-trail/fs2612211-1029.jpg", alt: "Patio and rear French doors" },
];

export const listings: Listing[] = [
  {
    slug: "1608-dodd-trail",
    status: "active",
    statusLabel: "On the Market · Showings Begin Saturday, Dec 26, 2026",
    addressLine: "1608 Dodd Trail",
    cityStateZip: "Murfreesboro, TN 37128",
    fullAddress: "1608 Dodd Trail, Murfreesboro, TN 37128",
    community: "Sawyer Green",
    listPrice: 294900,
    mlsNumber: "3650614",
    bedrooms: 2,
    bathsFull: 2,
    sqft: 1091,
    acres: 0.11,
    yearBuilt: 2000,
    stories: "One-Story",
    garage: "Attached 1-Car Garage",
    hoa: "No HOA",
    heroPhoto: "/listings/1608-dodd-trail/fs2612211-1000.jpg",
    photos: doddPhotos,
    videoYoutubeId: "gWLb8h9eb1Q",
    videoUrl: "https://www.youtube.com/watch?v=gWLb8h9eb1Q",
    showingNote: "Showings begin Saturday, Dec 26, 2026.",
    neighborIntro:
      "Want to know what 1608 Dodd Trail sells for, or get a quick heads-up when another home hits the market nearby? Drop your info below—no spam, just useful neighborhood updates.",
    highlights: [
      "Freshly updated within the last 8 months: new kitchen cabinets, new bathroom vanities, sinks, faucets, and tiled bathroom floors, new French doors, and fresh paint throughout.",
      "Vaulted ceilings, easy one-level living on a quiet, low-maintenance lot with no HOA.",
      "All appliances stay: about 6-month-old range, refrigerator, and dishwasher, plus washer and dryer, plus custom shades and drapes.",
      "Major systems updated: 4-to-5-year-old roof and 4-year-old HVAC.",
      "Attached garage with two openers, electric water heater, city water, and city sewer.",
    ],
    specs: [
      { label: "Beds", value: "2" },
      { label: "Baths", value: "2 Full" },
      { label: "Sq Ft", value: "1,091" },
      { label: "Lot", value: "0.11 Acres" },
      { label: "Built", value: "2000" },
      { label: "Style", value: "One-Story" },
      { label: "Garage", value: "1-Car Attached" },
      { label: "HOA", value: "None" },
    ],
  },
];

export function getListing(slug: string): Listing | undefined {
  return listings.find((listing) => listing.slug === slug);
}

export function getActiveListings(): Listing[] {
  return listings.filter((listing) => listing.status === "active");
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
