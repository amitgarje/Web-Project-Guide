// main.js - CORE INFRASTRUCTURE (Dark Mode & Timer Support)

const DEMO_MODE = true; // FORCE OFFLINE MODE

/**
 * Global Timer System
 * Handles the countdown for the active project.
 */
const GlobalTimer = {
    start: function (days) {
        if (!days) return;
        const now = new Date();
        const endTime = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
        localStorage.setItem('project_deadline', endTime.toISOString());
        this.updateAll();
    },

    stop: function () {
        localStorage.removeItem('project_deadline');
        this.updateAll();
    },

    getRemaining: function () {
        const deadlineStr = localStorage.getItem('project_deadline');
        if (!deadlineStr) return null;

        const deadline = new Date(deadlineStr);
        const now = new Date();
        const diff = deadline - now;

        if (diff <= 0) {
            return { expired: true, text: "00d 00h 00m" };
        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        return {
            expired: false,
            text: `${d}d ${h}h ${m}m`,
            days: d,
            hours: h,
            minutes: m
        };
    },

    updateAll: function () {
        // Updates any element with class 'global-timer-display'
        const data = this.getRemaining();
        const elements = document.querySelectorAll('.global-timer-display');

        elements.forEach(el => {
            if (!data) {
                el.textContent = "-- : -- : --";
                el.classList.add('timer-hidden');
            } else {
                el.textContent = data.text;
                el.classList.remove('timer-hidden');
                if (data.expired) el.classList.add('timer-expired');
            }
        });
    }
};

// Start Timer Loop
setInterval(() => GlobalTimer.updateAll(), 60000); // Update every minute

/**
 * Project Platform - Demo Data Manager
 */
const ProjectPlatform = {
    // Seed Data for "Templates"
    seedProjects: [
        {
            id: 1,
            title: "Smart Garden IoT",
            description: "Automated plant watering system using Arduino/ESP32 sensor data.",
            difficulty: "Intermediate",
            tags: ["IoT", "Hardware", "C++"],
            status: "Template"
        },
        {
            id: 2,
            title: "Task Master Pro",
            description: "Productivity app with Kanban board and daily planner features.",
            difficulty: "Beginner",
            tags: ["Web", "React", "Productivity"],
            status: "Template"
        },
        {
            id: 3,
            title: "E-Commerce Dashboard",
            description: "Admin panel for managing products, orders, and customer analytics.",
            difficulty: "Advanced",
            tags: ["Web", "B2B", "Analytics"],
            status: "Template"
        }
    ],

    saveUser: (user) => {
        if (!user) return;
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Also save to a "users" collection if we were fully rigorous, but simple is fine.
    },

    getUser: () => {
        try {
            return JSON.parse(localStorage.getItem('currentUser'));
        } catch (e) { return null; }
    },

    logout: () => {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentProjectId');
        // We might keep the timer or progress? Let's keep for now unless explicit reset.
        window.location.href = 'index.html';
    },

    getProjects: () => {
        // Return Templates + any saved custom projects
        try {
            const saved = JSON.parse(localStorage.getItem('all_projects') || '[]');
            // Merge with seeds if not present
            // Simple approach: Always return seeds + saved unique ones
            return [...ProjectPlatform.seedProjects, ...saved];
        } catch (e) {
            return ProjectPlatform.seedProjects;
        }
    },

    getProject: (id) => {
        const all = ProjectPlatform.getProjects();
        return all.find(p => String(p.id) === String(id));
    },

    saveProject: (project) => {
        // Ensure we save to the 'all_projects' list (excluding templates if we don't want to dupe)
        // For simplicity, we'll store modified project states in a 'project_states' map or just 'all_projects'
        // Let's use 'all_projects' as the master of mutable user projects.

        let saved = [];
        try { saved = JSON.parse(localStorage.getItem('all_projects') || '[]'); } catch (e) { }

        const idx = saved.findIndex(p => String(p.id) === String(project.id));
        if (idx >= 0) {
            saved[idx] = project;
        } else {
            saved.push(project);
        }
        localStorage.setItem('all_projects', JSON.stringify(saved));
    },

    requireAuth: () => {
        const user = ProjectPlatform.getUser();
        if (!user) {
            window.location.href = 'login.html';
        }
        return user;
    }
};

// Global UI Init
document.addEventListener('DOMContentLoaded', () => {
    // 1. Check Timer
    GlobalTimer.updateAll();

    // 2. Auth State UI
    const user = ProjectPlatform.getUser();
    const authLinks = document.querySelectorAll('.auth-link');
    const guestLinks = document.querySelectorAll('.guest-link');

    if (user) {
        authLinks.forEach(el => el.classList.remove('hidden'));
        guestLinks.forEach(el => el.classList.add('hidden'));
    } else {
        authLinks.forEach(el => el.classList.add('hidden'));
        guestLinks.forEach(el => el.classList.remove('hidden'));
    }
});
