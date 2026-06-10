/*
  about-project.js
  ----------------
  This script powers the "About the Project" page.

  Responsibilities:
  - Read the selected project data from localStorage
  - Dynamically inject:
      * Project Title
      * Detailed Description
      * Problem Explanation
      * Real-Life Example
  - Provide a simple "AI Assistant" with mock responses (no API calls)
  - Handle the "Create Your Project" button (currently a placeholder)

  Expected data format in localStorage under the key "selectedProject":
    {
      title: "Project Title",
      problemDescription: "Short or detailed description of the problem",
      detailedDescription: "Optional longer description",
      problemExplanation: "Optional explanation",
      realLifeExample: "Optional real life example",
      source: "existing" | "custom" | anything
    }

  For custom ideas created on add-idea.html, add-idea.js stores:
    title, problemDescription, source: "custom"
*/

document.addEventListener("DOMContentLoaded", function () {
  // --- DOM ELEMENT REFERENCES ---

  const titleEl = document.getElementById("projectTitle");
  const sourceLabelEl = document.getElementById("projectSourceLabel");
  const noProjectMessageEl = document.getElementById("noProjectMessage");
  const projectContentEl = document.getElementById("projectContent");

  const detailedDescriptionEl = document.getElementById("detailedDescription");
  const problemExplanationEl = document.getElementById("problemExplanation");
  const realLifeExampleEl = document.getElementById("realLifeExample");

  const createProjectBtn = document.getElementById("createProjectBtn");

  const aiQuestionInput = document.getElementById("aiQuestion");
  const aiResponseBox = document.getElementById("aiResponse");
  const btnExplain = document.getElementById("btnExplain");
  const btnExample = document.getElementById("btnExample");
  const btnSolve = document.getElementById("btnSolve");

  // --- HELPER: LOAD PROJECT FROM LOCALSTORAGE ---

  /**
   * Reads and parses the selected project from localStorage.
   * Returns null if nothing is found or JSON is invalid.
   */
  function loadSelectedProject() {
    try {
      const raw = localStorage.getItem("selectedProject");
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (error) {
      console.error("Error reading selectedProject from localStorage:", error);
      return null;
    }
  }

  // --- HELPER: RENDER PROJECT DATA ---

  /**
   * Populate the page with project information.
   * Falls back gracefully if some fields are missing.
   */
  function renderProject(project) {
    if (!titleEl || !projectContentEl) {
      // If the structure is missing, nothing to do.
      return;
    }

    // Hide any existing "no project" message
    if (noProjectMessageEl) {
      noProjectMessageEl.classList.add("hidden");
    }

    // Derive base values with safe defaults
    const title = project.title || "Untitled Project";
    const problemDescription =
      project.problemDescription ||
      project.problemExplanation ||
      "This project does not have a detailed problem description yet.";

    const detailedDescription =
      project.detailedDescription || problemDescription;

    const problemExplanation =
      project.problemExplanation ||
      "This project focuses on understanding and improving a real-world problem described by the student or instructor.";

    const realLifeExample =
      project.realLifeExample ||
      `Imagine a situation in everyday life where this problem appears. Your project "${title}" is about exploring that situation and designing a practical solution.`;

    // Set the title text
    titleEl.textContent = title;

    // Describe the source of the problem statement (existing/custom)
    if (sourceLabelEl) {
      const src = (project.source || "").toLowerCase();
      if (src === "custom") {
        sourceLabelEl.textContent = "This problem statement was created by you.";
      } else if (src === "existing") {
        sourceLabelEl.textContent =
          "This is an existing problem statement chosen from the project list.";
      } else {
        sourceLabelEl.textContent =
          "This project was loaded from your recent selections.";
      }
    }

    // Fill each main section
    // Fill each main section
    if (detailedDescriptionEl) {
      detailedDescriptionEl.textContent = project.shortDescription || detailedDescription;
    }

    if (problemExplanationEl) {
      problemExplanationEl.textContent = problemExplanation;
    }

    if (realLifeExampleEl) {
      realLifeExampleEl.textContent = realLifeExample;
    }

    // Render Tech Stack if container exists
    const techStackEl = document.getElementById('projectTechStack');
    if (techStackEl && project.techStack) {
      techStackEl.innerHTML = '';
      project.techStack.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t;
        techStackEl.appendChild(li);
      });
    }

    // Render Learning Value if container exists
    const learningValueEl = document.getElementById('projectLearningValue');
    if (learningValueEl && project.learningValue) {
      // If it's a string, just show it. If we want list, we can parse it, but string is fine.
      learningValueEl.textContent = project.learningValue;
    }

    // Render Image if container exists
    const imageEl = document.getElementById('projectHeroImage');
    if (imageEl && project.image) {
      imageEl.src = project.image;
      imageEl.onerror = () => { imageEl.src = 'assets/images/default.png'; };
    }
  }

  /**
   * Show a message when there is no project to display.
   */
  function showNoProjectMessage() {
    if (noProjectMessageEl) {
      noProjectMessageEl.textContent =
        "No project data was found. Please go back to the dashboard or add a new idea first.";
      noProjectMessageEl.classList.remove("hidden");
    }

    if (projectContentEl) {
      // Optionally hide the main content area
      projectContentEl.style.display = "none";
    }

    if (titleEl) {
      titleEl.textContent = "No project selected";
    }
  }

  // --- HELPER: AI ASSISTANT MOCK RESPONSES ---

  /**
   * Render an AI response inside the assistant box.
   */
  function showAIResponse(text, options = {}) {
    if (!aiResponseBox) return;

    aiResponseBox.innerHTML = ""; // clear existing content
    aiResponseBox.classList.remove("success");

    const p = document.createElement("p");
    p.textContent = text;
    aiResponseBox.appendChild(p);

    // Optionally highlight success / encouragement in green
    if (options.success) {
      aiResponseBox.classList.add("success");
    }
  }

  /**
   * Get whatever the user typed into the AI question box.
   * This is not required for the mock logic, but including it
   * makes the assistant feel a bit more interactive.
   */
  function getUserQuestion() {
    if (!aiQuestionInput) return "";
    return aiQuestionInput.value.trim();
  }

  /**
   * Build a context object used by AI responses.
   * Falls back to simple defaults when fields are missing.
   */
  function getProjectContext(project) {
    const title = project?.title || "this project";
    const problem =
      project?.problemDescription ||
      project?.problemExplanation ||
      "the main problem you want to solve";

    return { title, problem };
  }

  // --- INITIALIZATION ---

  const projectData = loadSelectedProject();

  if (!projectData) {
    showNoProjectMessage();
  } else {
    renderProject(projectData);
  }

  // --- EVENT: CREATE YOUR PROJECT BUTTON ---

  if (createProjectBtn) {
    createProjectBtn.addEventListener("click", function () {
      // PROMOTING TO ACTIVE PROJECT
      if (projectData) {
        localStorage.setItem('activeProject', JSON.stringify(projectData));

        // Also set legacy ID for safety
        if (projectData.id) {
          localStorage.setItem('currentProjectId', projectData.id);
        }

        // Redirect to Roadmap / Start Development
        window.location.href = "start-development.html";
      } else {
        alert("Error: No project data found to start.");
      }
    });
  }

  // --- EVENTS: AI ASSISTANT BUTTONS ---

  if (btnExplain) {
    btnExplain.addEventListener("click", function () {
      const ctx = getProjectContext(projectData);
      const userQuestion = getUserQuestion();

      let extra = "";
      if (userQuestion) {
        extra = ` You also asked: “${userQuestion}”. Keep this in mind as you explore the problem.`;
      }

      const text = `This problem is about ${ctx.problem}. In simple terms, your project "${ctx.title}" wants to clearly identify what is going wrong and why it matters for real people.${extra}`;
      showAIResponse(text);
    });
  }

  if (btnExample) {
    btnExample.addEventListener("click", function () {
      const ctx = getProjectContext(projectData);

      const text = `Here is a possible real-life example for "${ctx.title}": imagine a student who faces ${ctx.problem} almost every day. Your project can collect observations about their experience and then design a small prototype to make their life easier.`;
      showAIResponse(text);
    });
  }

  if (btnSolve) {
    btnSolve.addEventListener("click", function () {
      const ctx = getProjectContext(projectData);

      const text =
        `One simple way to start solving "${ctx.title}" is:\n` +
        `1. Clearly write down the main problem in your own words.\n` +
        `2. List at least 3 possible causes of ${ctx.problem}.\n` +
        `3. Sketch 2–3 different solution ideas (no code needed yet).\n` +
        `4. Pick the idea that is easiest to build as a first prototype.\n` +
        `5. Break it down into small tasks you can finish in a few days.`;

      showAIResponse(text, { success: true });
    });
  }
});