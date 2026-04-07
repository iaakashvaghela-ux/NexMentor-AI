# FutureEd - Modern EdTech Platform Frontend

A visually stunning, hackathon-ready EdTech platform frontend built with React, GSAP, Framer Motion, and Tailwind CSS.

## Features

- **Premium UI/UX**: Glassmorphism design, custom cursor, smooth scrolling.
- **Advanced Animations**: 
  - GSAP timelines for complex hero and scroll animations.
  - Framer Motion for micro-interactions and page transitions.
  - Floating 3D elements and animated blobs.
- **Complete Pages**: 12 fully implemented pages including Home, Courses, Dashboard, and Auth.
- **Responsive Design**: Mobile-first approach with a custom mobile menu.
- **Theming**: Dark/Light mode toggle (defaulting to a premium dark theme).

## Tech Stack

- **Framework**: React (Vite)
- **Styling**: Tailwind CSS v4
- **Animations**: GSAP, Framer Motion
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Visit `http://localhost:5173` to view the application.

## Project Structure

- `src/components`: Reusable components (Layout, UI, Common)
- `src/pages`: Page components corresponding to routes
- `src/utils`: Helper functions
- `src/index.css`: Global styles and Tailwind configuration

## Animation Details

- **Hero Section**: Uses GSAP Timeline for orchestrated entry animations.
- **Scroll Triggers**: Elements animate into view as you scroll.
- **Page Transitions**: Smooth fade/scale transitions between routes using AnimatePresence.
- **Interactions**: Buttons and cards have hover effects with scaling and shadows.

Enjoy building with FutureEd!
