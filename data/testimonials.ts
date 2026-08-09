export interface Testimonial {
  id: string;
  guestName: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  roomType: string;
  tag: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "t1",
    guestName: "[Guest Reviewer - Rajesh Sharma & Family]",
    city: "New Delhi",
    rating: 5,
    date: "Recent Guest",
    comment: "Our family stay at Royal Ganga Palace was memorable. The rooms were spotless, the staff was extremely courteous, and the proximity to the Ganga ghats made our morning pilgrimage effortless.",
    roomType: "Family Suite Room",
    tag: "Family Pilgrimage Stay"
  },
  {
    id: "t2",
    guestName: "[Guest Reviewer - Sunita & Alok Verma]",
    city: "Lucknow",
    rating: 5,
    date: "Recent Guest",
    comment: "We loved the calm ambiance after returning from the crowded Ganga Aarti. The in-house vegetarian food felt like home-cooked meals, and the warm hospitality truly stood out.",
    roomType: "Premium Room",
    tag: "Couple Vacation"
  },
  {
    id: "t3",
    guestName: "[Guest Reviewer - Dr. K. N. Iyer]",
    city: "Bengaluru",
    rating: 5,
    date: "Recent Guest",
    comment: "Excellent service and comfortable rooms. The hotel desk helped organize our local temple transport smoothly. Highly recommended for anyone visiting Haridwar for darshan.",
    roomType: "Royal Ganga Suite",
    tag: "Spiritual Retreat"
  },
  {
    id: "t4",
    guestName: "[Guest Reviewer - Meenakshi & Group]",
    city: "Chandigarh",
    rating: 5,
    date: "Recent Guest",
    comment: "Great location, peaceful environment, and very cooperative staff. The room amenities and 24/7 hot water supply made our stay thoroughly relaxed.",
    roomType: "Deluxe Room",
    tag: "Group Pilgrimage"
  }
];
