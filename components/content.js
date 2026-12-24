// Edit your website text, prices and contact details here.

export const contact = {
  whatsappNumber: "918817761966", // country code + number, digits only
  whatsappDisplay: "+91 8817761966",
  email: "mustafasw99@gmail.com",
  address: "Vijay Nagar, Indore, Madhya Pradesh (452010)",
};

export const lastUpdated = "December 5, 2026";

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "courses", label: "Courses" },
  { id: "contact", label: "Contact Us" },
  { id: "terms", label: "Terms and Conditions" },
];

export const reasons = [
  { icon: "foundation", text: "Lead academic subjects with solid fundamentals" },
  { icon: "live", text: "Live interactive sessions" },
  { icon: "friendly", text: "Beginner-friendly teaching" },
  { icon: "practice", text: "Hands-on practice" },
  { icon: "notes", text: "Expertly curated notes" },
  { icon: "tests", text: "Regular tests" },
];

export const courses = [
  {
    title: "English Language Proficiency Course",
    image: "/images/english.svg",
    alt: "Open book with speech bubbles",
    points: [
      "Language Fundamentals",
      "Vocabulary & Visualisation",
      "Spoken English Practice",
      "Learn at your own pace",
    ],
    oldPrice: 999,
    price: 499,
  },
  {
    title: "Math Expert Course",
    image: "/images/math.svg",
    alt: "Graph, geometry shapes and formulas",
    points: [
      "Building Logic and Reasoning",
      "Complex concepts through real-life scenarios",
      "Formula and Practice sheets",
      "Faster Calculations",
    ],
    oldPrice: 999,
    price: 499,
  },
];

export const whatsappLink = (message) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
