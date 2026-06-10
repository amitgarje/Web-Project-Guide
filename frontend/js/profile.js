// profile.js
// ---------------------
// Fetches profile information from the backend and renders:
// - basic profile (bio, links)
// - ongoing and completed projects (with simple progress)
// - achievements
// - community gallery of public completed projects

(function () {
  function fetchProfile() {
    if (typeof DEMO_MODE !== 'undefined' && DEMO_MODE) {
      // Mock profile data from localStorage
      const user = ProjectPlatform.getUser();
      if (!user) {
        window.location.href = 'login.html';
        return Promise.resolve(null);
      }

      // Get user's projects
      const allProjects = ProjectPlatform.getProjects();
      // Since we don't strictly associate projects to users in the simple array (unless we added 'owner' field),
      // we will just filter projects that have status 'Ongoing' or 'Completed' if we want to be strict,
      // or just ALL projects for the demo purpose if simpler.
      // However, let's look for "status" field we added in start-development.js

      // Actually, ProjectPlatform.getProjects returns the global list. 
      // In a real app we'd filter by user ID. For this demo, we can assume this browser user owns these changes.
      const ongoing = allProjects.filter(p => p.status === 'Ongoing' || p.status === 'Not Started' && p.progress > 0);
      const completed = allProjects.filter(p => p.status === 'Completed');

      const mockProfile = {
        success: true,
        profile: {
          name: user.fullName || 'Student',
          email: user.email,
          bio: user.bio || 'Passionate developer ready to build.',
          linkedinUrl: user.linkedinUrl || '',
          profilePhotoUrl: user.profilePhotoUrl || ''
        },
        ongoingProjects: ongoing.map(p => ({
          id: p.id,
          title: p.title,
          technology: p.technology,
          status: p.status || 'Ongoing',
          completionPercent: p.progress || 0,
          remainingDays: p.days || 14
        })),
        completedProjects: completed.map(p => ({
          id: p.id,
          title: p.title,
          technology: p.technology,
          status: 'Completed',
          completionPercent: 100
        })),
        achievements: completed.length > 0 ? [{ title: 'First Project!', description: 'Completed a full project cycle.' }] : []
      };

      return Promise.resolve(mockProfile);
    }

    return fetch('/profile')
      .then(function (res) {
        if (res.status === 401) {
          // Not logged in
          window.location.href = 'login.html';
          return null;
        }
        return res.json();
      })
      .catch(function () {
        // Fallback for demo
        console.warn('Backend unreachable (profile), falling back.');
        if (typeof DEMO_MODE !== 'undefined' && DEMO_MODE) {
          return fetchProfile(); // Recurse into demo logic
        }
        return null;
      });
  }

  // ... (render functions unchanged) ...

  function attachProfileFormHandlers() {
    const form = document.getElementById('profileForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const bio = document.getElementById('bio')?.value || '';
      const linkedin = document.getElementById('linkedinUrl')?.value || '';
      const photo = document.getElementById('profilePhotoUrl')?.value || '';
      const messages = document.getElementById('profileMessages');

      if (typeof DEMO_MODE !== 'undefined' && DEMO_MODE) {
        const user = ProjectPlatform.getUser();
        if (user) {
          user.bio = bio;
          user.linkedinUrl = linkedin;
          user.profilePhotoUrl = photo;
          ProjectPlatform.saveUser(user);

          if (messages) {
            messages.innerHTML = '<div class="alert-success-profile">Profile updated (Local Storage).</div>';
            setTimeout(() => messages.innerHTML = '', 3000);
          }
          // Update header immediately
          renderProfileHeader(user);
        }
        return;
      }

      const payload = new URLSearchParams();
      payload.append('bio', bio);
      payload.append('linkedinUrl', linkedin);
      payload.append('profilePhotoUrl', photo);

      fetch('/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      })
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          if (!messages) return;
          messages.innerHTML = '';
          const div = document.createElement('div');
          div.className = data.success
            ? 'alert-success-profile'
            : 'alert-error-profile';
          div.textContent = data.message || (data.success ? 'Saved.' : 'Could not save profile.');
          messages.appendChild(div);
        })
        .catch(function () {
          if (!messages) return;
          messages.innerHTML = '';
          const div = document.createElement('div');
          div.className = 'alert-error-profile';
          div.textContent = 'Network error while saving profile.';
          messages.appendChild(div);
        });
    });
  }

  function renderProjects(projects) {
    const ongoingContainer = document.getElementById('ongoingProjects');
    if (!ongoingContainer) return;

    ongoingContainer.innerHTML = '';

    // Filter: Only projects that are NOT completed
    const ongoing = projects.filter(p => p.status !== 'Completed');
    const completed = projects.filter(p => p.status === 'Completed');

    // Update Stats
    const statStarted = document.getElementById('statStarted');
    const statCompleted = document.getElementById('statCompleted');
    if (statStarted) statStarted.textContent = projects.length; // Or active + completed
    if (statCompleted) statCompleted.textContent = completed.length;

    if (ongoing.length === 0) {
      ongoingContainer.innerHTML = '<p class="text-muted">No ongoing projects. <a href="dashboard.html">Start one!</a></p>';
      return;
    }

    ongoing.forEach(p => {
      const div = document.createElement('div');
      div.className = 'project-item';

      const progress = p.progress || 0;

      div.innerHTML = `
            <div class="project-header-line">
                <span class="project-title">${p.title || 'Untitled Project'}</span>
                <span class="project-meta">${p.technology || 'Web'}</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div class="project-footer">
                <span>${progress}% Complete</span>
                <a href="start-development.html" onclick="selectProject(${p.id})" style="color: #2563eb; text-decoration: none; font-weight: 600;">Continue →</a>
            </div>
        `;
      ongoingContainer.appendChild(div);
    });

    // Render Achievements (just based on completed projects for now)
    renderAchievements(completed);
  }

  // Make selectProject global so onclick works
  window.selectProject = function (id) {
    localStorage.setItem('currentProjectId', id);
  };

  function renderAchievements(completedProjects) {
    const container = document.getElementById('achievements');
    if (!container) return;
    container.innerHTML = '';

    if (completedProjects.length === 0) {
      container.innerHTML = '<p class="text-muted">Finish a project to earn your first badge!</p>';
      return;
    }

    // 1 Project Badge
    if (completedProjects.length >= 1) {
      const badge = document.createElement('div');
      badge.className = 'achievement-item';
      badge.innerHTML = `
            <h3>🚀 Igniter</h3>
            <p>Completed your first project.</p>
        `;
      container.appendChild(badge);
    }

    // 3 Projects Badge
    if (completedProjects.length >= 3) {
      const badge = document.createElement('div');
      badge.className = 'achievement-item';
      badge.innerHTML = `
            <h3>🔥 Builder</h3>
            <p>Shipped 3+ projects.</p>
        `;
      container.appendChild(badge);
    }
  }

  function attachLogout() {
    const btn = document.getElementById('logoutFromProfile');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (typeof ProjectPlatform !== 'undefined') {
        ProjectPlatform.logout();
        return;
      }
      try {
        const payload = new URLSearchParams();
        payload.append('action', 'logout');
        fetch('/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload.toString(),
        }).catch(function () { });
      } catch (e) { }
      localStorage.removeItem('currentUser');
      window.location.href = 'index.html';
    });
  }

  // Community Projects moved to Dashboard, so we remove that logic here.

  document.addEventListener('DOMContentLoaded', function () {
    attachProfileFormHandlers();
    attachLogout();

    fetchProfile().then(function (data) {
      if (!data || !data.success) {
        return;
      }
      renderProfileHeader(data.profile);

      if (project && typeof project.id === 'number') {
        localStorage.setItem('currentProjectId', String(project.id));
        window.location.href = 'start-development.html';
      }
    },
      });

  renderProjects(data.completedProjects || [], 'completedProjects', {
    emptyText: 'No completed projects yet. Mark a project as completed from the Start Development page.',
    showActions: false,
  });

  renderAchievements(data.achievements || []);
});

loadCommunityProjects();
  });
}) ();
