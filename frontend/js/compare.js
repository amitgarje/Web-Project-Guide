/**
 * compare.js
 * Handles the logic for the comparison page.
 */

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('comparison-container');
    const list = getCompareList(); // defined in projects-render.js

    if (list.length !== 2) {
        container.innerHTML = `
            <div style="text-align:center; padding: 2rem;">
                <h3 style="color: var(--accent-warning);">Insufficient Projects Selected</h3>
                <p style="color: var(--text-secondary);">Please select exactly 2 projects to compare.</p>
                <a href="index.html" class="btn btn-primary" style="margin-top:1rem;">Go Back</a>
            </div>
        `;
        return;
    }

    if (typeof projectsData === 'undefined') {
        container.innerHTML = '<p class="error">Error loading project data.</p>';
        return;
    }

    // Find project objects
    const p1 = projectsData.find(p => p.id === list[0]);
    const p2 = projectsData.find(p => p.id === list[1]);

    if (!p1 || !p2) {
        container.innerHTML = '<p class="error">One or more selected projects could not be found.</p>';
        return;
    }

    // Build Table
    const html = `
        <table class="comparison-table">
            <thead>
                <tr>
                    <th>Feature</th>
                    <th style="font-size: 1.2rem; color: var(--accent-primary);">${p1.title}</th>
                    <th style="font-size: 1.2rem; color: var(--accent-success);">${p2.title}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th>Image</th>
                    <td><img src="${p1.image}" alt="${p1.title}" style="width:100%; border-radius:8px; max-height:150px; object-fit:cover;" onerror="this.onerror=null; this.src='assets/images/default.png'"></td>
                    <td><img src="${p2.image}" alt="${p2.title}" style="width:100%; border-radius:8px; max-height:150px; object-fit:cover;" onerror="this.onerror=null; this.src='assets/images/default.png'"></td>
                </tr>
                <tr>
                    <th>Description</th>
                    <td>${p1.shortDescription}</td>
                    <td>${p2.shortDescription}</td>
                </tr>
                <tr>
                    <th>Tech Stack</th>
                    <td>${p1.techStack.map(t => `<span style="background:rgba(255,255,255,0.1); padding:2px 6px; border-radius:4px; margin-right:4px; display:inline-block; margin-bottom:4px; font-size:0.85rem;">${t}</span>`).join('')}</td>
                    <td>${p2.techStack.map(t => `<span style="background:rgba(255,255,255,0.1); padding:2px 6px; border-radius:4px; margin-right:4px; display:inline-block; margin-bottom:4px; font-size:0.85rem;">${t}</span>`).join('')}</td>
                </tr>
                <tr>
                    <th>Estimated Time</th>
                    <td>${p1.estimatedDays} Days</td>
                    <td>${p2.estimatedDays} Days</td>
                </tr>
                <tr>
                    <th>Difficulty</th>
                    <td><span class="difficulty-badge difficulty-${p1.difficulty}">${p1.difficulty}</span></td>
                    <td><span class="difficulty-badge difficulty-${p2.difficulty}">${p2.difficulty}</span></td>
                </tr>
                <tr>
                    <th>Scope</th>
                    <td>${p1.scope}</td>
                    <td>${p2.scope}</td>
                </tr>
                <tr>
                    <th>Learning Value</th>
                    <td>${p1.learningValue}</td>
                    <td>${p2.learningValue}</td>
                </tr>
                <tr>
                    <th>Action</th>
                    <td><button class="btn-view" onclick="startProject('${p1.id}')">Start This Project</button></td>
                    <td><button class="btn-view" onclick="startProject('${p2.id}')">Start This Project</button></td>
                </tr>
            </tbody>
        </table>
    `;

    container.innerHTML = html;
});

function startProject(projectId) {
    if (typeof projectsData === 'undefined') {
        alert("Project data not loaded.");
        return;
    }
    const project = projectsData.find(p => p.id === projectId);
    if (project) {
        // Save as active activeProject for start-development.html
        localStorage.setItem('activeProject', JSON.stringify(project));
        // Legacy support
        localStorage.setItem('currentProjectId', project.id);

        window.location.href = 'start-development.html';
    } else {
        alert("Project not found.");
    }
}
