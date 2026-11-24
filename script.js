
// PROJECTS SECTION
// Store project information in an array.

const projects = [
    {
        title: "My Bio Page",
        description: "My first personal website built using HTML and CSS."
    },
    {
        title: "Responsive Navigation",
        description: "A navigation bar that adapts to different screen sizes."
    },
    {
        title: "CSS Grid Gallery",
        description: "A collection of project cards arranged using CSS Grid."
    },
    {
        title: "Contact Form",
        description: "A contact form with labels and validation."
    }
];

// Find the project grid on the Projects page.
const projectsGrid = document.querySelector("#projectsGrid");

// Only build cards if the project grid exists.
if (projectsGrid) {

    projects.forEach(function (project) {

        const card = document.createElement("article");
        card.className = "project-card";

        const heading = document.createElement("h3");
        heading.textContent = project.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = project.description;

        card.appendChild(heading);
        card.appendChild(paragraph);

        projectsGrid.appendChild(card);

    });

}


// CONTACT FORM SECTION

// Find the contact form.
const form = document.querySelector("#contactForm");

// Only handle the form if it exists on the current page.
if (form) {

    form.addEventListener("submit", function (event) {

        // Stop the browser from refreshing the page.
        event.preventDefault();

        // Find the response message area.
        const formResponse = document.querySelector("#formResponse");

        // Display a confirmation message.
        formResponse.textContent =
            "Thank you! Your message has been received.";

        // Clear the form fields.
        form.reset();

    });

}
