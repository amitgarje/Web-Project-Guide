/**
 * projects-render.js
 * Handles rendering of project cards and managing the "Compare" state.
 */

const MAX_COMPARE_COUNT = 2;
const COMPARE_STORAGE_KEY = 'solohack_compare_list';

// Load selected projects from localStorage
function getCompareList() {
    const list = localStorage.getItem(COMPARE_STORAGE_KEY);
    return list ? JSON.parse(list) : [];
}

// Save to localStorage
function saveCompareList(list) {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(list));
    updateCompareWidget();
    renderCompareState(); // Updates checkboxes
}

/**
 * Toggle a project for comparison
 */
function toggleCompare(projectId) {
    let list = getCompareList();
    const index = list.indexOf(projectId);

    if (index > -1) {
        // Remove if already in list
        list.splice(index, 1);
    } else {
        // Add if not in list
        if (list.length >= MAX_COMPARE_COUNT) {
            alert(`You can only compare up to ${MAX_COMPARE_COUNT} projects.`);
            return;
        }
        list.push(projectId);
    }
    saveCompareList(list);
}

/**
 * Update the floating compare widget UI
 */
function updateCompareWidget() {
    let widget = document.getElementById('compare-widget');
    if (!widget) {
        // Create widget if it doesn't exist
        widget = document.createElement('div');
        widget.id = 'compare-widget';
        widget.innerHTML = `
            <span class="compare-count">0 Projects Selected</span>
            <button class="btn-compare-now" onclick="goToComparePage()">Compare Projects</button>
            <button class="btn-clear-compare" onclick="clearCompareList()">Clear</button>
        `;
        document.body.appendChild(widget);
    }

    const list = getCompareList();
    const countSpan = widget.querySelector('.compare-count');
    const compareBtn = widget.querySelector('.btn-compare-now');

    countSpan.textContent = `${list.length} Project${list.length !== 1 ? 's' : ''} Selected`;

    // Logic: Enable button only if exactly 2 are selected ??
    // User Requirement: "Enable 'Compare Projects' button only when 2 selected"
    if (list.length === 2) {
        compareBtn.disabled = false;
        compareBtn.style.opacity = '1';
        compareBtn.style.cursor = 'pointer';
    } else {
        compareBtn.disabled = true;
        compareBtn.style.opacity = '0.5';
        compareBtn.style.cursor = 'not-allowed';
    }

    if (list.length > 0) {
        widget.classList.add('visible');
    } else {
        widget.classList.remove('visible');
    }
}

function clearCompareList() {
    saveCompareList([]);
}

function goToComparePage() {
    const list = getCompareList();
    if (list.length === 2) {
        window.location.href = 'compare.html';
    }
}

/**
 * Refreshes checkbox states based on current selection
 */
function renderCompareState() {
    const list = getCompareList();
    const checkboxes = document.querySelectorAll('.compare-checkbox');
    checkboxes.forEach(cb => {
        const pid = cb.dataset.id;
        cb.checked = list.includes(pid);
    });
}

/**
 * Renders all projects into the container
 */
function renderProjects(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (typeof projectsData === 'undefined') {
        console.error('projectsData is missing. Make sure projects.js is loaded.');
        return;
    }

    container.innerHTML = '';

    projectsData.forEach(p => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.title}" class="project-image" onerror="this.onerror=null; this.src='assets/images/default.png'">
            <div class="project-content">
                <div class="project-meta">
                    <span class="difficulty-badge difficulty-${p.difficulty}">${p.difficulty}</span>
                    <span><i class="fas fa-clock"></i> ${p.estimatedDays} Days</span>
                </div>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.shortDescription}</p>
                
                <div class="project-actions">
                    <label class="compare-toggle">
                        <input type="checkbox" class="compare-checkbox" data-id="${p.id}" onchange="toggleCompare('${p.id}')">
                        Compare
                    </label>
                    <button class="btn-view" onclick="viewProject('${p.id}')">View Project</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    updateCompareWidget();
    renderCompareState();
}

function viewProject(projectId) {
    if (typeof projectsData === 'undefined') {
        alert("System Error: Project data not loaded.");
        return;
    }
    const project = projectsData.find(p => p.id === projectId);
    if (project) {
        localStorage.setItem('selectedProject', JSON.stringify(project));
        window.location.href = 'about-project.html';
    } else {
        alert("Project not found.");
    }
}

// Initial check on load (to ensure widget appears if items are in storage)
document.addEventListener('DOMContentLoaded', () => {
    updateCompareWidget();
});
