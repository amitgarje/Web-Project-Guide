# Walkthrough - Project Guidance Platform (Zen Logic Refactor)

## Overview
This platform has been refactored to prioritize **User Experience (UX)** and **Stability** for demo purposes. It operates in **Dual Mode**:
1.  **Demo Mode (Active)**: Fully offline, uses `localStorage` for all data. Zero backend dependency.
2.  **Live Mode**: Connects to a backend (Java/Python) if configured.

## Key Changes
### 1. Zen / Vertical Timeline UI (`start-development.html`)
- **Vertical Timeline**: Replaced the complex grid roadmap with a clean, single-column vertical timeline.
- **Scroll Animations**: As you scroll, roadmap items fade in.
- **Focus Mode**: "Current Focus" section highlights exactly what the student should do next.
- **One-at-a-time**: Locked stages are dimmed to reduce cognitive load.

### 2. Dashboard Gallery (`dashboard.html`)
- **Community Gallery**: Now displays "Completed" projects populated from local data, simulating a shared ecosystem.
- **Templates**: Users can pick from "Real World" templates to start.

### 3. Profile Page (`profile.html`)
- **Minimalist Design**: Cleaner layout with "About", "Stats", and "Ongoing Projects".
- **Local Persistence**: Bio, links, and profile photo are saved to your browser's local storage.

### 4. Stability (No Empty States)
-  **Seeding**: If you clear your cache, `ProjectPlatform` automatically seeds the app with template projects so it never looks broken.

## How to Demo
1.  **Open** `frontend/login.html` in your browser.
2.  **Login** with any email/password (or click "Login" as it auto-mocks auth).
3.  **Dashboard**: You will see "Available Projects". Click "Add New" or select one of the mock templates (if functionality connected).
4.  **Start Development**:
    -   Enter "Days Available" (e.g., 14).
    -   Click "Update".
    -   See the timeline generate.
    -   Click "Complete Stage" to advance.
    -   Observe the "Current Focus" updating.
5.  **Completion**:
    -   Finish all stages.
    -   Click "Mark as Completed".
    -   Check the **Dashboard** again: Your project will appear in the "Community Gallery".
    -   Check **Profile**: You will see a "Rocket" or "Builder" badge.

## Technical Notes
-   **`DEMO_MODE = true`** in `main.js` forces all `fetch` calls to use `ProjectPlatform` (localStorage wrapper).
-   **`ProjectPlatform`**: A single JS object acting as a local database.
-   **No server required**: The entire app runs from `file://` or a simple static server.
