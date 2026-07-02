# EventAdda — Modern Event Discovery & Ticket Booking Platform

![EventAdda Banner](public/logo.png)

> A production-grade frontend application built for seamless event discovery, interactive seat selection, and secure ticket booking. 

EventAdda is a responsive, highly-performant Single Page Application (SPA) built to demonstrate modern frontend architecture. It features a clean, minimal design system, robust global state management, and a mock API layer simulating real-world network operations.

## 🚀 Live Demo
**[Insert your Vercel Link Here]**

---

## ✨ Key Features

- **Advanced Event Discovery:** Browse, search, and filter events dynamically by category, location, and price ranges.
- **Interactive Seat Selection:** A visual, responsive seat mapping system allowing users to pick available seats in real-time.
- **Multi-step Checkout Flow:** A comprehensive ticket reservation system with dynamic pricing, tax calculations, and promo code validation.
- **User Dashboard & Wishlist:** Authenticated views for users to manage upcoming bookings, view history, and save favorite events (persisted locally).
- **Mock API Service Layer:** Built with a clean separation of concerns. The data fetching is isolated in a service layer with simulated network latency, making it instantly ready to plug into a real REST/GraphQL backend.
- **Custom Design System:** Built entirely from scratch using CSS Custom Properties (Variables) on an 8-point grid. No heavy UI frameworks (like Bootstrap or Tailwind) were used, ensuring complete control over the minimalist aesthetic.

---

## 🛠️ Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Styling:** Vanilla CSS (Modular Custom Properties)
- **State Management:** React Context API (`AuthContext`, `BookingContext`, `WishlistContext`, `ToastContext`)

---

## 📂 Project Structure

```text
src/
├── components/      # Reusable, stateless UI components (Buttons, Cards, Modals)
├── constants/       # Global constants and mock data (Indian context)
├── context/         # Global state management providers
├── hooks/           # Custom React hooks (e.g., useScrollDirection)
├── layouts/         # Page wrappers (MainLayout, AuthLayout)
├── pages/           # Route-level components (Landing, Checkout, Dashboard)
├── services/        # API layer (mock fetching with artificial delays)
└── utils/           # Helper functions (currency formatting, date parsing)
```

---

## ⚙️ Local Development Setup

To run this project locally on your machine:

**1. Clone the repository**
```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the development server**
```bash
npm run dev
```

**4. Open your browser**
Navigate to `http://localhost:5173/` to view the application.

---

## 👨‍💻 About This Project

This project was built as **Task 1** for an internship assignment. The primary goal was to move beyond basic HTML/CSS and demonstrate a deep understanding of modern JavaScript frameworks, component-driven architecture, and professional UI/UX design principles.

*Developed by **Het Bakori***
