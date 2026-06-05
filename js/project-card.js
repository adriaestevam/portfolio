function createProjectCard(project) {
    const card = document.createElement("div");
    card.className = "project-card";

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

            <a class="project-button" href="${project.github}" target="_blank">
                <img src="assets/icons/github-white-icon.svg">
                Code
            </a>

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