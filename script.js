// ============================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// Change the text between quotes to personalize your portfolio.
// Keep the quotation marks and commas in place.
// ============================================================

const MY_NAME = "Sneha Sajo";
const MY_BRANCH = "1st Year B Tech - Computer Science Data Science Student";
const MY_BIO = "A Builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";
const BACKGROUND_COLOR = "#090d16";
const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/";
const LINKEDIN_URL = "https://www.linkedin.com/";

const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Git & GitHub",
  "VS Code",
  "REST APIs",
  "Python"
];

const HOBBIES = [
  "🤖 Robotics & Tinkering",
  "🎵 Music",
  "📖 Reading"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// ============================================================
// You normally do not need to edit anything below this line.
// ============================================================

// Apply the colors above to the whole website using CSS variables.
document.documentElement.style.setProperty("--accent", THEME_COLOR);
document.documentElement.style.setProperty("--background", BACKGROUND_COLOR);
document.documentElement.style.setProperty("--card", CARD_COLOR);

// Put your personal details into the page.
document.getElementById("nameText").textContent = MY_NAME;
document.getElementById("branchBadge").textContent = MY_BRANCH;
document.getElementById("bioText").textContent = MY_BIO;
document.getElementById("footerName").textContent = MY_NAME;
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Set the social profile destinations.
document.getElementById("githubLink").href = GITHUB_URL;
document.getElementById("linkedinLink").href = LINKEDIN_URL;

// Render a list of skills as pill-shaped labels.
const skillsList = document.getElementById("skillsList");

SKILLS.forEach(function (skill) {
  const skillPill = document.createElement("span");
  skillPill.className = "skill-pill";
  skillPill.textContent = skill;
  skillsList.appendChild(skillPill);
});

// Split each project at "|" to get its title and description.
const projectsGrid = document.getElementById("projectsGrid");

PROJECTS.forEach(function (project, index) {
  const parts = project.split("|");
  const title = parts[0] ? parts[0].trim() : "Untitled project";
  const description = parts[1] ? parts[1].trim() : "";

  const projectCard = document.createElement("article");
  projectCard.className = "project-card";

  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = "PROJECT " + String(index + 1).padStart(2, "0");

  const heading = document.createElement("h3");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  projectCard.append(number, heading, paragraph);
  projectsGrid.appendChild(projectCard);
});

// Render hobbies. This function is also used when a new hobby is added.
const hobbiesList = document.getElementById("hobbiesList");

function addHobbyCard(hobby) {
  const hobbyCard = document.createElement("div");
  hobbyCard.className = "hobby-card";
  hobbyCard.textContent = hobby;
  hobbiesList.appendChild(hobbyCard);
}

HOBBIES.forEach(function (hobby) {
  addHobbyCard(hobby);
});

// Add a hobby from the text box without refreshing the page.
const addHobbyForm = document.getElementById("addHobbyForm");
const hobbyInput = document.getElementById("hobbyInput");
const formHint = document.getElementById("formHint");

addHobbyForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const newHobby = hobbyInput.value.trim();

  if (newHobby === "") {
    formHint.textContent = "Please type a hobby before adding it.";
    hobbyInput.focus();
    return;
  }

  addHobbyCard(newHobby);
  hobbyInput.value = "";
  formHint.textContent = '"' + newHobby + '" was added to your hobbies.';
  hobbyInput.focus();
});

// Mobile navigation: open the menu and close it after a link is selected.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
