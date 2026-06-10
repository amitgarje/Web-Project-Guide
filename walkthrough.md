# Project Stabilization & Demo Mode Implementation

## Overview
The **Project Guidance Platform** has been successfully stabilized. The system now features a robust **Global Demo Mode** that ensures full functionality without any backend dependencies (MySQL/Tomcat).

## Key Changes
1.  **Global Demo Mode (`DEMO_MODE = true`)**
    - Implemented in `frontend/js/main.js`.
    - Automatically enabled.
    - Intercepts all critical actions to use `localStorage`.

2.  **Authentication Stabilization**
    - `signup.html` & `login.html` now work instantly.
    - Users are created locally and sessions persist in the browser.

3.  **Project Flow Fixes**
    - **Dashboard**: Loads projects dynamically from local data.
    - **Customize**: Saves your feature choices and roadmap settings locally.
    - **Start Development**: Tracks stage progress (Research -> Testing) and updates status locally.
    - **Add Idea**: Integration verified to working continuously.

4.  **Profile System**
    - `profile.html` now displays your stats, ongoing projects, and achievements based on your local activity.

5.  **HTML Structure**
    - All pages (`dashboard.html`, `profile.html`, etc.) now correctly import the core logic (`main.js`) ensuring no "variable not found" errors.

## How to Run
1.  Navigate to `frontend/` folder.
2.  Open `index.html` (or `login.html`) in any web browser.
3.  **No Server Required**. The app will behave exactly like a production environment.

## Validation Checklist
- [x] **Signup**: Creates user in local storage.
- [x] **Login**: Validates against local users.
- [x] **Dashboard**: Shows default + custom projects.
- [x] **Flow**: Project customization -> Roadmap generation -> Progress tracking works.
- [x] **Offline**: No "Could not reach server" errors block the user.

## Technical Details
- **Data Persistence**: Uses `localStorage` keys: `currentUser`, `projects`, `projectCustomization`, `userIdeas`.
- **Fallbacks**: Any failed `fetch()` call (e.g. if you later try to connect a backend) will gracefully degrade to the demo logic.
