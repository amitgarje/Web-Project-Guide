// start-development.js - Logic for Vertical Timeline & Progress

document.addEventListener('DOMContentLoaded', () => {
  initTimeline();
});

function initTimeline() {
  // Priority: 'activeProject' object > 'currentProjectId' string
  let activeProject = null;
  const activeProjectStr = localStorage.getItem('activeProject');

  if (activeProjectStr) {
    try {
      activeProject = JSON.parse(activeProjectStr);
    } catch (e) {
      console.error("Invalid activeProject data");
    }
  }

  const legacyId = localStorage.getItem('currentProjectId');

  // If no project at all, go back to dashboard
  if (!activeProject && !legacyId) {
    window.location.href = 'dashboard.html';
    return;
  }

  // Determine working ID
  const projectId = activeProject ? activeProject.id : legacyId;

  if (!projectId) {
    window.location.href = 'dashboard.html';
    return;
  }

  // Check if we have timeline data for this specific project
  const projectKey = `project_data_${projectId}`;
  let projectData = JSON.parse(localStorage.getItem(projectKey));

  if (!projectData || !projectData.timeline) {
    // If we have activeProject data, we can AUTO-INITIALIZE the roadmap!
    if (activeProject) {
      console.log("Auto-initializing roadmap for:", activeProject.title);

      // Critical Fix: Persist this project to the User's "My Projects" list
      if (typeof ProjectPlatform !== 'undefined') {
        ProjectPlatform.saveProject(activeProject);
      }

      createRoadmap(projectId, activeProject.estimatedDays || 14);
      return; // createRoadmap reloads the page
    }

    // Fallback to manual setup if we don't have metadata (Legacy flow)
    document.getElementById('setupBlock').classList.remove('hidden');
    document.getElementById('timelineItems').innerHTML = '';
    document.getElementById('focusHero').classList.add('hidden');

    // Setup Handler
    document.getElementById('generateBtn').addEventListener('click', () => {
      const days = parseInt(document.getElementById('daysInput').value) || 14;
      createRoadmap(projectId, days);
    });
  } else {
    // Render Timeline
    document.getElementById('setupBlock').classList.add('hidden');
    document.getElementById('focusHero').classList.remove('hidden');

    // Update header if possible
    // Update header if possible
    if (activeProject) {
      const titleEl = document.getElementById('projectTitleDisplay');
      const descEl = document.getElementById('projectDescDisplay');
      if (titleEl) titleEl.textContent = activeProject.title;
      if (descEl) descEl.textContent = activeProject.shortDescription;
    }

    renderTimeline(projectData);
  }
}

function createRoadmap(projectId, days) {
  // Generate simple stages based on days
  const stages = [
    { id: 1, title: 'Understand The Problem', desc: 'Define core features and user flow.', status: 'active' },
    { id: 2, title: 'Architecture Design', desc: 'Draw ER diagrams and flowcharts.', status: 'locked' },
    { id: 3, title: 'Frontend Setup', desc: 'Initialize project, responsive grid, and basic UI.', status: 'locked' },
    { id: 4, title: 'Backend API Logic', desc: 'Setup server routes and simple controllers.', status: 'locked' },
    { id: 5, title: 'Database Integration', desc: 'Connect to database and run migrations.', status: 'locked' },
    { id: 6, title: 'Final Testing & Deployment', desc: 'Fix bugs and prepare for demo.', status: 'locked' }
  ];

  const data = {
    id: projectId, // store ID inside data too
    timeline: stages,
    totalDays: days,
    startDate: new Date().toISOString()
  };

  localStorage.setItem(`project_data_${projectId}`, JSON.stringify(data));

  // Start Global Timer
  if (window.GlobalTimer) {
    GlobalTimer.start(days);
  }

  // Refresh to render
  location.reload();
}

function renderTimeline(data) {
  const container = document.getElementById('timelineItems');
  container.innerHTML = '';

  const stages = data.timeline;
  let currentStage = stages.find(s => s.status === 'active') || stages[stages.length - 1]; // Fallback to last if all done

  // Update Focus Hero
  updateFocusHero(currentStage);

  stages.forEach((stage, index) => {
    const isCompleted = stage.status === 'completed';
    const isActive = stage.status === 'active';

    const div = document.createElement('div');
    div.className = `timeline-item ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`;

    div.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="card-dark" style="padding: 1.5rem;">
                <h3 style="color: ${isActive ? 'var(--accent-primary)' : 'var(--text-primary)'}; margin-bottom: 0.5rem;">${index + 1}. ${stage.title}</h3>
                <p style="color: var(--text-secondary);">${stage.desc}</p>
                ${isCompleted ? '<span style="color: var(--accent-success); font-weight: bold; font-size: 0.8rem;">✓ COMPLETED</span>' : ''}
            </div>
        `;
    container.appendChild(div);
  });
}

function updateFocusHero(stage) {
  const titleEl = document.getElementById('focusTitle');
  const descEl = document.getElementById('focusDesc');
  const btn = document.getElementById('focusActionBtn');

  if (!stage || stage.status === 'completed') {
    // All done
    titleEl.textContent = "Project Completed!";
    descEl.textContent = "You have finished all stages. Great job!";
    btn.textContent = "Return to Dashboard";
    btn.onclick = () => {
      // Mark project as completed in "ProjectPlatform" list for Gallery
      markProjectAsGlobalComplete();
      window.location.href = 'dashboard.html';
    };
    return;
  }

  titleEl.textContent = stage.title;
  descEl.textContent = stage.desc;

  btn.textContent = "Mark Stage Complete";
  btn.onclick = () => {
    completeStage(stage.id);
  };
}

function completeStage(stageId) {
  const projectId = localStorage.getItem('currentProjectId');
  const projectKey = `project_data_${projectId}`;
  let data = JSON.parse(localStorage.getItem(projectKey));

  // Update statuses
  const currentIdx = data.timeline.findIndex(s => s.id === stageId);
  if (currentIdx === -1) return;

  // QUIZ LOCK SYSTEM
  const userConfirm = confirm("Wait! Have you truly completed all tasks in this stage?\n\n1. Did you verify your code?\n2. Did you test the features?\n\nClick OK to proceed to the next stage.");

  if (!userConfirm) return;

  data.timeline[currentIdx].status = 'completed';

  // Activate next
  if (currentIdx + 1 < data.timeline.length) {
    data.timeline[currentIdx + 1].status = 'active';
  }

  localStorage.setItem(projectKey, JSON.stringify(data));

  // CHECK FOR GITHUB ALERT
  // If just finished Frontend (id 3) or Backend (id 4)
  if (stageId === 3 || stageId === 4) {
    showGitHubAlert(() => {
      location.reload();
    });
  } else {
    location.reload();
  }
}

function showGitHubAlert(callback) {
  // Custom alert overlay
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.background = 'rgba(0,0,0,0.85)';
  overlay.style.zIndex = '9999';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';

  overlay.innerHTML = `
        <div class="card-dark fade-in" style="max-width: 400px; text-align: center; border: 1px solid var(--accent-success);">
            <div style="font-size: 3rem; margin-bottom: 1rem;">✅</div>
            <h2 style="margin-bottom: 1rem;">Great Progress!</h2>
            <p style="margin-bottom: 2rem; color: var(--text-secondary);">
                Before moving to the next stage, make sure to <strong>push your code to GitHub</strong>.
                This is crucial for your portfolio.
            </p>
            <button id="ghAlertBtn" class="btn btn-primary">I have Pushed my Code</button>
        </div>
    `;

  document.body.appendChild(overlay);

  document.getElementById('ghAlertBtn').addEventListener('click', () => {
    document.body.removeChild(overlay);
    if (callback) callback();
  });
}

function markProjectAsGlobalComplete() {
  const projectId = localStorage.getItem('currentProjectId');
  const project = ProjectPlatform.getProject(projectId);
  if (project) {
    project.status = 'Completed';
    project.progress = 100;
    ProjectPlatform.saveProject(project);
  }
}
