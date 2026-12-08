// FR1: Dark mode (click) - switch the page colors and button label.
const themeButton = document.querySelector("#theme-button");
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Light mode";
    } else {
        themeButton.textContent = "Dark mode";
    }
});

// FR2: Project cards (none) - store project data and build the cards on load.
const projects = [
    {
        title: "Harbor Books",
        description: "A responsive bookstore website built for a web development assignment.",
        category: "Web",
        image: "images/harbor-books.png",
        alt: "Illustration of books on a bookstore shelf",
        skills: ["HTML", "CSS", "Media queries"]
    },
    {
        title: "Study Planner",
        description: "A task list that displays study hours and completion status using JavaScript.",
        category: "Web",
        image: "images/study-planner.png",
        alt: "Illustration of a study checklist with completed tasks",
        skills: ["JavaScript functions", "DOM manipulation", "Array methods"]
    },
    {
        title: "Signup Cleaner",
        description: "A JavaScript exercise that cleans and checks user signup information.",
        category: "Data",
        image: "images/signup-cleaner.png",
        alt: "Illustration of a form with three input fields",
        skills: ["String methods", "Variables", "Data normalization"]
    },
    {
        title: "Playlist Analysis",
        description: "A JavaScript exercise that totals song durations and identifies liked songs.",
        category: "Data",
        image: "images/playlist.png",
        alt: "Illustration of a playlist with song durations",
        skills: ["Arrays", "Objects", "Loops"]
    }
];
const projectList = document.querySelector("#project-list");

function renderProjects(projectArray) {
    projectList.textContent = "";
    projectArray.forEach(project => {
        const card = document.createElement("article");
        card.classList.add("project-card");

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.alt;
        image.width = 640;
        image.height = 240;
        card.appendChild(image);

        const title = document.createElement("h3");
        title.textContent = project.title;
        card.appendChild(title);

        const category = document.createElement("p");
        category.classList.add("category");
        category.textContent = project.category;
        card.appendChild(category);

        const description = document.createElement("p");
        description.classList.add("description");
        description.textContent = project.description;
        card.appendChild(description);

        // FR5: Technical Skills (click) - each card has its own text toggle.
        let showingSkills = false;
        const skillsButton = document.createElement("button");
        skillsButton.type = "button";
        skillsButton.textContent = "Technical Skills";
        skillsButton.addEventListener("click", () => {
            if (showingSkills) {
                description.textContent = project.description;
                skillsButton.textContent = "Technical Skills";
            } else {
                description.textContent = `Technical Skills: ${project.skills.join(", ")}`;
                skillsButton.textContent = "Description";
            }
            showingSkills = !showingSkills;
        });
        card.appendChild(skillsButton);
        projectList.appendChild(card);
    });
}

renderProjects(projects);
document.querySelector("#year").textContent = new Date().getFullYear();

// FR3: Category filters (click) - redraw cards and highlight the chosen button.
const filters = document.querySelectorAll(".filter");
filters.forEach(button => {
    button.addEventListener("click", event => {
        const category = event.target.dataset.category;
        if (category === "all") {
            renderProjects(projects);
        } else {
            const matching = projects.filter(project => project.category === category);
            renderProjects(matching);
        }
        filters.forEach(filter => filter.classList.remove("active"));
        event.target.classList.add("active");
    });
});

// FR4: Contact form (submit and input) - validate values and update the counter.
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const counter = document.querySelector("#counter");
const thanks = document.querySelector("#thanks");

messageInput.addEventListener("input", () => {
    counter.textContent = `${messageInput.value.length}/200`;
});

function validateForm(event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    let valid;

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    if (name === "") {
        nameError.textContent = "Please enter your name.";
        valid = false;
    } else {
        valid = true;
    }
    // The dot must appear after the @, not before it.
    const at = email.indexOf("@");
    const dot = email.indexOf(".", at + 1);
    if (at === -1 || dot === -1) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
    }
    if (message.length < 20) {
        messageError.textContent = "Please enter at least 20 characters.";
        valid = false;
    }
    if (valid) {
        form.classList.add("hidden");
        thanks.textContent = `Thank you, ${name}! Your message passed validation.`;
        thanks.classList.remove("hidden");
    }
}

form.addEventListener("submit", validateForm);
