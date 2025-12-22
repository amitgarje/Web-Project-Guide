# Project Guidance Platform

## 📚 Overview
A professional education and project-guidance platform for engineering students. This platform helps students discover real-world project ideas, hackathon problem statements, and choose the right technology stack.

## 🎯 Target Users
- Engineering students
- Hackathon participants
- Beginners confused about project selection
- Students preparing for viva & interviews

## ✨ Step 1 Features (Current Implementation)
- **Public Home Page**: Landing page with project showcase
- **Authentication UI**: Sign-up and Login pages with frontend validation
- **Post-Login Dashboard**: Projects overview with comparison feature (UI only)

## 🛠️ Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, Bootstrap 5
- **Backend**: Java Servlets (coming in future steps)
- **Database**: MySQL (coming in future steps)

## 🚀 How to Run
1. Navigate to `frontend/` directory
2. Open `index.html` in your web browser
3. Click "Get Started" to sign up or "Login" to access existing account

## 📁 Project Structure
```
project-guidance-platform/
│
├── frontend/
│   ├── index.html          # Home Page
│   ├── login.html          # Login Page
│   ├── signup.html         # Sign-Up Page
│   ├── dashboard.html      # Post-Login Dashboard (UI only)
│   │
│   ├── css/
│   │   ├── style.css       # Global styles
│   │   ├── auth.css        # Authentication pages
│   │   └── dashboard.css   # Dashboard styles
│   │
│   ├── js/
│   │   ├── main.js         # Home page interactions
│   │   ├── auth.js         # Auth validation & mock logic
│   │   └── dashboard.js    # Dashboard interactions
│   │
│   └── assets/
│       ├── images/
│       └── icons/
│
├── backend/
│   ├── src/                # Java Servlets (future)
│   └── web.xml             # Deployment descriptor (future)
│
├── database/
│   └── schema.sql          # Database schema (future)
│
└── README.md
```

## 🎨 Design Theme
- **Base**: White background
- **Accent Colors**:
  - Blue → Trust & Education
  - Violet → Innovation
  - Green → Growth & Progress

## 🔐 Mock Authentication
Currently, authentication is implemented using localStorage for demo purposes:
- Sign up creates a user entry in browser storage
- Login validates against stored credentials
- No backend integration in Step 1

## 📋 Next Steps
- Step 2: Backend integration with Java Servlets
- Step 3: MySQL database connection
- Step 4: Full authentication flow with sessions
- Step 5: Project details and recommendation system

## 👨‍💻 Development Notes
- Code is commented for beginners
- Structure is ready for Angular/React integration if needed
- All validation is client-side (frontend only)
- Responsive design for mobile and desktop

---
**Version**: Step 1 - Frontend UI Only  
**Last Updated**: December 2025
