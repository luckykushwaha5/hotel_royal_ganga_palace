export interface Attraction {
  id: string;
  name: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  highlights: string[];
}

export const attractionsData: Attraction[] = [
  {
    id: "har-ki-pauri",
    name: "Har Ki Pauri & Sacred Ghats",
    category: "Spiritual Center",
    shortDesc: "The legendary holy bathing ghat on the banks of River Ganga where millions gather for divine blessings.",
    fullDesc: "Har Ki Pauri is the spiritual heart of Haridwar. Built by King Vikramaditya in memory of his brother, it is believed that Lord Vishnu visited this spot during the Vedic era. Witnessing the sacred waters and morning dip is an unforgettable spiritual experience.",
    image: "https://images.unsplash.com/photo-1609946782912-6738b556b627?auto=format&fit=crop&w=1200&q=85",
    highlights: ["Sacred Holy Dip", "Charan Paduka Shrine", "Ancient River Stone Ghats"]
  },
  {
    id: "ganga-aarti",
    name: "Grand Ganga Aarti Experience",
    category: "Sacred Ritual",
    shortDesc: "A mesmerizing ritual of floating diyas, chanting, and brass lamps glowing against the night river.",
    fullDesc: "Every evening at dusk, priests perform the grand Ganga Aarti at Har Ki Pauri. The rhythmic chanting of Vedic hymns, ringing of temple bells, and thousands of glowing oil lamps set afloat create an otherworldly atmosphere of devotion.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85",
    highlights: ["Evening Prayer Rituals", "Golden Brass Oil Lamps", "Chanting & Bell Symphony"]
  },
  {
    id: "mansa-devi",
    name: "Mansa Devi Temple & Ropeway",
    category: "Hillside Shrine",
    shortDesc: "Situated atop Bilwa Parvat, dedicated to Goddess Mansa Devi who fulfills the desires of devotees.",
    fullDesc: "Perched high on the Bilwa Parvat, Mansa Devi Temple offers panoramic views of Haridwar city and the serpentine Ganga below. Accessible via scenic cable car (Udankhatola) or trekking paths.",
    image: "https://images.unsplash.com/photo-1626014903708-69022634351a?auto=format&fit=crop&w=1200&q=85",
    highlights: ["Scenic Cable Car Ride", "Panoramic City Views", "Sacred Wish-Fulfilling Tree"]
  },
  {
    id: "chandi-devi",
    name: "Chandi Devi Temple",
    category: "Siddhapeeth Shrine",
    shortDesc: "Located on Neel Parvat, an ancient holy temple established by Adi Shankaracharya in the 8th century.",
    fullDesc: "One of the three holy Siddhapeeths in Haridwar, Chandi Devi Temple rests peacefully on the opposite bank of the Ganga atop Neel Parvat. It attracts pilgrims seeking blessings and spiritual tranquility.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    highlights: ["Ancient Siddhapeeth", "Neel Parvat Ropeway", "Serene Forested Surroundings"]
  }
];
