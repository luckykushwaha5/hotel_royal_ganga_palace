export interface Amenity {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag: string;
}

export const amenitiesData: Amenity[] = [
  {
    id: "comfortable-rooms",
    title: "Comfortable Rooms",
    description: "Plush bedding, climate control, and tranquil ambiance designed for restful sleep after spiritual tours.",
    iconName: "Bed",
    tag: "Essential"
  },
  {
    id: "wifi",
    title: "Complimentary Wi-Fi",
    description: "Seamless high-speed internet connectivity across all rooms and public spaces for work or family updates.",
    iconName: "Wifi",
    tag: "Connectivity"
  },
  {
    id: "front-desk",
    title: "24/7 Front Desk",
    description: "Round-the-clock reception to assist with check-ins, local inquiries, and guest support.",
    iconName: "Clock",
    tag: "Service"
  },
  {
    id: "dining",
    title: "In-House Pure Veg Dining",
    description: "Wholesome, freshly cooked vegetarian Indian cuisine served in a warm family dining setting.",
    iconName: "Utensils",
    tag: "Culinary"
  },
  {
    id: "parking",
    title: "Secure Parking",
    description: "Dedicated parking space for cars and buses traveling to Haridwar.",
    iconName: "Car",
    tag: "Convenience"
  },
  {
    id: "room-service",
    title: "Room Service",
    description: "In-room dining and refreshment service delivered straight to your door with a smile.",
    iconName: "ConciergeBell",
    tag: "Hospitality"
  },
  {
    id: "family-friendly",
    title: "Family Friendly",
    description: "Spacious suite options and warm hospitality tailored specifically for multi-generational families.",
    iconName: "Users",
    tag: "Comfort"
  },
  {
    id: "travel-assistance",
    title: "Travel & Temple Assistance",
    description: "Help with cab bookings, local sightseeing guides, and information on Ganga Aarti timings.",
    iconName: "Compass",
    tag: "Guidance"
  },
  {
    id: "laundry",
    title: "Laundry Service",
    description: "Same-day laundry and pressing service to keep your attire fresh throughout your trip.",
    iconName: "Shirt",
    tag: "Care"
  }
];
