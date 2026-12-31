# Aegis - Fake Profile Detection Platform

A modern, AI-powered fake profile detection platform built with Next.js, TypeScript, and Tailwind CSS. This application provides real-time detection of fake profiles, bots, and suspicious accounts across social media platforms.

## 🚀 Features

### Landing Page
- **Modern Dark Theme**: Matches the Aegis branding with orange accent colors
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Animated Elements**: Smooth transitions and hover effects
- **Call-to-Action**: Direct navigation to authentication and dashboard

### Authentication System
- **Secure Login/Signup**: Beautiful modal-based authentication
- **Password Visibility Toggle**: User-friendly password input
- **Form Validation**: Client-side validation for better UX
- **Automatic Routing**: Seamless redirect to dashboard after login

### Dashboard
- **Real-time Analytics**: Live statistics and detection metrics
- **Interactive Charts**: Powered by Recharts for data visualization
- **Risk Assessment**: Color-coded risk levels (High, Medium, Low)
- **Profile Analysis**: Detailed breakdown of suspicious accounts

### Key Components
- **Profile Scanner**: AI-powered detection algorithms
- **Alert System**: Real-time notifications for high-risk profiles
- **Network Analysis**: Visualize connections between suspicious accounts
- **Trust Score**: Numerical confidence ratings for detections

## 🛠 Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom dark theme
- **UI Components**: Radix UI primitives
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **State Management**: React Hooks

## 📦 Installation

Prerequisites:
- Node.js 18+ / npm

Install and run (Windows PowerShell):

```powershell
cd "c:\Users\abhis\Documents\fake profile detection\Project"
npm install
npm run dev
```

The app will start at http://localhost:3000

## 🎨 Design System

### Color Palette
- **Primary**: Orange (#FF4E00) - Used for CTAs and primary actions
- **Background**: Dark navy (#1A1B23) - Main background color
- **Card**: Lighter dark (#2A2B33) - Card and component backgrounds
- **Text**: Light gray (#F1F5F9) - Primary text
- **Muted**: Mid gray (#64748B) - Secondary text and borders

## 📱 Pages Overview

### Landing Page (`/`)
- Hero section with value proposition
- Feature highlights with animated elements
- Pricing tiers
- Call-to-action buttons leading to authentication

### Authentication (`/auth`)
- Tabbed interface for Sign In/Sign Up
- Form validation and error handling
- Automatic redirect to dashboard on success
- Modern design with glassmorphism effects

### Dashboard (`/dashboard`)
- Overview statistics and KPIs
- Recent alerts and detections
- Interactive chart visualizations
- Sidebar navigation with active states

### Profile Analysis (`/dashboard/analysis`)
- Detailed profile investigation interface
- Risk factor breakdown with confidence scores
- Trust score visualization
- Network connection mapping
- Content analysis and suspicious pattern detection

### Alerts (`/dashboard/alerts`)
- Real-time alert management system
- Priority-based sorting and filtering
- Bulk actions for alert handling
- Historical alert tracking

### Settings (`/dashboard/settings`)
- API key management
- Notification preferences
- Account settings
- Billing and subscription management

## 🔧 Key Features Implemented

- ✅ **Dark Theme**: Complete dark theme matching Aegis branding
- ✅ **Responsive Design**: Works on all device sizes
- ✅ **Authentication Flow**: Login/Signup with redirect to dashboard
- ✅ **Dashboard Layout**: Sidebar navigation with proper routing
- ✅ **Interactive Charts**: Using Recharts for data visualization
- ✅ **Component Library**: Full set of reusable UI components
- ✅ **Type Safety**: Complete TypeScript implementation
- ✅ **Modern CSS**: Tailwind with custom design system

## 📊 Data Flow

1. **Landing Page**: User views features and benefits
2. **Authentication**: User creates account or signs in
3. **Dashboard**: User sees overview of detection activity
4. **Analysis**: User drills down into specific profiles
5. **Alerts**: User manages notifications and responses
6. **Settings**: User configures preferences and API access

## 🎯 Future Enhancements

- [ ] Real-time WebSocket connections for live updates
- [ ] Advanced filtering and search capabilities
- [ ] Export functionality for reports and analytics
- [ ] Integration with major social media APIs
- [ ] Machine learning model training interface

## 📄 Notes

This is a frontend-only implementation with mock data. Backend detection logic can be added later and the UI can be wired to real API endpoints.

---

**Built with ❤️ by the Aegis team**
