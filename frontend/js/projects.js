const projectsData = [
    {
        id: "p1",
        title: "E-Commerce Platform",
        shortDescription: "A full-featured online store with cart, checkout, and admin dashboard.",
        techStack: ["React", "Node.js", "MongoDB", "Stripe"],
        estimatedDays: 14,
        difficulty: "Advanced",
        scope: "Large",
        learningValue: "High. Covers full stack CRUD, auth, payments, state management.",
        image: "assets/images/Gemini_Generated_Image_6ddvo56ddvo56ddv.png"

    },
    {
        id: "p2",
        title: "Task Management App",
        shortDescription: "Drag-and-drop Kanban board for managing personal or team tasks.",
        techStack: ["Vue.js", "Firebase", "Tailwind CSS"],
        estimatedDays: 7,
        difficulty: "Intermediate",
        scope: "Medium",
        learningValue: "Good for learning reactive UI, realtime DB, drag-and-drop API.",
        image: "assets/images/Gemini_Generated_Image_chhn4ichhn4ichhn.png"
    },
    {
        id: "p3",
        title: "Weather Dashboard",
        shortDescription: "Real-time weather forecast app using external APIs.",
        techStack: ["JavaScript", "HTML/CSS", "OpenWeatherMap API"],
        estimatedDays: 3,
        difficulty: "Beginner",
        scope: "Small",
        learningValue: "Great for API handling, asynchronous JS, DOM manipulation.",
        image: "assets/images/Gemini_Generated_Image_9meypv9meypv9mey.png"
    },
    {
        id: "p4",
        title: "Social Media Feed",
        shortDescription: "Infinite scroll feed with like/comment functionality.",
        techStack: ["React", "GraphQL", "PostgreSQL"],
        estimatedDays: 10,
        difficulty: "Advanced",
        scope: "Large",
        learningValue: "Complex state, infinite scroll optimization, backend schema design.",
        image: "assets/images/Gemini_Generated_Image_702rdi702rdi702r.png"
    },
    {
        id: "p5",
        title: "Portfolio Website",
        shortDescription: "Personal showcase site with blog and contact form.",
        techStack: ["Gatsby", "Netlify CMS", "Styled Components"],
        estimatedDays: 5,
        difficulty: "Beginner",
        scope: "Small",
        learningValue: "SEO, static site generation, responsive design.",
        image: "assets/images/Gemini_Generated_Image_o00okjo00okjo00o.png"
    },
    {
        id: "p6",
        title: "Hospital Management",
        shortDescription: "Manage patients, appointments, and doctors.",
        techStack: ["Java", "Spring Boot", "MySQL"],
        estimatedDays: 12,
        difficulty: "Advanced",
        scope: "Large",
        learningValue: "Enterprise application structure, relational database design.",
        image: "assets/images/Gemini_Generated_Image_j1xsi9j1xsi9j1xs.png"
    },
    {
        id: "p7",
        title: "Expense Tracker",
        shortDescription: "Track daily expenses with charts and data visualization.",
        techStack: ["JavaScript", "Chart.js", "LocalStorage"],
        estimatedDays: 4,
        difficulty: "Beginner",
        scope: "Small",
        learningValue: "Data visualization, LocalStorage, array manipulation.",
        image: "assets/images/Gemini_Generated_Image_sz6clasz6clasz6c.png"
    },
    {
        id: "p8",
        title: "Movie Search App",
        shortDescription: "Search movies and view details using OMDB API.",
        techStack: ["React", "Bootstrap", "OMDB API"],
        estimatedDays: 5,
        difficulty: "Beginner",
        scope: "Small",
        learningValue: "Component lifecycle, search logic, API integration.",
        image: "assets/images/Gemini_Generated_Image_kwd1cikwd1cikwd1.png"
    }
];

// Determine environment (Node.js vs Browser)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = projectsData;
} else {
    window.projectsData = projectsData;
}
r