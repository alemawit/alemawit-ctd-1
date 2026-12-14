// ********** dark mode start **********
const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    darkModeToggle.innerText = "☀️ Light Mode";
  } else {
    darkModeToggle.innerText = "🌙 Dark Mode";
  }
});
// ********** dark mode end ************
//***********/ Hamburger menu ************

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
  } else {
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});
// Close mobile menu after clicking a navigation link
const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");

        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

const today = new Date();
const thisYear = today.getFullYear();
//add footer element to the page
const footer = document.createElement("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `© ${thisYear} Alemawit Woldu. All rights reserved.`;
footer.appendChild(copyright);
document.body.appendChild(footer);

// skills section
const skills = [
  { name: "HTML", icon: "fa-brands fa-html5", color: "#E34F26" },
  { name: "CSS", icon: "fa-brands fa-css3-alt", color: "#1572B6" },
  { name: "JavaScript", icon: "fa-brands fa-js", color: "#F7DF1E" },
  { name: "Git", icon: "fa-brands fa-git-alt", color: "#F05032" },
  { name: "GitHub", icon: "fa-brands fa-github", color: "#181717" },
];
const skillsSection = document.getElementById("Skills");
const skillsList = skillsSection.querySelector("ul");
for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");

  const icon = document.createElement("i");
  icon.className = skills[i].icon;
  icon.style.color = skills[i].color;

  const skillName = document.createElement("span");
  skillName.innerText = skills[i].name;

  skill.appendChild(icon);
  skill.appendChild(skillName);

  skillsList.appendChild(skill);
}
// handle message form submit
const messageForm = document.querySelector("form[name='leave_message']");
messageForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = event.target.usersName.value;
  const email = event.target.usersEmail.value;
  const message = event.target.usersMessage.value;
  console.log(`Name: ${name}, Email: ${email}, Message: ${message}`);
  const messageSection = document.getElementById("messages");
  const messageList = messageSection.querySelector("ul");
  const newMessage = document.createElement("li");
  const nameLink = document.createElement("a");
  nameLink.href = `mailto:${email}`;
  nameLink.innerText = name;

  const messageText = document.createElement("span");
  messageText.innerText = ` wrote: ${message}`;

  newMessage.appendChild(nameLink);
  newMessage.appendChild(messageText);
  // add a remove button to the message
  const removeButton = document.createElement("button");
  removeButton.innerText = "remove";
  removeButton.type = "button";
  removeButton.addEventListener("click", function () {
    const entry = removeButton.parentNode;
    entry.remove();
  });
  newMessage.appendChild(removeButton);

  //edit button
  const editButton = document.createElement("button");
  editButton.innerText = "Edit";
  editButton.type = "button";
  editButton.addEventListener("click", function () {
    const updatedMessageText = prompt(
      "Edit your message:",
      messageText.innerText.replace("wrote", "").trim(),
    );
    if (updatedMessageText !== null) {
      messageText.innerText = `wrote: ${updatedMessageText}`;
    }
  });
  newMessage.appendChild(editButton);
  messageList.appendChild(newMessage);
   messageSection.style.display = "block";
   messageForm.reset();
});
// Hide the #messages section, including the Messages header(h2), when the list is empty
const messageSection = document.getElementById("messages");
const messageList = messageSection.querySelector("ul");
if (messageList.children.length === 0) {
  messageSection.style.display = "none";
} else {
  messageSection.style.display = "block";
}
//fetch API
//using get request to fetch the data from the GitHub API

// fetch("https://api.github.com/users/alemawit/repos" , {
//     method: "GET",
// })
//   .then((response) => response.json())
//   .then((data) => {
//     //parse the data
//     const repositories = data;
//     console.log(repositories);
//     const projectSection = document.getElementById("Projects");
//     const projectList = projectSection.querySelector("ul");
//     for (let i = 0; i < repositories.length; i++) {
//       const project = document.createElement("li");
//       project.innerText = repositories[i].name;
//       projectList.appendChild(project);
//     }

//   })
//   .catch((error) => {
//     console.error("Error fetching GitHub projects:", error);
//   });
fetch("https://api.github.com/users/alemawit/repos", {
    method: "GET",
})
.then((response) => response.json())
.then((data) => {
    // Store the repositories
    const repositories = data;

    console.log(repositories);

    const projectSection = document.getElementById("Projects");
    const projectList = projectSection.querySelector("ul");

    for (let i = 0; i < repositories.length; i++) {

        // Create project card
        const project = document.createElement("li");

        // Create GitHub icon
        const icon = document.createElement("i");
        icon.className = "fa-brands fa-github";

        // Create project name
        const projectName = document.createElement("h3");
        projectName.innerText = repositories[i].name;

        // Create project description
        const description = document.createElement("p");
        description.innerText =
            repositories[i].description || "No description available.";

        // Create programming language
        const language = document.createElement("span");
        language.innerText =
            repositories[i].language || "Not specified";

        // Create GitHub link
        const link = document.createElement("a");
        link.href = repositories[i].html_url;
        link.innerText = "View on GitHub";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        // Add elements to project card
        project.appendChild(icon);
        project.appendChild(projectName);
        project.appendChild(description);
        project.appendChild(language);
        project.appendChild(link);

        // Add project card to the page
        projectList.appendChild(project);
    }
})
.catch((error) => {
    console.error("Error fetching GitHub projects:", error);
});