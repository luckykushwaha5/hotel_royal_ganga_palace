export interface Room {
  id: string;
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  priceNote: string;
  image: string;
  gallery: string[];
  capacity: string;
  bedType: string;
  size: string;
  view: string;
  features: string[];
  amenities: string[];
}

export const roomsData: Room[] = [
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    category: "Standard Luxury",
    tagline: "Serene comfort with modern elegance",
    shortDescription: "A thoughtfully designed room featuring plush bedding, air conditioning, and peaceful decor for rest after city exploration.",
    fullDescription: "Our Deluxe Room is engineered for ultimate relaxation, offering a refined blend of traditional hospitality aesthetics and essential modern comforts. Perfect for solo travelers or couples visiting Haridwar, this room includes premium linens, a work desk, high-speed Wi-Fi, and a spa-inspired private bathroom.",
    priceNote: "[Inquire for Seasonal Rates]",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85"
    ],
    capacity: "2 Adults + 1 Child",
    bedType: "Queen Size Bed",
    size: "260 sq. ft.",
    view: "City & Courtyard View",
    features: ["Air Conditioned", "High-speed Wi-Fi", "LED TV with Satellite Channels", "24/7 Room Service"],
    amenities: [
      "Plush Queen Bed",
      "Complimentary Wi-Fi",
      "Air Conditioning & Heating",
      "Flat Screen Smart TV",
      "Tea/Coffee Maker",
      "Attached Private Bathroom",
      "Hot & Cold Water 24/7",
      "Daily Housekeeping"
    ]
  },
  {
    id: "premium-room",
    name: "Premium Room",
    category: "Enhanced Comfort",
    tagline: "Spacious elegance with upgraded amenities",
    shortDescription: "Offers extra space, sophisticated furnishings, warm ambient lighting, and enhanced comfort for a truly relaxing stay.",
    fullDescription: "Step into our Premium Room, where extra legroom meets quiet luxury. Adorned with warm wooden accents, soft textiles, and gold-hued fixtures, this room provides an elevated retreat. Equipped with a cozy sitting area, large windows, and premium bath essentials, it's ideal for guests desiring enhanced comfort.",
    priceNote: "[Inquire for Seasonal Rates]",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85"
    ],
    capacity: "2 Adults + 1 Child",
    bedType: "King Size Bed",
    size: "340 sq. ft.",
    view: "City Skyline & Partial Hills View",
    features: ["King Bed", "Seating Lounge Area", "Mini Refreshment Bar", "Spacious Work Desk"],
    amenities: [
      "Luxury King Bed",
      "Complimentary High-speed Wi-Fi",
      "Individual Climate Control",
      "50-inch Smart LED TV",
      "In-room Safe",
      "Mini Refreshment Fridge",
      "Premium Toiletries Kit",
      "Comfortable Armchair Seating",
      "Electric Kettle with Gourmet Tea/Coffee"
    ]
  },
  {
    id: "family-room",
    name: "Family Suite Room",
    category: "Family & Group",
    tagline: "Expansive layout for families traveling together",
    shortDescription: "Specifically crafted for families and small groups, featuring dual bedding configurations and ample living space.",
    fullDescription: "Our Family Suite Room provides seamless togetherness without compromising on privacy or space. Featuring two comfortable beds, an expanded lounge layout, and luggage storage space, it ensures every family member feels at home during their spiritual journey to Haridwar.",
    priceNote: "[Inquire for Seasonal Rates]",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=85"
    ],
    capacity: "4 Adults + 2 Children",
    bedType: "2 Double Beds / King + Twin",
    size: "450 sq. ft.",
    view: "City & Courtyard View",
    features: ["Multiple Beds", "Spacious Family Lounge", "Dual Wardrobes", "Family Dining Seating"],
    amenities: [
      "Dual Double / King Beds",
      "High-speed Wi-Fi Access",
      "Split Air Conditioning",
      "Large Flat-screen TV",
      "Generous Storage Wardrobes",
      "Coffee & Tea Station",
      "24-Hour Hot Water Supply",
      "Dedicated Family Concierge Support"
    ]
  },
  {
    id: "royal-ganga-suite",
    name: "Royal Ganga Suite",
    category: "Signature Luxury",
    tagline: "The pinnacle of royal grandeur and serene luxury",
    shortDescription: "Our finest accommodation featuring a master bedroom, private living room, royal decor, and panoramic views.",
    fullDescription: "Embodying the majesty of traditional royal hospitality, the Royal Ganga Suite is our premier signature haven. Guests are treated to an opulent separate living area, high ceilings, custom carved furniture, luxury bath amenities, and warm ambient lighting. Perfect for VIP travelers and those seeking an extraordinary stay in Haridwar.",
    priceNote: "[Inquire for Seasonal Rates]",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85"
    ],
    capacity: "2 - 3 Adults",
    bedType: "Super King Royal Bed",
    size: "580 sq. ft.",
    view: "Panoramic Haridwar Landscape View",
    features: ["Separate Living Parlor", "Private Balcony", "VIP Welcome Amenities", "Dedicated Butler Service"],
    amenities: [
      "Super King Royal Bed",
      "Private Parlor Living Lounge",
      "Premium Marble Bathroom with Bathtub",
      "55-inch Ultra HD Smart TV",
      "Nespresso & Tea Station",
      "Complimentary Fruit Basket & Welcome Drink",
      "High-speed Wi-Fi",
      "Priority Table Reservations"
    ]
  }
];
