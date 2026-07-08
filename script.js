// --- Mock Hotel Database ---
const HOTELS_DATA = [
  {
    id: 1,
    name: "The Grand Regency Resort",
    location: "Dubai",
    stars: 5,
    rating: 4.9,
    price: 350,
    image: "../assets/images/hotels/hotel_deluxe.png",
    availableRooms: 12,
    distance: "1.2 km",
    freeCancellation: true,
    breakfastIncluded: true,
    description: "Experience world-class luxury at the heart of Dubai. The Grand Regency offers panoramic views of the Arabian Gulf, private beach access, and signature dining from Michelin-starred chefs.",
    address: "Sheikh Zayed Rd, Dubai Marina, Dubai, UAE",
    phone: "+971 4 123 4567",
    checkIn: "14:00",
    checkOut: "12:00",
    policies: [
      "Cancellation policy: Free cancellation up to 24 hours prior to arrival.",
      "Check-in requirements: Government ID and credit card required for incidental charges.",
      "Pet policy: Pets allowed on request (charges may apply)."
    ],
    attractions: [
      "Burj Khalifa - 10 mins drive",
      "Dubai Marina Beach - 2 mins walk",
      "Mall of the Emirates - 15 mins drive"
    ],
    amenities: ["Free Wi-Fi", "Swimming Pool", "Spa & Wellness", "Fitness Center", "Restaurant", "Bar", "Parking", "Airport Shuttle", "Room Service", "Air Conditioning"],
    rooms: [
      {
        type: "Deluxe Room",
        bed: "1 King Bed",
        maxGuests: 2,
        size: 45,
        price: 350,
        available: 5,
        features: ["Ocean View", "Private Balcony", "Smart TV", "Mini Bar"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Executive Room",
        bed: "1 King Bed",
        maxGuests: 3,
        size: 55,
        price: 480,
        available: 4,
        features: ["City View", "Club Lounge Access", "High Speed Wi-Fi", "Work Desk"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Presidential Suite",
        bed: "2 King Beds",
        maxGuests: 5,
        size: 150,
        price: 1200,
        available: 3,
        features: ["Panoramic Skyline View", "Private Jacuzzi", "Dedicated Butler", "Kitchenette"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      }
    ],
    reviews: [
      { name: "John Doe", rating: 5, comment: "Absolutely incredible stay! The service was immaculate and the views were out of this world.", date: "2026-06-15" },
      { name: "Sarah Connor", rating: 4.8, comment: "Stunning property. The spa was very relaxing. Highly recommend the breakfast buffet.", date: "2026-06-28" }
    ]
  },
  {
    id: 2,
    name: "Marina Bay Suites",
    location: "Singapore",
    stars: 5,
    rating: 4.8,
    price: 290,
    image: "../assets/images/hotels/hotel_deluxe.png",
    availableRooms: 8,
    distance: "0.5 km",
    freeCancellation: true,
    breakfastIncluded: false,
    description: "Overlooking the vibrant Marina Bay, this hotel offers a seamless blend of business and leisure. Home to the world's largest infinity pool.",
    address: "10 Bayfront Ave, Singapore 018956",
    phone: "+65 6688 8888",
    checkIn: "15:00",
    checkOut: "11:00",
    policies: [
      "Cancellation policy: Free cancellation up to 48 hours prior to arrival.",
      "Smoking policy: 100% non-smoking hotel."
    ],
    attractions: [
      "Gardens by the Bay - 5 mins walk",
      "Singapore Flyer - 12 mins walk",
      "Chinatown Heritage Centre - 10 mins drive"
    ],
    amenities: ["Free Wi-Fi", "Swimming Pool", "Fitness Center", "Restaurant", "Bar", "Parking", "Airport Shuttle", "Air Conditioning", "Business Center", "Conference Hall"],
    rooms: [
      {
        type: "Standard Room",
        bed: "1 Queen Bed",
        maxGuests: 2,
        size: 32,
        price: 290,
        available: 4,
        features: ["Garden View", "Bathtub", "Nespresso Machine"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Luxury Suite",
        bed: "1 King Bed",
        maxGuests: 3,
        size: 80,
        price: 550,
        available: 4,
        features: ["Bay View", "Free Access to Infinity Pool", "Separate Living Area"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      }
    ],
    reviews: [
      { name: "Alice Green", rating: 4.5, comment: "The infinity pool is iconic, but it does get busy. Excellent location and room comfort.", date: "2026-05-12" }
    ]
  },
  {
    id: 3,
    name: "L'Opera Boutique Hotel",
    location: "Paris",
    stars: 4,
    rating: 4.7,
    price: 210,
    image: "../assets/images/hotels/hotel_deluxe.png",
    availableRooms: 6,
    distance: "1.8 km",
    freeCancellation: false,
    breakfastIncluded: true,
    description: "A charming boutique hotel located in the historic Opera district of Paris. Styled with classical French decor and modern luxury amenities.",
    address: "12 Boulevard des Capucines, 75009 Paris, France",
    phone: "+33 1 40 06 12 12",
    checkIn: "14:00",
    checkOut: "12:00",
    policies: [
      "Cancellation policy: Non-refundable rate.",
      "Pet policy: Small dogs allowed on request."
    ],
    attractions: [
      "Palais Garnier Opera - 2 mins walk",
      "Louvre Museum - 15 mins walk",
      "Galeries Lafayette - 5 mins walk"
    ],
    amenities: ["Free Wi-Fi", "Spa & Wellness", "Restaurant", "Bar", "Room Service", "Air Conditioning", "Laundry Service"],
    rooms: [
      {
        type: "Standard Room",
        bed: "1 Double Bed",
        maxGuests: 2,
        size: 24,
        price: 210,
        available: 3,
        features: ["Courtyard View", "Vintage Decor", "Rain Shower"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Deluxe Room",
        bed: "1 King Bed",
        maxGuests: 2,
        size: 35,
        price: 320,
        available: 3,
        features: ["Street View", "Balcony", "Espresso Maker"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      }
    ],
    reviews: [
      { name: "Emily Watson", rating: 4.8, comment: "Cozy rooms, fantastic French breakfast, and a very central location to catch the metro.", date: "2026-07-02" }
    ]
  },
  {
    id: 4,
    name: "The Chelsea Hotel & Spa",
    location: "London",
    stars: 4,
    rating: 4.6,
    price: 195,
    image: "../assets/images/hotels/hotel_deluxe.png",
    availableRooms: 10,
    distance: "2.5 km",
    freeCancellation: true,
    breakfastIncluded: true,
    description: "Set in London's fashionable Chelsea neighborhood, this boutique property features an award-winning organic spa and a relaxed conservatory restaurant.",
    address: "17 Sloane St, Chelsea, London SW1X 9NU, UK",
    phone: "+44 20 7235 1234",
    checkIn: "15:00",
    checkOut: "11:00",
    policies: [
      "Cancellation policy: Free cancellation up to 24 hours prior to arrival.",
      "Check-out: Express check-out available."
    ],
    attractions: [
      "Harrods - 10 mins walk",
      "Natural History Museum - 15 mins walk",
      "Hyde Park - 12 mins walk"
    ],
    amenities: ["Free Wi-Fi", "Spa & Wellness", "Fitness Center", "Restaurant", "Bar", "Parking", "Room Service", "Air Conditioning", "Laundry Service"],
    rooms: [
      {
        type: "Standard Room",
        bed: "1 Double Bed",
        maxGuests: 2,
        size: 22,
        price: 195,
        available: 6,
        features: ["Garden View", "Flat Screen TV", "Complimentary Tea"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Family Suite",
        bed: "1 King Bed & 1 Sofa Bed",
        maxGuests: 4,
        size: 48,
        price: 360,
        available: 4,
        features: ["Separated Bedrooms", "Bathtub", "Mini Fridge"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      }
    ],
    reviews: [
      { name: "Robert Downey", rating: 4.2, comment: "Pleasant stay. Staff was helpful, and the spa session was fantastic. Room was a bit compact.", date: "2026-06-30" }
    ]
  },
  {
    id: 5,
    name: "Paradise Island Lagoon Resort",
    location: "Maldives",
    stars: 5,
    rating: 4.95,
    price: 680,
    image: "../assets/images/hotels/hotel_deluxe.png",
    availableRooms: 5,
    distance: "45.0 km",
    freeCancellation: true,
    breakfastIncluded: true,
    description: "Pure tropical bliss awaits. Stay in luxury overwater villas with glass floor panels, direct ocean access, and world-class scuba diving spots right off your deck.",
    address: "North Male Atoll, Maldives",
    phone: "+960 664 0011",
    checkIn: "14:00",
    checkOut: "12:00",
    policies: [
      "Cancellation policy: Free cancellation 7 days before arrival.",
      "Transfer notice: Mandatory speedboat/seaplane transfers from Velana airport (fees apply)."
    ],
    attractions: [
      "Banana Reef Snorkeling Spot - 10 mins boat ride",
      "Male City Sightseeing - 40 mins speedboat ride"
    ],
    amenities: ["Free Wi-Fi", "Swimming Pool", "Spa & Wellness", "Fitness Center", "Restaurant", "Bar", "Airport Shuttle", "Room Service", "Air Conditioning", "Laundry Service", "Pet Friendly"],
    rooms: [
      {
        type: "Luxury Suite",
        bed: "1 King Bed",
        maxGuests: 2,
        size: 95,
        price: 680,
        available: 3,
        features: ["Overwater Villa", "Glass Floor Panel", "Plunge Pool", "Direct Lagoon Access"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Presidential Suite",
        bed: "2 King Beds",
        maxGuests: 6,
        size: 260,
        price: 1800,
        available: 2,
        features: ["Two Bedrooms", "Private Infinity Pool", "Cinema Room", "Private Yacht Dock"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      }
    ],
    reviews: [
      { name: "Liam Neeson", rating: 5, comment: "The ultimate paradise. Snorkeling with baby sharks right from our villa deck was memorable.", date: "2026-06-20" }
    ]
  },
  {
    id: 6,
    name: "Ubud Sanctuary Villas",
    location: "Bali",
    stars: 5,
    rating: 4.85,
    price: 240,
    image: "../assets/images/hotels/hotel_deluxe.png",
    availableRooms: 7,
    distance: "3.0 km",
    freeCancellation: true,
    breakfastIncluded: true,
    description: "Nestled in the lush hills of Ubud, this resort features eco-luxury villas with private infinity pools overlooking jungle ravines and rice paddies.",
    address: "Jl. Raya Sanggingan, Ubud, Bali, Indonesia",
    phone: "+62 361 975 685",
    checkIn: "14:00",
    checkOut: "12:00",
    policies: [
      "Cancellation policy: Free cancellation 48 hours before arrival.",
      "Environment policy: Eco-friendly resort, minimal plastic use."
    ],
    attractions: [
      "Sacred Monkey Forest Sanctuary - 10 mins drive",
      "Tegallalang Rice Terraces - 15 mins drive",
      "Ubud Palace - 5 mins drive"
    ],
    amenities: ["Free Wi-Fi", "Swimming Pool", "Spa & Wellness", "Restaurant", "Bar", "Parking", "Airport Shuttle", "Room Service", "Air Conditioning", "Laundry Service"],
    rooms: [
      {
        type: "Deluxe Room",
        bed: "1 King Bed",
        maxGuests: 2,
        size: 60,
        price: 240,
        available: 4,
        features: ["Jungle View", "Private Balcony", "Semi-outdoor Bathroom"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Luxury Suite",
        bed: "1 King Bed",
        maxGuests: 3,
        size: 110,
        price: 420,
        available: 3,
        features: ["Private Infinity Pool", "Espresso Station", "Sun Deck"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      }
    ],
    reviews: [
      { name: "Chloe Bennett", rating: 4.9, comment: "Incredible staff, delicious organic food, and total serenity. I will definitely return.", date: "2026-05-18" }
    ]
  },
  {
    id: 7,
    name: "The Royal Palms Beach Hotel",
    location: "Goa",
    stars: 4,
    rating: 4.5,
    price: 130,
    image: "../assets/images/hotels/hotel_deluxe.png",
    availableRooms: 15,
    distance: "0.2 km",
    freeCancellation: true,
    breakfastIncluded: true,
    description: "Located steps from Benaulim Beach in South Goa, this sprawling colonial-style resort is perfect for families and beach lovers.",
    address: "Benaulim Beach Road, Salcete, Goa 403716, India",
    phone: "+91 832 669 5000",
    checkIn: "14:00",
    checkOut: "11:00",
    policies: [
      "Cancellation policy: Free cancellation 24 hours before arrival.",
      "Check-in: Photo ID required."
    ],
    attractions: [
      "Benaulim Beach - 1 min walk",
      "Colva Beach - 5 mins drive",
      "Margao City - 15 mins drive"
    ],
    amenities: ["Free Wi-Fi", "Swimming Pool", "Spa & Wellness", "Fitness Center", "Restaurant", "Bar", "Parking", "Room Service", "Air Conditioning", "Laundry Service"],
    rooms: [
      {
        type: "Standard Room",
        bed: "1 Double Bed",
        maxGuests: 2,
        size: 30,
        price: 130,
        available: 8,
        features: ["Pool View", "Mini Fridge", "Hairdryer"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Deluxe Room",
        bed: "1 King Bed",
        maxGuests: 3,
        size: 42,
        price: 180,
        available: 7,
        features: ["Sea Breeze Balcony", "Tea/Coffee Maker", "Safe"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      }
    ],
    reviews: [
      { name: "Rahul Sharma", rating: 4.6, comment: "Very close to the beach. Great pool area, clean rooms, and child-friendly features.", date: "2026-06-11" }
    ]
  },
  {
    id: 8,
    name: "The Manhattan Premium Suites",
    location: "New York",
    stars: 5,
    rating: 4.75,
    price: 380,
    image: "../assets/images/hotels/hotel_deluxe.png",
    availableRooms: 9,
    distance: "0.1 km",
    freeCancellation: false,
    breakfastIncluded: false,
    description: "Live the Manhattan lifestyle. This luxury skyscraper hotel features premium modern suites, state-of-the-art tech, and a rooftop bar overlooking Times Square.",
    address: "1540 Broadway, New York, NY 10036, USA",
    phone: "+1 212 555 1200",
    checkIn: "16:00",
    checkOut: "11:00",
    policies: [
      "Cancellation policy: Non-refundable rate.",
      "Luggage storage: Complimentary luggage storage available on arrival/departure."
    ],
    attractions: [
      "Times Square - 1 min walk",
      "Broadway Theatre District - 2 mins walk",
      "Central Park - 15 mins walk"
    ],
    amenities: ["Free Wi-Fi", "Fitness Center", "Restaurant", "Bar", "Parking", "Room Service", "Air Conditioning", "Laundry Service", "Business Center", "Conference Hall"],
    rooms: [
      {
        type: "Deluxe Room",
        bed: "1 King Bed",
        maxGuests: 2,
        size: 38,
        price: 380,
        available: 5,
        features: ["City Skyline View", "iPad Room Controller", "Keurig Brewer"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      },
      {
        type: "Executive Room",
        bed: "1 King Bed",
        maxGuests: 3,
        size: 48,
        price: 520,
        available: 4,
        features: ["Times Square View", "Workstation", "Luxury Bathrobes"],
        image: "../assets/images/hotels/hotel_deluxe.png"
      }
    ],
    reviews: [
      { name: "Marcus Aurelius", rating: 4.8, comment: "Spectacular view of Times Square from the top floor. Very modern and tidy. Highly recommend.", date: "2026-06-25" }
    ]
  }
];

// --- Local Storage Management ---
const Storage = {
  get(key, defaultValue) {
    const val = localStorage.getItem(key);
    if (!val) return defaultValue;
    try {
      return JSON.parse(val);
    } catch (e) {
      return val;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// --- Toast System ---
const Toast = {
  containerId: "toast-container",
  
  init() {
    let container = document.getElementById(this.containerId);
    if (!container) {
      container = document.createElement("div");
      container.id = this.containerId;
      container.className = "toast-container";
      document.body.appendChild(container);
    }
  },
  
  show(message, type = "success") {
    this.init();
    const container = document.getElementById(this.containerId);
    
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let icon = `
      <svg fill="currentColor" viewBox="0 0 20 20" width="20" height="20">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
      </svg>`;
    
    if (type === "warning") {
      icon = `
        <svg fill="currentColor" viewBox="0 0 20 20" width="20" height="20">
          <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>`;
    } else if (type === "info") {
      icon = `
        <svg fill="currentColor" viewBox="0 0 20 20" width="20" height="20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
        </svg>`;
    }
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);
    
    // Trigger transition
    setTimeout(() => toast.classList.add("show"), 50);
    
    // Auto-remove toast
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }
};

// --- Page & Application Lifecycle ---
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});

const App = {
  theme: 'light',
  favorites: [],
  recentSearches: [],
  bookings: [],

  init() {
    this.loadState();
    this.setupTheme();
    this.setupGlobalUI();
    this.setupScrollAnimations();
    this.hideLoader();
    this.routePage();
  },

  loadState() {
    this.theme = Storage.get("theme", "light");
    this.favorites = Storage.get("favorites", []);
    this.recentSearches = Storage.get("recentSearches", []);
    this.bookings = Storage.get("bookings", []);
  },

  setupTheme() {
    const htmlEl = document.documentElement;
    htmlEl.setAttribute("data-theme", this.theme);
    
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        this.theme = this.theme === "light" ? "dark" : "light";
        htmlEl.setAttribute("data-theme", this.theme);
        Storage.set("theme", this.theme);
        Toast.show(`Switched to ${this.theme} theme`, "info");
      });
    }
  },

  setupGlobalUI() {
    // Sticky Header
    const header = document.querySelector(".header-nav");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    // Mobile Hamburger
    const hamburger = document.getElementById("hamburger-btn");
    const mobileNav = document.getElementById("mobile-nav-drawer");
    if (hamburger && mobileNav) {
      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("open");
        mobileNav.classList.toggle("open");
      });
    }

    // Back to Top Button
    const bttBtn = document.getElementById("back-to-top-btn");
    if (bttBtn) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
          bttBtn.classList.add("show");
        } else {
          bttBtn.classList.remove("show");
        }
      });
      bttBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Header active states
    const path = window.location.pathname;
    const links = document.querySelectorAll(".nav-links a, .mobile-nav-links a");
    links.forEach(link => {
      const linkPath = link.getAttribute("href");
      if (path.endsWith(linkPath) || (path.endsWith("/") && linkPath.includes("index.html"))) {
        link.classList.add("active");
      }
    });
  },

  setupScrollAnimations() {
    const animElements = document.querySelectorAll("[data-animate]");
    if (animElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    animElements.forEach(el => observer.observe(el));
  },

  hideLoader() {
    const loader = document.getElementById("page-loader");
    if (loader) {
      setTimeout(() => {
        loader.classList.add("hidden");
      }, 500);
    }
  },

  showLoader(callback) {
    const loader = document.getElementById("page-loader");
    if (loader) {
      loader.classList.remove("hidden");
      setTimeout(() => {
        loader.classList.add("hidden");
        if (callback) callback();
      }, 600);
    }
  },

  // Toggle Favorite
  toggleFavorite(hotelId) {
    const idx = this.favorites.indexOf(hotelId);
    if (idx > -1) {
      this.favorites.splice(idx, 1);
      Toast.show("Hotel removed from favorites", "info");
    } else {
      this.favorites.push(hotelId);
      Toast.show("Hotel added to favorites", "success");
    }
    Storage.set("favorites", this.favorites);
    
    // Trigger updates on listings or elements if on page
    const btn = document.querySelector(`.btn-fav[data-id="${hotelId}"]`);
    if (btn) {
      btn.classList.toggle("active");
    }
  },

  isFavorite(hotelId) {
    return this.favorites.includes(hotelId);
  },

  // Route to sub-pages script runners
  routePage() {
    const path = window.location.pathname;
    if (path.endsWith("index.html") || path.endsWith("/")) {
      HomeHandler.init();
    } else if (path.endsWith("hotels.html")) {
      HotelsListHandler.init();
    } else if (path.endsWith("hotel-details.html")) {
      HotelDetailsHandler.init();
    } else if (path.endsWith("booking.html")) {
      BookingHandler.init();
    } else if (path.endsWith("my-bookings.html")) {
      MyBookingsHandler.init();
    } else if (path.endsWith("deals.html")) {
      DealsHandler.init();
    } else if (path.endsWith("contact.html")) {
      ContactHandler.init();
    }
  }
};

// --- Home Page JavaScript Controller ---
const HomeHandler = {
  init() {
    this.setupSearchForm();
    this.renderFeaturedHotels();
    this.renderPopularDestinations();
  },

  setupSearchForm() {
    const searchForm = document.getElementById("home-search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Grab inputs
        const dest = document.getElementById("search-dest").value;
        const checkin = document.getElementById("search-checkin").value;
        const checkout = document.getElementById("search-checkout").value;
        const guests = document.getElementById("search-guests").value;
        const rooms = document.getElementById("search-rooms").value;

        // Date Validation
        const checkinDate = new Date(checkin);
        const checkoutDate = new Date(checkout);
        const today = new Date();
        today.setHours(0,0,0,0);

        if (checkinDate < today) {
          Toast.show("Check-in date cannot be in the past!", "warning");
          return;
        }
        if (checkoutDate <= checkinDate) {
          Toast.show("Check-out date must be after check-in!", "warning");
          return;
        }

        // Store recent searches
        const currentSearch = { dest, checkin, checkout, guests, rooms };
        let recent = Storage.get("recentSearches", []);
        recent = [currentSearch, ...recent.slice(0, 4)];
        Storage.set("recentSearches", recent);

        // Redirect with query strings
        const queryParams = new URLSearchParams(currentSearch).toString();
        window.location.href = `./pages/hotels.html?${queryParams}`;
      });

      // Initialize date inputs with tomorrow/day after tomorrow defaults
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dayAfter = new Date();
      dayAfter.setDate(tomorrow.getDate() + 1);

      document.getElementById("search-checkin").value = tomorrow.toISOString().split("T")[0];
      document.getElementById("search-checkout").value = dayAfter.toISOString().split("T")[0];
    }
  },

  renderFeaturedHotels() {
    const grid = document.getElementById("featured-hotels-grid");
    if (!grid) return;

    grid.innerHTML = "";
    // Select top 3 highest rated hotels
    const featured = [...HOTELS_DATA]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);

    featured.forEach(hotel => {
      const isFav = App.isFavorite(hotel.id);
      const card = document.createElement("div");
      card.className = "card";
      card.setAttribute("data-animate", "slide-up");
      card.innerHTML = `
        <button class="btn-fav ${isFav ? 'active' : ''}" data-id="${hotel.id}">
          <svg fill="currentColor" viewBox="0 0 20 20" width="20" height="20">
            <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"/>
          </svg>
        </button>
        <div class="card-img-wrapper">
          <img src="./assets/images/hotels/hotel_deluxe.png" alt="${hotel.name}">
        </div>
        <div class="card-content">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
            <div class="badge badge-success">${hotel.freeCancellation ? 'Free Cancellation' : 'Standard'}</div>
            <div style="display: flex; align-items: center; gap: 4px; font-weight: 700; font-size: 0.95rem;">
              <svg fill="#f59e0b" viewBox="0 0 20 20" width="16" height="16">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              ${hotel.rating}
            </div>
          </div>
          <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem;">${hotel.name}</h3>
          <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="14" height="14" style="display: inline-block; vertical-align: middle; margin-right: 4px;">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg> ${hotel.location} (${hotel.distance} from center)
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.25rem;">
            ${hotel.amenities.slice(0, 3).map(am => `<span style="font-size: 0.75rem; background: var(--bg-tertiary); padding: 2px 8px; border-radius: 4px;">${am}</span>`).join('')}
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1rem;">
            <div>
              <span style="font-size: 0.75rem; color: var(--text-secondary);">Starting from</span>
              <div style="font-size: 1.5rem; font-weight: 800; color: var(--brand-primary); line-height: 1.1;">$${hotel.price} <span style="font-size: 0.85rem; font-weight: 500; color: var(--text-secondary);">/ night</span></div>
            </div>
            <a href="./pages/hotel-details.html?id=${hotel.id}" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;">View Details</a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Wire up favorite clicks
    grid.querySelectorAll(".btn-fav").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const id = parseInt(btn.getAttribute("data-id"));
        App.toggleFavorite(id);
      });
    });

    App.setupScrollAnimations();
  },

  renderPopularDestinations() {
    const grid = document.getElementById("popular-destinations-grid");
    if (!grid) return;

    grid.innerHTML = "";
    const dests = [
      { name: "Dubai", price: 350, image: "./assets/images/destinations/dest_dubai.png" },
      { name: "Singapore", price: 290, image: "./assets/images/destinations/dest_dubai.png" },
      { name: "Paris", price: 210, image: "./assets/images/destinations/dest_dubai.png" },
      { name: "London", price: 195, image: "./assets/images/destinations/dest_dubai.png" }
    ];

    dests.forEach(dest => {
      const card = document.createElement("div");
      card.className = "card";
      card.setAttribute("data-animate", "zoom-in");
      card.innerHTML = `
        <div class="card-img-wrapper" style="aspect-ratio: 1/1;">
          <img src="${dest.image}" alt="${dest.name}">
          <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); padding: 1.5rem; color: white;">
            <h3 style="color: white; font-size: 1.5rem; margin-bottom: 0.25rem;">${dest.name}</h3>
            <p style="font-size: 0.9rem; margin-bottom: 1rem;">From $${dest.price} / night</p>
            <a href="./pages/hotels.html?dest=${dest.name}" class="btn btn-accent" style="padding: 0.5rem 1rem; font-size: 0.85rem;">Explore Hotels</a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    App.setupScrollAnimations();
  }
};

// --- Listings Page JavaScript Controller ---
const HotelsListHandler = {
  filters: {
    dest: "",
    checkin: "",
    checkout: "",
    guests: "",
    rooms: "",
    budget: 800,
    stars: [],
    rating: 0,
    freeCancellation: false,
    breakfastIncluded: false,
    roomType: ""
  },

  init() {
    this.parseQueryParams();
    this.setupFilterUI();
    this.renderListings();
  },

  parseQueryParams() {
    const params = new URLSearchParams(window.location.search);
    this.filters.dest = params.get("dest") || "";
    this.filters.checkin = params.get("checkin") || "";
    this.filters.checkout = params.get("checkout") || "";
    this.filters.guests = params.get("guests") || "";
    this.filters.rooms = params.get("rooms") || "";

    // Prefill UI inputs from query params
    const destInput = document.getElementById("filter-dest");
    if (destInput) destInput.value = this.filters.dest;
  },

  setupFilterUI() {
    // Budget range slider
    const slider = document.getElementById("filter-budget");
    const valText = document.getElementById("budget-val");
    if (slider && valText) {
      slider.addEventListener("input", (e) => {
        valText.innerText = `$${e.target.value}`;
        this.filters.budget = parseInt(e.target.value);
        this.applyFilters();
      });
      // Trigger default
      slider.value = this.filters.budget;
      valText.innerText = `$${slider.value}`;
    }

    // Destination text search
    const destInput = document.getElementById("filter-dest");
    if (destInput) {
      destInput.addEventListener("input", (e) => {
        this.filters.dest = e.target.value.trim();
        this.applyFilters();
      });
    }

    // Star rating checkboxes
    document.querySelectorAll(".star-checkbox").forEach(chk => {
      chk.addEventListener("change", () => {
        const val = parseInt(chk.value);
        if (chk.checked) {
          this.filters.stars.push(val);
        } else {
          this.filters.stars = this.filters.stars.filter(s => s !== val);
        }
        this.applyFilters();
      });
    });

    // Checkboxes (Cancellation, Breakfast)
    const cancelChk = document.getElementById("filter-cancel");
    if (cancelChk) {
      cancelChk.addEventListener("change", (e) => {
        this.filters.freeCancellation = e.target.checked;
        this.applyFilters();
      });
    }

    const bfastChk = document.getElementById("filter-breakfast");
    if (bfastChk) {
      bfastChk.addEventListener("change", (e) => {
        this.filters.breakfastIncluded = e.target.checked;
        this.applyFilters();
      });
    }

    // Room Type Selection
    const roomSelect = document.getElementById("filter-roomtype");
    if (roomSelect) {
      roomSelect.addEventListener("change", (e) => {
        this.filters.roomType = e.target.value;
        this.applyFilters();
      });
    }

    // Sort order
    const sortSelect = document.getElementById("filter-sort");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        this.applyFilters();
      });
    }
  },

  applyFilters() {
    App.showLoader(() => {
      this.renderListings();
    });
  },

  renderListings() {
    const listGrid = document.getElementById("hotels-list-grid");
    if (!listGrid) return;

    listGrid.innerHTML = "";

    // Filter math
    let results = HOTELS_DATA.filter(hotel => {
      // 1. Destination
      if (this.filters.dest && !hotel.location.toLowerCase().includes(this.filters.dest.toLowerCase()) && !hotel.name.toLowerCase().includes(this.filters.dest.toLowerCase())) {
        return false;
      }
      // 2. Budget
      if (hotel.price > this.filters.budget) {
        return false;
      }
      // 3. Stars
      if (this.filters.stars.length > 0 && !this.filters.stars.includes(hotel.stars)) {
        return false;
      }
      // 4. Cancellation
      if (this.filters.freeCancellation && !hotel.freeCancellation) {
        return false;
      }
      // 5. Breakfast
      if (this.filters.breakfastIncluded && !hotel.breakfastIncluded) {
        return false;
      }
      // 6. Room Type
      if (this.filters.roomType) {
        const hasRoomType = hotel.rooms.some(r => r.type.toLowerCase().includes(this.filters.roomType.toLowerCase()));
        if (!hasRoomType) return false;
      }
      return true;
    });

    // Sort math
    const sortVal = document.getElementById("filter-sort")?.value;
    if (sortVal === "price-low") {
      results.sort((a, b) => a.price - b.price);
    } else if (sortVal === "price-high") {
      results.sort((a, b) => b.price - a.price);
    } else if (sortVal === "rating") {
      results.sort((a, b) => b.rating - a.rating);
    }

    const countText = document.getElementById("hotels-count");
    if (countText) {
      countText.innerText = `${results.length} Hotels Found`;
    }

    if (results.length === 0) {
      listGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; color: var(--text-secondary);">
          <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" width="48" height="48" style="margin: 0 auto 1rem auto; opacity: 0.5;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"/>
          </svg>
          <h3>No Hotels Match Your Criteria</h3>
          <p>Try clearing some filters or searching for another destination.</p>
        </div>
      `;
      return;
    }

    results.forEach(hotel => {
      const isFav = App.isFavorite(hotel.id);
      const card = document.createElement("div");
      card.className = "card";
      card.setAttribute("data-animate", "slide-up");
      card.innerHTML = `
        <button class="btn-fav ${isFav ? 'active' : ''}" data-id="${hotel.id}">
          <svg fill="currentColor" viewBox="0 0 20 20" width="20" height="20">
            <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"/>
          </svg>
        </button>
        <div class="card-img-wrapper">
          <img src="../assets/images/hotels/hotel_deluxe.png" alt="${hotel.name}">
        </div>
        <div class="card-content">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
            <div style="display: flex; gap: 4px;">
              ${hotel.freeCancellation ? '<span class="badge badge-success">Free Cancel</span>' : ''}
              ${hotel.breakfastIncluded ? '<span class="badge badge-brand">Breakfast Incl.</span>' : ''}
            </div>
            <div style="display: flex; align-items: center; gap: 4px; font-weight: 700; font-size: 0.95rem;">
              <svg fill="#f59e0b" viewBox="0 0 20 20" width="16" height="16">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              ${hotel.rating}
            </div>
          </div>
          <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem;">${hotel.name}</h3>
          <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">
            📍 ${hotel.location} (${hotel.distance} from center)
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.25rem;">
            ${hotel.amenities.slice(0, 4).map(am => `<span style="font-size: 0.75rem; background: var(--bg-tertiary); padding: 2px 8px; border-radius: 4px;">${am}</span>`).join('')}
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1rem;">
            <div>
              <span style="font-size: 0.75rem; color: var(--text-secondary);">Starting from</span>
              <div style="font-size: 1.5rem; font-weight: 800; color: var(--brand-primary); line-height: 1.1;">$${hotel.price} <span style="font-size: 0.85rem; font-weight: 500; color: var(--text-secondary);">/ night</span></div>
            </div>
            <a href="./hotel-details.html?id=${hotel.id}" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;">View Details</a>
          </div>
        </div>
      `;
      listGrid.appendChild(card);
    });

    // Wire favorites clicks
    listGrid.querySelectorAll(".btn-fav").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const id = parseInt(btn.getAttribute("data-id"));
        App.toggleFavorite(id);
      });
    });

    App.setupScrollAnimations();
  }
};

// --- Hotel Details Page JavaScript Controller ---
const HotelDetailsHandler = {
  hotel: null,

  init() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id")) || 1;
    this.hotel = HOTELS_DATA.find(h => h.id === id) || HOTELS_DATA[0];

    this.renderDetails();
    this.setupFAQ();
  },

  renderDetails() {
    if (!this.hotel) return;

    // Header values
    document.title = `${this.hotel.name} - Luxury Hotel Details`;
    const hName = document.getElementById("details-name");
    if (hName) hName.innerText = this.hotel.name;

    const hRating = document.getElementById("details-rating");
    if (hRating) hRating.innerText = this.hotel.rating;

    const hLoc = document.getElementById("details-location");
    if (hLoc) hLoc.innerText = `${this.hotel.location} (${this.hotel.distance} from city center)`;

    const hDesc = document.getElementById("details-description");
    if (hDesc) hDesc.innerText = this.hotel.description;

    const hAddress = document.getElementById("details-address");
    if (hAddress) hAddress.innerText = this.hotel.address;

    const hPhone = document.getElementById("details-phone");
    if (hPhone) hPhone.innerText = this.hotel.phone;

    // Stars
    const hStars = document.getElementById("details-stars");
    if (hStars) {
      hStars.innerHTML = Array(this.hotel.stars).fill(`<svg fill="#f59e0b" viewBox="0 0 20 20" width="18" height="18"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`).join('');
    }

    // Amenities
    const amGrid = document.getElementById("details-amenities-grid");
    if (amGrid) {
      amGrid.innerHTML = this.hotel.amenities.map(am => `
        <div style="display: flex; align-items: center; gap: 0.75rem; background: var(--bg-tertiary); padding: 0.75rem 1rem; border-radius: var(--radius-md); font-weight: 500;">
          <svg fill="none" stroke="var(--brand-primary)" stroke-width="2" viewBox="0 0 24 24" width="18" height="18">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
          <span>${am}</span>
        </div>
      `).join('');
    }

    // Attractions
    const attrList = document.getElementById("details-attractions-list");
    if (attrList) {
      attrList.innerHTML = this.hotel.attractions.map(at => `<li style="margin-bottom: 0.5rem; font-weight: 500;">${at}</li>`).join('');
    }

    // Policies
    const polList = document.getElementById("details-policies-list");
    if (polList) {
      polList.innerHTML = this.hotel.policies.map(po => `<li style="margin-bottom: 0.5rem;">${po}</li>`).join('');
    }

    // Room Selection Rendering
    const roomsGrid = document.getElementById("rooms-selection-grid");
    if (roomsGrid) {
      roomsGrid.innerHTML = this.hotel.rooms.map((room, index) => `
        <div class="card" style="display: grid; grid-template-columns: 1.2fr 2fr; align-items: center;">
          <div class="card-img-wrapper" style="height: 100%; aspect-ratio: auto;">
            <img src="../assets/images/hotels/hotel_deluxe.png" alt="${room.type}" style="height: 100%; object-fit: cover;">
          </div>
          <div class="card-content" style="display: flex; flex-direction: column; justify-content: space-between; height: 100%;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <h4 style="font-size: 1.35rem; color: var(--text-primary);">${room.type}</h4>
                <span class="badge badge-brand">${room.bed}</span>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem; font-size: 0.9rem; color: var(--text-secondary);">
                <div>👥 Max occupancy: ${room.maxGuests} guests</div>
                <div>📐 Size: ${room.size} m²</div>
                <div>🛎️ Available: ${room.available} rooms</div>
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 1rem;">
                ${room.features.map(f => `<span style="font-size: 0.75rem; background: var(--bg-tertiary); padding: 2px 8px; border-radius: 4px;">${f}</span>`).join('')}
              </div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1rem;">
              <div>
                <span style="font-size: 0.75rem; color: var(--text-secondary);">Price Per Night</span>
                <div style="font-size: 1.5rem; font-weight: 800; color: var(--brand-primary); line-height: 1.1;">$${room.price} <span style="font-size: 0.85rem; font-weight: 500; color: var(--text-secondary);">/ night</span></div>
              </div>
              <button class="btn btn-primary btn-book-room" data-index="${index}">Book Room</button>
            </div>
          </div>
        </div>
      `).join('');

      // Add click listeners to book room button
      roomsGrid.querySelectorAll(".btn-book-room").forEach(btn => {
        btn.addEventListener("click", () => {
          const roomIdx = parseInt(btn.getAttribute("data-index"));
          const selectedRoom = this.hotel.rooms[roomIdx];
          
          // Save selected room & hotel draft inside Local Storage
          const draft = {
            hotelId: this.hotel.id,
            hotelName: this.hotel.name,
            hotelLocation: this.hotel.location,
            roomType: selectedRoom.type,
            pricePerNight: selectedRoom.price,
            maxGuests: selectedRoom.maxGuests
          };
          Storage.set("selected_booking_draft", draft);
          Toast.show(`Selected ${selectedRoom.type}! Redirecting...`, "success");
          setTimeout(() => {
            window.location.href = "./booking.html";
          }, 800);
        });
      });
    }

    // Reviews Rendering
    const reviewsContainer = document.getElementById("details-reviews-container");
    if (reviewsContainer) {
      reviewsContainer.innerHTML = this.hotel.reviews.map(rev => `
        <div style="background: var(--bg-secondary); border: 1px solid var(--border-color); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 1rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <div style="width: 40px; height: 40px; border-radius: var(--radius-full); background: var(--brand-primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700;">
                ${rev.name.charAt(0)}
              </div>
              <div>
                <h4 style="font-size: 1rem; line-height: 1.1;">${rev.name}</h4>
                <span style="font-size: 0.8rem; color: var(--text-muted);">${rev.date}</span>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 4px; font-weight: 700;">
              ⭐ ${rev.rating}
            </div>
          </div>
          <p style="color: var(--text-secondary); font-size: 0.95rem;">"${rev.comment}"</p>
        </div>
      `).join('');
    }
  },

  setupFAQ() {
    document.querySelectorAll(".faq-question").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const answer = item.querySelector(".faq-answer");
        
        if (item.classList.contains("active")) {
          item.classList.remove("active");
          answer.style.maxHeight = null;
        } else {
          // Close others
          document.querySelectorAll(".faq-item").forEach(other => {
            other.classList.remove("active");
            other.querySelector(".faq-answer").style.maxHeight = null;
          });
          
          item.classList.add("active");
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    });
  }
};

// --- Booking & Summary JavaScript Controller ---
const BookingHandler = {
  draft: null,
  nights: 1,
  roomsCount: 1,
  guestsCount: 1,
  breakfast: false,
  extraBed: false,
  promoDiscount: 0,

  init() {
    this.draft = Storage.get("selected_booking_draft", null);
    if (!this.draft) {
      Toast.show("Please select a hotel room first!", "warning");
      setTimeout(() => {
        window.location.href = "./hotels.html";
      }, 1500);
      return;
    }

    this.prefillFormAndDetails();
    this.setupListeners();
    this.calculateTotals();
  },

  prefillFormAndDetails() {
    const summaryHotel = document.getElementById("summary-hotel-name");
    const summaryRoom = document.getElementById("summary-room-type");
    if (summaryHotel) summaryHotel.innerText = this.draft.hotelName;
    if (summaryRoom) summaryRoom.innerText = `${this.draft.roomType} (${this.draft.hotelLocation})`;

    // Prefill form limits
    const guestInput = document.getElementById("booking-guests");
    if (guestInput) {
      guestInput.value = 1;
      guestInput.max = this.draft.maxGuests;
    }
  },

  setupListeners() {
    // Rooms count, guests count, nights, options change listeners
    const fields = [
      { id: "booking-checkin", event: "change" },
      { id: "booking-checkout", event: "change" },
      { id: "booking-rooms", event: "input" },
      { id: "booking-guests", event: "input" },
      { id: "booking-breakfast", event: "change" },
      { id: "booking-extrabed", event: "change" }
    ];

    fields.forEach(f => {
      const el = document.getElementById(f.id);
      if (el) {
        el.addEventListener(f.event, () => {
          this.readValues();
          this.calculateTotals();
        });
      }
    });

    // Promo code form listener
    const promoForm = document.getElementById("promo-form");
    if (promoForm) {
      promoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = document.getElementById("promo-code").value.trim().toUpperCase();
        if (code === "WELCOME10") {
          this.promoDiscount = 0.10; // 10%
          Toast.show("Offer Applied Successfully: 10% Discount!", "success");
        } else if (code === "LUXURY20") {
          this.promoDiscount = 0.20; // 20%
          Toast.show("Offer Applied Successfully: 20% Discount!", "success");
        } else {
          Toast.show("Invalid Promo Code!", "warning");
          this.promoDiscount = 0;
        }
        this.calculateTotals();
      });
    }

    // Checkout Submit Form validation
    const checkoutForm = document.getElementById("guest-details-form");
    if (checkoutForm) {
      checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (this.validateForm()) {
          this.submitBooking();
        }
      });
    }
  },

  readValues() {
    const checkinVal = document.getElementById("booking-checkin").value;
    const checkoutVal = document.getElementById("booking-checkout").value;
    const roomsVal = document.getElementById("booking-rooms").value;
    const guestsVal = document.getElementById("booking-guests").value;
    const breakfastVal = document.getElementById("booking-breakfast");
    const extraBedVal = document.getElementById("booking-extrabed");

    this.roomsCount = parseInt(roomsVal) || 1;
    this.guestsCount = parseInt(guestsVal) || 1;
    this.breakfast = breakfastVal ? breakfastVal.checked : false;
    this.extraBed = extraBedVal ? extraBedVal.checked : false;

    // Nights calculation
    if (checkinVal && checkoutVal) {
      const checkin = new Date(checkinVal);
      const checkout = new Date(checkoutVal);
      const today = new Date();
      today.setHours(0,0,0,0);

      if (checkin < today) {
        Toast.show("Check-in date cannot be in the past!", "warning");
        return;
      }
      if (checkout <= checkin) {
        Toast.show("Check-out date must be after check-in!", "warning");
        return;
      }

      const diffTime = Math.abs(checkout - checkin);
      this.nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    }
  },

  calculateTotals() {
    if (!this.draft) return;

    const baseRate = this.draft.pricePerNight;
    const roomCharges = baseRate * this.nights * this.roomsCount;
    
    // Breakfast charges: $25 per guest per night
    const breakfastCharges = this.breakfast ? 25 * this.guestsCount * this.nights : 0;
    
    // Extra bed: $50 per night
    const extraBedCharges = this.extraBed ? 50 * this.nights * this.roomsCount : 0;

    const subtotal = roomCharges + breakfastCharges + extraBedCharges;
    
    // Taxes: 12%
    const taxes = subtotal * 0.12;
    // Service Charge: 8%
    const serviceCharges = subtotal * 0.08;

    // Discount
    const discount = (subtotal + taxes + serviceCharges) * this.promoDiscount;
    const total = (subtotal + taxes + serviceCharges) - discount;

    // Update UI Elements
    this.updateUIVal("calc-room-charges", `$${roomCharges.toFixed(2)}`);
    this.updateUIVal("calc-breakfast-charges", `$${breakfastCharges.toFixed(2)}`);
    this.updateUIVal("calc-extrabed-charges", `$${extraBedCharges.toFixed(2)}`);
    this.updateUIVal("calc-taxes", `$${taxes.toFixed(2)}`);
    this.updateUIVal("calc-service-charges", `$${serviceCharges.toFixed(2)}`);
    this.updateUIVal("calc-discount", `-$${discount.toFixed(2)}`);
    this.updateUIVal("calc-total", `$${total.toFixed(2)}`);
  },

  updateUIVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  },

  validateForm() {
    const fullName = document.getElementById("booking-name").value.trim();
    const email = document.getElementById("booking-email").value.trim();
    const phone = document.getElementById("booking-phone").value.trim();
    const govId = document.getElementById("booking-govid").value.trim();

    if (!fullName || !email || !phone || !govId) {
      Toast.show("Please fill out all required fields!", "warning");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Toast.show("Please enter a valid email address!", "warning");
      return false;
    }

    const phoneRegex = /^\+?[0-9\s\-]{8,20}$/;
    if (!phoneRegex.test(phone)) {
      Toast.show("Please enter a valid phone number!", "warning");
      return false;
    }

    return true;
  },

  submitBooking() {
    App.showLoader(() => {
      // Build confirmation transaction
      const checkin = document.getElementById("booking-checkin").value;
      const checkout = document.getElementById("booking-checkout").value;
      const totalAmount = document.getElementById("calc-total").innerText;
      const bookingId = "HTL" + Math.floor(100000 + Math.random() * 900000);
      
      const newBooking = {
        bookingId: bookingId,
        hotelId: this.draft.hotelId,
        hotelName: this.draft.hotelName,
        roomType: this.draft.roomType,
        checkin: checkin,
        checkout: checkout,
        nights: this.nights,
        rooms: this.roomsCount,
        guests: this.guestsCount,
        total: totalAmount,
        guestName: document.getElementById("booking-name").value.trim(),
        guestEmail: document.getElementById("booking-email").value.trim(),
        status: "Confirmed",
        bookingDate: new Date().toISOString().split("T")[0]
      };

      // Save into booking records
      let records = Storage.get("bookings", []);
      records.unshift(newBooking);
      Storage.set("bookings", records);

      // Trigger Confirmation modal popup
      this.showConfirmationModal(newBooking);
      Toast.show("Booking Confirmed!", "success");
    });
  },

  showConfirmationModal(booking) {
    const modal = document.createElement("div");
    modal.className = "loader-overlay";
    modal.style.background = "rgba(15, 23, 42, 0.9)";
    modal.style.zIndex = "4000";
    modal.innerHTML = `
      <div style="background: var(--bg-secondary); border: 1px solid var(--border-color); padding: 3rem; border-radius: var(--radius-lg); max-width: 500px; width: 90%; text-align: center; box-shadow: var(--shadow-lg);">
        <div style="width: 70px; height: 70px; border-radius: var(--radius-full); background: var(--success-light); color: var(--success); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto;">
          <svg fill="currentColor" viewBox="0 0 20 20" width="36" height="36">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
          </svg>
        </div>
        <h2 style="margin-bottom: 0.5rem; font-size: 1.75rem;">Hotel Booked Successfully!</h2>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Your booking is confirmed. Below are the receipt details.</p>
        
        <div style="text-align: left; background: var(--bg-tertiary); padding: 1.25rem; border-radius: var(--radius-md); font-size: 0.95rem; margin-bottom: 2rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;"><strong>Booking ID:</strong> <span>${booking.bookingId}</span></div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;"><strong>Hotel:</strong> <span>${booking.hotelName}</span></div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;"><strong>Room Type:</strong> <span>${booking.roomType}</span></div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;"><strong>Dates:</strong> <span>${booking.checkin} to ${booking.checkout}</span></div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;"><strong>Nights:</strong> <span>${booking.nights} nights</span></div>
          <div style="display: flex; justify-content: space-between; font-size: 1.1rem; border-top: 1px solid var(--border-color); padding-top: 0.5rem; margin-top: 0.5rem;"><strong>Total Paid:</strong> <strong style="color: var(--brand-primary);">${booking.total}</strong></div>
        </div>
        
        <button id="btn-close-confirm" class="btn btn-primary" style="width: 100%;">Go to My Bookings</button>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("btn-close-confirm").addEventListener("click", () => {
      // Clear booking drafts
      localStorage.removeItem("selected_booking_draft");
      window.location.href = "./my-bookings.html";
    });
  }
};

// --- My Bookings Page JavaScript Controller ---
const MyBookingsHandler = {
  init() {
    this.renderBookings();
  },

  renderBookings() {
    const container = document.getElementById("my-bookings-container");
    if (!container) return;

    container.innerHTML = "";
    const bookings = Storage.get("bookings", []);

    if (bookings.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 5rem 2rem; color: var(--text-secondary);">
          <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" width="48" height="48" style="margin: 0 auto 1.5rem auto; opacity: 0.5;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/>
          </svg>
          <h3>You have no active bookings</h3>
          <p>Find your ideal holiday destination and start exploring hotels!</p>
          <a href="./hotels.html" class="btn btn-primary" style="margin-top: 1.5rem;">Explore Hotels</a>
        </div>
      `;
      return;
    }

    bookings.forEach((booking, idx) => {
      const card = document.createElement("div");
      card.className = "card";
      card.style.marginBottom = "1.5rem";
      card.innerHTML = `
        <div class="card-content" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem;">
              <span class="badge ${booking.status === 'Cancelled' ? 'badge-warning' : 'badge-success'}">${booking.status}</span>
              <span style="font-size: 0.85rem; color: var(--text-muted);">Booking ID: ${booking.bookingId}</span>
            </div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.25rem;">${booking.hotelName}</h3>
            <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0.25rem;">🏨 Room: ${booking.roomType} | Rooms: ${booking.rooms} | Guests: ${booking.guests}</p>
            <p style="font-size: 0.95rem; color: var(--text-secondary);">📅 Dates: ${booking.checkin} to ${booking.checkout} (${booking.nights} Nights)</p>
          </div>
          <div style="text-align: right; min-width: 150px;">
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">Total Amount Paid</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--brand-primary); margin-bottom: 0.75rem; line-height: 1;">${booking.total}</div>
            ${booking.status === 'Confirmed' ? `<button class="btn btn-secondary btn-cancel-booking" data-idx="${idx}" style="padding: 0.4rem 1rem; font-size: 0.85rem; color: var(--danger);">Cancel Booking</button>` : ''}
          </div>
        </div>
      `;
      container.appendChild(card);
    });

    // Cancel triggers
    container.querySelectorAll(".btn-cancel-booking").forEach(btn => {
      btn.addEventListener("click", () => {
        if (confirm("Are you sure you want to cancel this booking?")) {
          const idx = parseInt(btn.getAttribute("data-idx"));
          let records = Storage.get("bookings", []);
          records[idx].status = "Cancelled";
          Storage.set("bookings", records);
          Toast.show("Booking cancelled successfully", "warning");
          this.renderBookings();
        }
      });
    });
  }
};

// --- Deals Page JavaScript Controller ---
const DealsHandler = {
  countdownTime: null,
  timerInterval: null,

  init() {
    this.setupTimer();
    this.setupCouponCopy();
  },

  setupTimer() {
    // 2 hours 15 minutes deal timer saved in local storage or session storage
    let end = sessionStorage.getItem("deal_timer_end");
    if (!end) {
      end = Date.now() + (2 * 60 * 60 * 1000) + (15 * 60 * 1000); // 2h 15m from now
      sessionStorage.setItem("deal_timer_end", end);
    }
    
    this.countdownTime = parseInt(end);
    this.updateTimerDisplay();
    this.timerInterval = setInterval(() => this.updateTimerDisplay(), 1000);
  },

  updateTimerDisplay() {
    const display = document.getElementById("deal-countdown");
    if (!display) {
      clearInterval(this.timerInterval);
      return;
    }

    const diff = this.countdownTime - Date.now();
    if (diff <= 0) {
      display.innerText = "Deal Expired!";
      clearInterval(this.timerInterval);
      return;
    }

    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    display.innerText = `${hours.toString().padStart(2, '0')}h : ${minutes.toString().padStart(2, '0')}m : ${seconds.toString().padStart(2, '0')}s`;
  },

  setupCouponCopy() {
    document.querySelectorAll(".btn-copy-code").forEach(btn => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-code");
        navigator.clipboard.writeText(code).then(() => {
          Toast.show(`Coupon Code "${code}" Copied Successfully!`, "success");
        });
      });
    });
  }
};

// --- Contact Form JavaScript Controller ---
const ContactHandler = {
  init() {
    const form = document.getElementById("contact-inquiry-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value.trim();
        const msg = document.getElementById("contact-message").value.trim();

        if (!name || !email || !subject || !msg) {
          Toast.show("All inquiry fields are required!", "warning");
          return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          Toast.show("Please enter a valid email address!", "warning");
          return;
        }

        App.showLoader(() => {
          Toast.show("Inquiry Sent Successfully! We will contact you soon.", "success");
          form.reset();
        });
      });
    }
  }
};
