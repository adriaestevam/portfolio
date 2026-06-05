async function loadProjects() {
    const res = await fetch("data/projects.json");
    const projects = await res.json();

    const proGrid = document.getElementById("professional-grid");
    const perGrid = document.getElementById("personal-grid");

    const proProjects = projects.filter(p => p.type === "professional");
    const perProjects = projects.filter(p => p.type === "personal");

    renderGrid(proGrid, proProjects);
    renderGrid(perGrid, perProjects);

    setupShowMore(proGrid, proProjects);
    setupShowMore(perGrid, perProjects);
}

function renderGrid(grid, projects, limit = 3) {
    grid.innerHTML = "";

    projects.slice(0, limit).forEach(project => {
        grid.appendChild(createProjectCard(project));
    });

    grid.dataset.limit = limit;
}

function setupShowMore(grid, projects) {
    const button = document.querySelector(
        `[data-target="${grid.id.includes("professional") ? "professional" : "personal"}"]`
    );

    let expanded = false;

    button.addEventListener("click", () => {
        expanded = !expanded;

        if (expanded) {
            renderGrid(grid, projects, projects.length);
            button.textContent = "Show less";
        } else {
            renderGrid(grid, projects, 3);
            button.textContent = "Show more";
        }
    });
}

loadProjects();