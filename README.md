# Aura Stays – Premium Hotel Booking Portal

A modern, responsive, and interactive Hotel Booking Web Application built with clean, semantic **HTML5**, modern **Vanilla CSS3**, and **ES6 Javascript**. 

---

## ✨ Features

- **🏠 Home Page**: Immersive search form, top-tier featured hotels, popular destinations, and custom luxury layouts.
- **🔍 Hotel Search & Filter System**: Live search queries against a programmatic mock database filtering by price range, star rating, room types, free cancellation, and breakfast options.
- **🛏️ Room Selection & FAQ Accordions**: Dynamic room selection modal data updates, detailed reviews, maps info, attractions list, hotel policy listings, and interactive accordion FAQ.
- **🛎️ Checkout & Price Calculator**: Reactive calculation of room charges, 12% VAT taxes, 8% service fees, discount coupons (e.g. `WELCOME10`, `LUXURY20`), extra beds, and breakfasts addon charges.
- **📅 Checkout ID Validation**: Fully validated email/phone fields, date checkin-checkout validation constraints, and final overlay modal showing confirmation receipt.
- **⏳ Deals Countdown Timer**: A local-storage synchronized Flash Sale timer displaying live countdown ticks.
- **❤️ Favorite Hotels**: Bookmark and save favorite hotels to explore later, stored persistently via `localStorage`.
- **🌙 Dark Mode Theme Toggle**: Instant glassmorphic styling switch with browser cache persistence.
- **🔔 Toast & Loading Animations**: Loading screen overlays and real-time custom notification alerts on favorite saves, room booking draft setups, code copies, and bookings confirmations.

---

## 📂 Project Structure

```text
Hotel-Booking-Website/
├── index.html                  # Landing Page / Home
├── style.css                   # Theme configurations, layouts, and animations
├── script.js                   # Unified state management, mock database, and page routing
│
├── assets/                     # Media assets
│   ├── images/
│   │   ├── hotels/             # hotel_deluxe.png (luxurious deluxe hotel suite interior)
│   │   ├── destinations/       # dest_dubai.png (Marina harbor sunset panorama)
│   │   └── banners/            # hero_banner.png (Dubai Burj Khalifa sunset skyline suite view)
│
└── pages/                      # Inner Pages
    ├── hotels.html             # Advanced filter listings
    ├── hotel-details.html      # Hotel description, reviews, FAQ, and room selection
    ├── booking.html            # Checkout billing detail inputs and summary calculator
    ├── my-bookings.html        # Booking history dashboard showing cancellation controls
    ├── deals.html              # Offer codes and expiration countdowns
    ├── about.html              # Core guarantees, statistics, and company profile
    └── contact.html            # Customer care center and message forms
```

---

## 🚀 How to Run Locally

Since this is a client-side vanilla web application, there is no setup required:
1. Double-click or open `index.html` in your favorite web browser.
2. Or run a local development server in the root directory:
   ```bash
   npx serve .
   ```
3. Toggle the light/dark modes using the header toggle switch to view the custom-designed glassmorphic dark theme.
