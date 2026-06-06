const techs = [
    "Kubernetes",
    "Docker",
    "Helm", 
    "Terraform",
    "Python",
    "Go",
    "Jenkins",
    "GitLab CI/CD",
    "Prometheus",
    "OpenTelemetry",
    "Grafana",
    "AWS",
    "Azure",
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