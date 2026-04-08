# 🎓 CampusConnect: Smart Feed & Lost/Found Portal

![Live Demo](https://img.shields.io/badge/Live-Demo-09090B?style=for-the-badge&logo=vercel)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

CampusConnect is a real-time, mobile-first utility platform built exclusively for Assam down town University (ADTU). It modernizes campus logistics by combining a live event tracking system with an automated, peer-to-peer Lost & Found board.

**[View Live Demo]((Your Live Link Here))**

---

## ✨ Key Features

* **Real-Time Data Sync:** Powered by Firebase Firestore, ensuring that as soon as an item is reported lost or found, it instantly populates on every active user's screen without a refresh.
* **Frictionless Onboarding:** Secure, one-tap authentication via Google OAuth (Firebase Auth).
* **Smart Lost & Found Board:** Users can report items with specific categorizations ("Lost" or "Found"). The system automatically routes "Found" items to the Admin Office for safe pickup, streamlining campus security operations.
* **Spatial UI Architecture:** Built to 2026 design standards featuring "Aurora" mesh-gradient backgrounds, highly translucent glassmorphism cards, and fluid physics-based animations.
* **Native Mobile Feel:** Utilizes dynamic viewport height (`100dvh`), iOS-style Bottom Sheets for forms, and Dynamic Island-style toast notifications for a native application experience directly in the browser.

## 🛠️ Tech Stack

### Frontend
* **Core:** React 18 (Hooks-based architecture)
* **Build Tool:** Vite (For sub-second HMR and optimized production builds)
* **Animations:** Framer Motion (Physics-based spring animations and presence detection)
* **Icons:** Lucide React

### Backend (BaaS)
* **Database:** Firebase Firestore (NoSQL, Real-time listeners)
* **Authentication:** Firebase Auth (Google OAuth provider)

### Deployment
* **Hosting:** Netlify (Automated CI/CD pipeline from the `main` branch)

---

## 🏗️ Technical Architecture & UX

Rather than relying on outdated "Bootstrap" mentalities, CampusConnect employs a strictly modern UX philosophy:
1. **Skeleton Loaders:** Prevents Layout Shift (CLS) and simulates immediate load times on slower campus 3G networks.
2. **Contextual Modals:** Eliminates jarring browser alerts `alert()` in favor of custom, animated Toast components and bottom-sheet overlays.
3. **Component Modularity:** Strict separation of concerns (Authentication hooks, UI components, and Database queries are cleanly decoupled).

---

## 🚀 Getting Started (Local Development)

To run this project locally, follow these steps:

### 1. Clone the repository
```bash
git clone [https://github.com/](https://github.com/)[Your-GitHub-Username]/campusconnect.git
cd campusconnect