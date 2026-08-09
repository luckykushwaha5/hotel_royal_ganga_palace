export interface GalleryItem {
  id: string;
  title: string;
  category: "all" | "hotel" | "rooms" | "dining" | "haridwar" | "experiences";
  image: string;
  caption: string;
}

export const galleryCategories = [
  { id: "all", label: "All Showcase" },
  { id: "hotel", label: "Hotel & Lobby" },
  { id: "rooms", label: "Rooms & Suites" },
  { id: "dining", label: "Dining" },
  { id: "haridwar", label: "Haridwar Spirits" },
  { id: "experiences", label: "Experiences" },
];

export const galleryData: GalleryItem[] = [
  {
    id: "g1",
    title: "Sacred Evening Ganga Aarti",
    category: "haridwar",
    image: "https://images.unsplash.com/photo-1609946782912-6738b556b627?auto=format&fit=crop&w=1200&q=85",
    caption: "The divine illumination of oil lamps during evening prayers at Har Ki Pauri."
  },
  {
    id: "g2",
    title: "Royal Ganga Suite Interior",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85",
    caption: "Plush royal decor and ambient warm light inside our flagship suite."
  },
  {
    id: "g3",
    title: "Elegant Hotel Reception & Lounge",
    category: "hotel",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
    caption: "Our welcoming grand foyer where traditional hospitality greets every traveler."
  },
  {
    id: "g4",
    title: "Wholesome Pure Vegetarian Spread",
    category: "dining",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=85",
    caption: "Freshly crafted traditional Indian vegetarian delicacies served daily."
  },
  {
    id: "g5",
    title: "Holy Ganga Waters & Ghats",
    category: "haridwar",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85",
    caption: "The pristine flow of the sacred River Ganga along the ancient stone steps."
  },
  {
    id: "g6",
    title: "Premium Room Night Ambience",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
    caption: "Thoughtfully lit premium rooms ensuring restful sanctuary for guests."
  },
  {
    id: "g7",
    title: "Warm Family Dining Hall",
    category: "dining",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    caption: "Spacious seating ideal for family gatherings and peaceful meals."
  },
  {
    id: "g8",
    title: "Morning Temple Darshan Excursion",
    category: "experiences",
    image: "https://images.unsplash.com/photo-1626014903708-69022634351a?auto=format&fit=crop&w=1200&q=85",
    caption: "Convenient travel assistance for temple visits across Haridwar."
  },
  {
    id: "g9",
    title: "Deluxe Bedroom Setup",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85",
    caption: "Clean lines, crisp linens, and serene color tones in our Deluxe Room."
  }
];
