export const BUSINESS_INFO = {
  name: "GUPTA MEDICAL STORES",
  shortName: "Gupta Medical Stores",
  localIdentity: "Master Sahab / Motilal Ji Ka Dwaakhana",
  address:
    "Main Road, Beside CHC/Government Hospital, Tamkuhi Raj, Kushinagar, Uttar Pradesh – 274407",
  shortAddress: "Main Road, Beside CHC/Government Hospital, Tamkuhi Raj, UP – 274407",
  cityStatePin: "Tamkuhi Raj, Kushinagar, Uttar Pradesh – 274407",
  landmark: "Beside CHC / Government Hospital, Main Road",
  phoneDisplay: "07054152619",
  phoneHref: "tel:+917054152619",
  whatsappNumber: "917054152619",
  whatsappDefaultMessage:
    "Hello Gupta Medical Stores, I would like to enquire about medicine availability and delivery in Tamkuhi Raj.",
  googleRating: "4.9",
  googleRatingOutOf: "4.9/5",
  googleReviewsCount: 85,
  listedService: "Medicine Delivery",
  listedClosingTime: "Open until 10 PM",
  closingTimeShort: "10 PM",
  googleMapsListingUrl:
    "https://www.google.com/maps/search/?api=1&query=Gupta+Medical+Stores+Main+Road+Beside+CHC+Government+Hospital+Tamkuhi+Raj+Kushinagar+Uttar+Pradesh+274407",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Gupta+Medical+Stores+Main+Road+Beside+CHC+Government+Hospital+Tamkuhi+Raj+Kushinagar+Uttar+Pradesh+274407",
};

export function createWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || BUSINESS_INFO.whatsappDefaultMessage);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Medicines", href: "#medicines" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const TRUST_ITEMS = [
  {
    id: "rating",
    value: "4.9 / 5",
    label: "Google Rating",
    detail: "Verified public rating on Google",
    iconName: "star",
  },
  {
    id: "reviews",
    value: "85",
    label: "Customer Reviews",
    detail: "Shared by local visitors & families",
    iconName: "users",
  },
  {
    id: "location",
    value: "Main Road",
    label: "Convenient Local Location",
    detail: "Beside CHC / Government Hospital",
    iconName: "mapPin",
  },
  {
    id: "delivery",
    value: "Available",
    label: "Medicine Delivery Service",
    detail: "Call or WhatsApp for delivery enquiries",
    iconName: "truck",
  },
];

export const MEDICINE_CATEGORIES = [
  {
    id: "general-medicines",
    title: "General Medicines",
    description:
      "Routine prescription and over-the-counter formulations. Call or message to check current stock at the counter.",
    image: "/images/cat-general-medicines.jpg",
    imageAlt:
      "Clean arrangement of blister packs and glass medicine bottles representing General Medicines",
    sampleExamples: [
      "Sample Demo: Fever & Pain Relief Tablets",
      "Sample Demo: Digestive & Antacid Formulations",
      "Sample Demo: Seasonal Cold & Allergy Care",
    ],
    enquiryText:
      "Hello Gupta Medical Stores, I would like to check availability for General Medicines.",
  },
  {
    id: "healthcare-products",
    title: "Healthcare Products",
    description:
      "Everyday home health monitoring devices and supportive medical essentials for families.",
    image: "/images/cat-healthcare-products.svg",
    imageAlt:
      "Digital thermometer, blood pressure monitor, and pulse oximeter representing Healthcare Products",
    sampleExamples: [
      "Sample Demo: Digital Thermometers",
      "Sample Demo: Blood Pressure Monitors",
      "Sample Demo: Pulse Oximeters & Nebulizers",
    ],
    enquiryText:
      "Hello Gupta Medical Stores, I would like to enquire about Healthcare Products availability.",
  },
  {
    id: "personal-care",
    title: "Personal Care",
    description:
      "Daily hygiene, gentle skincare, and personal wellness products selected for everyday household needs.",
    image: "/images/cat-personal-care.jpg",
    imageAlt:
      "Minimalist skincare bottles and hygiene essentials representing Personal Care",
    sampleExamples: [
      "Sample Demo: Gentle Skin & Body Cleansers",
      "Sample Demo: Oral Hygiene Essentials",
      "Sample Demo: Antiseptic Soaps & Sanitizers",
    ],
    enquiryText:
      "Hello Gupta Medical Stores, I would like to enquire about Personal Care products.",
  },
  {
    id: "baby-care",
    title: "Baby Care",
    description:
      "Mild, parent-trusted care products for infants and toddlers, from gentle lotions to feeding essentials.",
    image: "/images/cat-baby-care.jpg",
    imageAlt:
      "Gentle baby lotion and soft cotton essentials representing Baby Care",
    sampleExamples: [
      "Sample Demo: Mild Baby Lotions & Oils",
      "Sample Demo: Diaper Rash & Skin Creams",
      "Sample Demo: Infant Hygiene Wipes & Powder",
    ],
    enquiryText:
      "Hello Gupta Medical Stores, I would like to enquire about Baby Care items.",
  },
  {
    id: "vitamins-wellness",
    title: "Vitamins & Wellness",
    description:
      "Nutritional supplements, daily multivitamins, and hydration support to complement balanced living.",
    image: "/images/cat-vitamins-wellness.jpg",
    imageAlt:
      "Amber supplement bottles and vitamin capsules representing Vitamins and Wellness",
    sampleExamples: [
      "Sample Demo: Daily Multivitamin Capsules",
      "Sample Demo: Calcium & Vitamin D3 Support",
      "Sample Demo: Electrolyte & Hydration Sachets",
    ],
    enquiryText:
      "Hello Gupta Medical Stores, I would like to enquire about Vitamins and Wellness products.",
  },
  {
    id: "first-aid",
    title: "First Aid Essentials",
    description:
      "Clean dressings, antiseptic solutions, and ready-to-use home first-aid supplies for prompt care.",
    image: "/images/cat-first-aid.jpg",
    imageAlt:
      "Sterile bandages, cotton rolls, and antiseptic bottle representing First Aid Essentials",
    sampleExamples: [
      "Sample Demo: Sterile Bandages & Gauze Pads",
      "Sample Demo: Antiseptic Liquids & Creams",
      "Sample Demo: Medical Tape & Cotton Rolls",
    ],
    enquiryText:
      "Hello Gupta Medical Stores, I would like to enquire about First Aid Essentials.",
  },
];

export const SERVICES_LIST = [
  {
    id: "availability-enquiry",
    step: "01",
    title: "Medicine Availability Enquiry",
    description:
      "Save an unnecessary trip by confirming whether the medicine or healthcare product you need is available before visiting our Main Road counter.",
    highlight: "Quick phone or WhatsApp stock check",
    ctaLabel: "Check Availability on WhatsApp",
    ctaType: "whatsapp",
    whatsappMessage:
      "Hello Gupta Medical Stores, I would like to check the availability of a medicine before visiting.",
    iconName: "searchCheck",
  },
  {
    id: "pharmacy-assistance",
    step: "02",
    title: "Pharmacy Assistance",
    description:
      "Clear, respectful counter assistance for everyday healthcare essentials, wellness categories, and locating items cleanly right beside CHC / Government Hospital.",
    highlight: "Located beside CHC / Government Hospital",
    ctaLabel: "Call Our Pharmacy",
    ctaType: "phone",
    iconName: "heartHandshake",
  },
  {
    id: "delivery-enquiry",
    step: "03",
    title: "Medicine Delivery Enquiry",
    description:
      "Need medicines brought to your doorstep? Reach out by phone or WhatsApp to enquire about our listed Medicine Delivery service and local feasibility.",
    highlight: "Listed Service: Medicine Delivery",
    ctaLabel: "Enquire for Delivery",
    ctaType: "whatsapp",
    whatsappMessage:
      "Hello Gupta Medical Stores, I would like to enquire about Medicine Delivery.",
    iconName: "truck",
    featured: true,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "location",
    title: "Convenient Local Location",
    description:
      "Positioned directly on Main Road beside the CHC / Government Hospital in Tamkuhi Raj, making essential visits quick and straightforward.",
    iconName: "mapPin",
  },
  {
    id: "service",
    title: "Attentive Customer Service",
    description:
      "Known locally as Master Sahab / Motilal Ji Ka Dwaakhana, offering approachable, patient-first communication at the counter and over the phone.",
    iconName: "heartHandshake",
  },
  {
    id: "availability",
    title: "Direct Availability Enquiries",
    description:
      "Call 07054152619 or send a WhatsApp enquiry beforehand so you know what is ready before leaving home.",
    iconName: "phoneCall",
  },
  {
    id: "delivery",
    title: "Delivery Enquiry Support",
    description:
      "Convenient Medicine Delivery enquiries handled directly by the store team when getting to the pharmacy in person is difficult.",
    iconName: "truck",
  },
  {
    id: "reputation",
    title: "Trusted Google Reputation",
    description:
      "Backed by a 4.9/5 rating across 85 Google reviews from visitors in Tamkuhi Raj and surrounding areas.",
    iconName: "award",
  },
];
