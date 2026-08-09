export interface HotelInfo {
  name: string;
  tagline: string;
  subTagline: string;
  welcomeHeading: string;
  welcomeText: string[];
  contact: {
    address: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
    phone: string;
    whatsapp: string;
    email: string;
    bookingUrl: string;
    mapDirectUrl: string;
    mapEmbedUrl: string;
  };
  social: {
    instagram: string;
    facebook: string;
    tripadvisor: string;
  };
  highlights: {
    title: string;
    description: string;
  }[];
}

export const hotelInfo: HotelInfo = {
  name: "Hotel Royal Ganga Palace",
  tagline: "A Royal Stay by the Sacred Ganga",
  subTagline: "Experience warmth, comfort and timeless Indian hospitality in the heart of Haridwar.",
  welcomeHeading: "Where Comfort Meets the Spirit of Haridwar",
  welcomeText: [
    "Situated in the revered holy city of Haridwar, Hotel Royal Ganga Palace offers a sanctuary of peace, elegance, and traditional Indian warmth. Designed with modern amenities while honoring timeless hospitality, our hotel provides an ideal sanctuary for pilgrims, family vacationers, and leisure travelers alike.",
    "Located within close proximity to the holy River Ganga and major city landmarks, guests enjoy intuitive service, tastefully curated rooms, and a calming atmosphere to recharge after a day of spiritual exploration.",
    "From welcoming front-desk assistance to wholesome in-house dining, every moment at Royal Ganga Palace is crafted to make your visit to Haridwar truly memorable."
  ],
  contact: {
    address: "[Hotel Address - Near Railway Station / Ganga Ghat, Haridwar]",
    city: "Haridwar",
    state: "Uttarakhand",
    country: "India",
    pincode: "249401",
    phone: "[Phone Number - +91 XXXXX XXXXX]",
    whatsapp: "[WhatsApp - +91 XXXXX XXXXX]",
    email: "[Email Address - info@hotelroyalgangapalace.com]",
    bookingUrl: "#book",
    mapDirectUrl: "https://maps.app.goo.gl/dZpgyvmfUTTewhzk8",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.0698579471286!2d78.1790026!3d29.9774223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3909470016af1515%3A0xd73dcd7359dc8b1c!2sHotel%20Royal%20Ganga%20Palace!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
  },
  social: {
    instagram: "https://instagram.com/[hotel_royal_ganga_palace]",
    facebook: "https://facebook.com/[hotelroyalgangapalace]",
    tripadvisor: "https://tripadvisor.com/[hotelroyalgangapalace]"
  },
  highlights: [
    {
      title: "Prime Holy City Location",
      description: "Convenient access to sacred Ganga ghats, Har Ki Pauri, and city transportation hubs."
    },
    {
      title: "Royal Indian Hospitality",
      description: "Attentive, personalized care ensuring a comfortable stay for families and pilgrims."
    },
    {
      title: "Thoughtful Modern Comforts",
      description: "Elegantly appointed rooms with air-conditioning, high-speed Wi-Fi, and plush bedding."
    },
    {
      title: "Wholesome In-House Dining",
      description: "Freshly prepared vegetarian meals made with authentic Indian flavors."
    }
  ]
};
