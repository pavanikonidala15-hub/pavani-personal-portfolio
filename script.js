// Project data stored in an array of objects

const projects = [
    {
        title: "Personal Portfolio Website",
        description:
            "A responsive personal portfolio showcasing my education, technical skills and projects.",

        tags: ["HTML/CSS", "JavaScript"],

        link: "https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY"
    },

    {
        title: "AI Powered CLI Command Bot",
        description:
            "A Python-based command-line assistant designed to perform basic system operations and file management.",

        tags: ["Python"],

        link: "https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY"
    },

    {
        title: "Interactive Web Portfolio",
        description:
            "A dynamic website featuring responsive navigation, interactive project cards and category filters.",

        tags: ["JavaScript", "HTML/CSS"],

        link: "https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY"
    }
];


// Select HTML elements

const projectsContainer =
    document.querySelector("#projectsContainer");

const filterButtons =
    document.querySelectorAll(".filter-btn");


// Function to display projects

function renderProjects(filter = "All") {

    // Clear previous project cards

    projectsContainer.innerHTML = "";

    // Filter projects based on selected category

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(project =>
            project.tags.includes(filter)
        );

    // Show message if no projects are available

    if (filteredProjects.length === 0) {

        projectsContainer.innerHTML =
            '<p class="no-projects">No projects found in this category.</p>';

        return;
    }

    // Generate project cards dynamically

    projectsContainer.innerHTML = filteredProjects.map(project => {

        const tagsHTML = project.tags.map(tag =>
            `<span class="tag">${tag}</span>`
        ).join("");

        const validLink =
            project.link.includes("YOUR_GITHUB_USERNAME")
                ? "#"
                : project.link;

        return `
            <div class="project-card">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="tags">
                    ${tagsHTML}
                </div>

                <a href="${validLink}"
                   class="project-link"
                   target="_blank"
                   rel="noopener noreferrer">
                    View Project →
                </a>

            </div>
        `;

    }).join("");
}


// Filter button functionality

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        // Highlight selected filter

        button.classList.add("active");

        // Display matching projects

        renderProjects(button.dataset.filter);

    });

});


// Mobile hamburger menu

const menuBtn = document.querySelector("#menuBtn");

const navLinks = document.querySelector("#navLinks");

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});


// Close mobile menu after clicking navigation links

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});


// Display all projects when page loads

renderProjects();

console.log("Pavani's Portfolio JavaScript loaded successfully!");
