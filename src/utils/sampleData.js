export const sampleData = {
  userName: "Rahul",
  tripTitle: "Singapore Itinerary",
  duration: "4 Days 3 Nights",

  overview: {
    "Departure From": "Mumbai",
    Departure: "21/10/2025",
    Arrival: "01/11/2025",
    Destination: "Singapore",
    Travellers: "4",
  },

  days: [
    {
      title: "Arrival & City Exploration",
      date: "27 Nov 2025",
      place: "Singapore",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800", // Singapore city
      morning: "Arrive at Changi Airport\nHotel check-in and relax",
      afternoon: "Explore Gardens by the Bay\nLunch at local restaurant",
      evening: "Marina Bay Sands SkyPark visit\nDinner at Clarke Quay",
      description: "Arrival in Singapore & City Exploration",
    },
    {
      title: "Sentosa Island Adventure",
      date: "28 Nov 2025",
      place: "Sentosa Island",
      image:
        "https://images.unsplash.com/photo-1526481280690-8cde5fb6c7a5?w=800",
      morning: "Transfer to Sentosa\nVisit SEA Aquarium",
      afternoon: "Cable car ride\nAdventure Cove Waterpark",
      evening: "Wings of Time Show\nReturn to hotel",
      description: "Sentosa Island visit and water activities",
    },
    {
      title: "Universal Studios & Shopping",
      date: "29 Nov 2025",
      place: "Singapore",
      image: "https://images.unsplash.com/photo-1549887534-3db1bd59dcca?w=800",
      morning: "Full-day Universal Studios experience",
      afternoon: "Lunch at Mel’s Drive-In\nRides and shows",
      evening: "Shopping at Orchard Road",
      description: "Universal Studios and leisure shopping",
    },
    {
      title: "Departure Day",
      date: "30 Nov 2025",
      place: "Singapore",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
      morning: "Breakfast at hotel",
      afternoon: "Free time / last-minute shopping",
      evening: "Transfer to Changi Airport for departure",
      description: "Goodbye Singapore",
    },
  ],

  flights: [
    {
      date: "Thu 21 Oct 2025",
      name: "Air India",
      code: "AI-123",
      from: "Mumbai (BOM)",
      to: "Singapore (SIN)",
    },
    {
      date: "Sun 01 Nov 2025",
      name: "Air India",
      code: "AI-124",
      from: "Singapore (SIN)",
      to: "Mumbai (BOM)",
    },
  ],

  hotels: [
    {
      city: "Singapore",
      checkin: "21/10/2025",
      checkout: "24/10/2025",
      nights: "3",
      name: "Super Townhouse Oak Vashi Formerly Blue Diamond",
    },
  ],

  payments: [
    { amount: "₹50,000", status: "Paid" },
    { amount: "₹75,000", status: "Pending" },
    { amount: "₹1,20,000", status: "Upcoming" },
  ],

  visa: {
    type: "Tourist Visa",
    validity: "30 Days",
    processingDate: "10/10/2025",
  },
};
