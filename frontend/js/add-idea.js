/*
  add-idea.js
  -----------
  Handles the "Add Your Own Idea" form logic.

  Responsibilities:
  - Listen for form submission
  - Read Project Title and Problem Description
  - Validate that both fields are not empty
  - Save the project into localStorage
  - Redirect the user to about-project.html after a successful save

  Expected HTML ids (no need to change your HTML if you already used these):
  - <form id="addIdeaForm">...</form>
  - <input  id="projectTitle"        ...>
  - <textarea id="problemDescription" ...>

  If these ids do not exist, the script will fail gracefully without errors.
*/

document.addEventListener("DOMContentLoaded", function () {
  // Try to find the form by id first; otherwise fall back to the first form on the page.
  const form =
    document.getElementById("addIdeaForm") || document.querySelector("form");

  if (!form) {
    // If there is no form, nothing to do. Exit quietly.
    return;
  }

  // Get references to the input fields if they exist.
  const titleInput = document.getElementById("projectTitle");
  const problemInput = document.getElementById("problemDescription");

  // Create a feedback box at the top of the form (for error/success messages).
  const feedbackBox = document.createElement("div");
  feedbackBox.id = "formFeedback";
  form.prepend(feedbackBox);

  /**
   * Show an error message in red.
   */
  function showError(message) {
    feedbackBox.textContent = message;
    feedbackBox.className = ""; // clear previous classes
    feedbackBox.classList.add("feedback-error");
  }

  /**
   * Show a success message in green.
   */
  function showSuccess(message) {
    feedbackBox.textContent = message;
    feedbackBox.className = "";
    feedbackBox.classList.add("feedback-success");
  }

  /**
   * Safely get the value of an input/textarea.
   * If the element is missing, returns an empty string.
   */
  function getValue(el) {
    return el && typeof el.value === "string" ? el.value.trim() : "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // prevent normal form submission / page reload

    const title = getValue(titleInput);
    const problemDescription = getValue(problemInput);

    // Basic validation: both fields must be filled in.
    if (!title || !problemDescription) {
      showError("Please fill in both the Project Title and Problem Description.");
      return;
    }

    // Build a project object to store in localStorage.
    // This format is also used by about-project.js.
    const projectData = {
      title: title,
      problemDescription: problemDescription,
      source: "custom", // mark that this was created by the student
      createdAt: new Date().toISOString(),
    };

    try {
      // Save the selected project as JSON in localStorage.
      // This is the key that about-project.html will read.
      localStorage.setItem("selectedProject", JSON.stringify(projectData));

      // Also append to a small list of custom ideas so the dashboard can show them.
      let ideas = [];
      try {
        const raw = localStorage.getItem("userIdeas");
        ideas = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(ideas)) ideas = [];
      } catch (e) {
        ideas = [];
      }
      ideas.push(projectData);
      localStorage.setItem("userIdeas", JSON.stringify(ideas));

      showSuccess("Your idea has been saved! Redirecting to project details...");

      // Optional: briefly show success message before redirecting.
      setTimeout(function () {
        window.location.href = "about-project.html";
      }, 600);
    } catch (error) {
      console.error("Error saving project to localStorage:", error);
      showError(
        "Sorry, something went wrong while saving your idea. Please try again."
      );
    }
  });
});