const techs = [
    "Go",
    "Kubernetes",
    "Docker",
    "Prometheus",
    "Grafana",
    "OpenTelemetry",
    "Linux"
];

function loadCarousel() {
    const container = document.getElementById("tech-carousel");

    techs.forEach(tech => {
        const item = document.createElement("span");
        item.textContent = tech;
        container.appendChild(item);
    });
}

loadCarousel();