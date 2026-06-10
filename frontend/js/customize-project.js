// customize-project.js
// ---------------------
// Handles the feature customization step between
// "About Project" and "Start Development".
//
// Responsibilities:
// - Load last selected project from localStorage
// - Allow student to choose default features OR custom features
// - Save customization state to localStorage
// - Send minimal project record + features to backend /projects servlet
// - Redirect to start-development.html with projectId

(function () {
  function getSelectedProject() {
    try {
      const raw = localStorage.getItem('selectedProject');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function renderSummary(project) {
    const titleEl = document.getElementById('selectedProjectTitle');
    const descEl = document.getElementById('selectedProjectDesc');
    const metaEl = document.getElementById('selectedProjectMeta');

    if (!project || !titleEl || !descEl || !metaEl) return;

    titleEl.textContent = project.title || 'Untitled project';
    descEl.textContent =
      project.problemDescription ||
      project.problemExplanation ||
      'No detailed problem description was provided yet.';

    var metaParts = [];
    if (project.source === 'custom') {
      metaParts.push('Custom idea created by you');
    } else {
      metaParts.push('Selected from recommended ideas');
    }
    metaParts.push('This step converts your idea into clear, buildable features.');
    metaEl.textContent = metaParts.join(' • ');
  }

  function collectDefaultFeatures() {
    const container = document.getElementById('defaultFeatureList');
    if (!container) return [];
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    const list = [];
    checkboxes.forEach((cb) => {
      if (cb.checked) {
        list.push(cb.value);
      }
    });
    return list;
  }

  function collectCustomFeatures() {
    const list = [];
    const ul = document.getElementById('customFeatureList');
    if (!ul) return list;
    ul.querySelectorAll('li span').forEach((span) => {
      const text = span.textContent.trim();
      if (text) list.push(text);
    });
    return list;
  }

  function saveCustomizationLocally(projectId) {
    const project = getSelectedProject();
    const technology = document.getElementById('technology')?.value || 'Web';
    const daysRough = parseInt(
      document.getElementById('daysRough')?.value || '14',
      10
    );
    const sharePublic = document.getElementById('sharePublic')?.checked || false;

    const mode = document.querySelector(
      'input[name="featureMode"]:checked'
    )?.value;

    const customization = {
      projectId: projectId || null,
      source: project?.source || 'existing',
      title: project?.title || 'Untitled project',
      problemDescription:
        project?.problemDescription || project?.problemExplanation || '',
      featureMode: mode || 'default',
      defaultFeatures: collectDefaultFeatures(),
      customFeatures: collectCustomFeatures(),
      technology,
      roughDays: daysRough,
      sharePublic,
      savedAt: new Date().toISOString(),
    };

    localStorage.setItem('projectCustomization', JSON.stringify(customization));
    if (projectId) {
      localStorage.setItem('currentProjectId', String(projectId));
    }
  }

  function attachFeatureHandlers() {
    const customInput = document.getElementById('customFeatureInput');
    const addBtn = document.getElementById('addFeatureBtn');
    const ul = document.getElementById('customFeatureList');

    if (!customInput || !addBtn || !ul) return;

    addBtn.addEventListener('click', function () {
      const value = customInput.value.trim();
      if (!value) return;
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = value;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'Remove';
      btn.addEventListener('click', function () {
        ul.removeChild(li);
      });
      li.appendChild(span);
      li.appendChild(btn);
      ul.appendChild(li);
      customInput.value = '';
    });
  }

  function attachModeToggle() {
    const radios = document.querySelectorAll('input[name="featureMode"]');
    const defaultBlock = document.getElementById('defaultFeaturesBlock');
    const customBlock = document.getElementById('customFeaturesBlock');
    if (!radios.length || !defaultBlock || !customBlock) return;

    function updateVisibility() {
      const selected = document.querySelector(
        'input[name="featureMode"]:checked'
      )?.value;
      if (selected === 'custom') {
        customBlock.style.opacity = '1';
        customBlock.style.pointerEvents = 'auto';
        defaultBlock.style.opacity = '0.4';
        defaultBlock.style.pointerEvents = 'none';
      } else {
        defaultBlock.style.opacity = '1';
        defaultBlock.style.pointerEvents = 'auto';
        customBlock.style.opacity = '1';
        customBlock.style.pointerEvents = 'auto';
      }
    }

    radios.forEach((r) => r.addEventListener('change', updateVisibility));
    updateVisibility();
  }

  function showInlineMessage(kind, text) {
    let container = document.getElementById('customizeMessages');
    if (!container) {
      container = document.createElement('div');
      container.id = 'customizeMessages';
      const card = document.querySelector('.customize-card');
      if (card) {
        card.insertBefore(container, card.firstChild);
      }
    }
    container.innerHTML = '';
    const div = document.createElement('div');
    div.className = kind === 'error' ? 'alert-error-simple' : 'alert-success-simple';
    div.textContent = text;
    container.appendChild(div);
  }

  function sendToBackendAndContinue() {
    const project = getSelectedProject();
    if (!project) {
      alert('No project selected. Please go back and pick a project again.');
      return;
    }

    const technology = document.getElementById('technology')?.value || 'Web';
    const daysRough = parseInt(
      document.getElementById('daysRough')?.value || '14',
      10
    );
    const sharePublic = document.getElementById('sharePublic')?.checked || false;

    const defaultFeatures = collectDefaultFeatures();
    const customFeatures = collectCustomFeatures();

    // DEMO MODE BYPASS
    if (typeof DEMO_MODE !== 'undefined' && DEMO_MODE) {
      showInlineMessage('success', 'Customization saved. Generating roadmap...');

      // Generate a random project ID for this session
      const projectId = Math.floor(Math.random() * 100000) + 2000;

      // Save the project to our global list
      if (typeof ProjectPlatform !== 'undefined') {
        const newProject = {
          id: projectId,
          title: project.title || 'Untitled',
          description: project.problemDescription || project.problemExplanation || 'No description',
          technology: technology,
          status: 'Ongoing',
          progress: 0,
          days: daysRough,
          category: technology,
          difficulty: 'Intermediate', // default
          image: 'assets/images/project-default.jpg', // placeholder
          ...project // merge original data
        };
        ProjectPlatform.saveProject(newProject);
      }

      const customization = {
        projectId: projectId,
        source: project?.source || 'existing',
        title: project?.title || 'Untitled project',
        problemDescription: project?.problemDescription || project?.problemExplanation || '',
        featureMode: document.querySelector('input[name="featureMode"]:checked')?.value || 'default',
        defaultFeatures,
        customFeatures,
        technology,
        roughDays: daysRough,
        sharePublic,
        savedAt: new Date().toISOString()
      };

      localStorage.setItem('projectCustomization', JSON.stringify(customization));
      localStorage.setItem('currentProjectId', String(projectId));

      setTimeout(function () {
        window.location.href = 'start-development.html';
      }, 800);
      return;
    }

    const payload = new URLSearchParams();
    payload.append('action', 'addIdea');
    payload.append('title', project.title || 'Untitled project');
    payload.append(
      'description',
      project.problemDescription || project.problemExplanation || ''
    );
    payload.append(
      'problemExplanation',
      project.problemExplanation || project.problemDescription || ''
    );
    payload.append('realLifeExample', project.realLifeExample || '');
    payload.append('technology', technology);
    payload.append('totalDays', String(isNaN(daysRough) ? 14 : daysRough));
    payload.append('isPublic', sharePublic ? 'true' : 'false');

    defaultFeatures.forEach((f) => payload.append('defaultFeature', f));
    customFeatures.forEach((f) => payload.append('customFeature', f));

    fetch('/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: payload.toString(),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) {
          showInlineMessage(
            'error',
            data.message || 'Could not save project. Please try again.'
          );
          return;
        }
        const projectId = data.projectId || null;
        saveCustomizationLocally(projectId);
        showInlineMessage('success', 'Customization saved. Generating roadmap...');
        setTimeout(function () {
          window.location.href = 'start-development.html';
        }, 600);
      })
      .catch(function () {
        // Fallback for demo if server fails
        console.warn('Backend unreachable, falling back to Demo Mode');
        const projectId = Math.floor(Math.random() * 100000) + 2000;
        localStorage.setItem('currentProjectId', String(projectId));
        saveCustomizationLocally(projectId);

        showInlineMessage('success', 'Customization saved (Offline). Generating roadmap...');
        setTimeout(function () {
          window.location.href = 'start-development.html';
        }, 1000);
      });
  }

  function saveOnly() {
    saveCustomizationLocally(null);
    showInlineMessage('success', 'Customization saved locally for this browser.');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const project = getSelectedProject();
    if (!project) {
      showInlineMessage(
        'error',
        'No project data found. Go back to the dashboard and select a project again.'
      );
    } else {
      renderSummary(project);
    }

    attachFeatureHandlers();
    attachModeToggle();

    const saveAndContinueBtn = document.getElementById('saveAndContinueBtn');
    const saveOnlyBtn = document.getElementById('saveOnlyBtn');

    if (saveAndContinueBtn) {
      saveAndContinueBtn.addEventListener('click', sendToBackendAndContinue);
    }
    if (saveOnlyBtn) {
      saveOnlyBtn.addEventListener('click', saveOnly);
    }
  });
})();
