function createProjectCard(project) {
    const card = document.createElement("div");
    card.className = "project-card";
    
    const button = project.type === "professional"
        ? `
            <a class="project-button project-button-professional"
               href="${project.link}"
               target="_blank">
                Visit Website
            </a>
        `
        : `
            <a class="project-button"
               href="${project.github}"
               target="_blank">
                <img src="assets/icons/github-white-icon.svg" alt="GitHub">
                Code
            </a>
        `;

    card.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}">
        </div>

        <div class="project-content">

            <div class="project-header">
                <h3>${project.title}</h3>

                <span class="status ${project.status}">
                    <span class="status-dot"></span>
                    ${project.status}
                </span>
            </div>

            <p class="project-description">
                ${project.description}
            </p>

            ${button}

        </div>
    `;

    return card;
}
function getStatusClass(status) {
    switch (status.toLowerCase()) {
        case "finished":
            return "finished";
        case "on going":
        case "ongoing":
            return "ongoing";
        case "starting":
            return "starting";
        default:
            return "default";
    }
}


