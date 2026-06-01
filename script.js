const themeBtn = document.querySelector("#themeBtn");
const sections = document.querySelectorAll(".reveal");
const projectsContainer = document.querySelector("#projects-container");

const projects = [
    {
        title: "Сайт-портфоліо",
        description: "Багатосторінковий сайт, створений за допомогою HTML5, CSS та JavaScript.",
        image: "assets/project1.jpg"
    },
    {
        title: "Вебсервіс Node.js",
        description: "Навчальний вебсервіс із використанням Node.js та MongoDB Atlas.",
        image: "assets/project2.jpg"
    },
    {
        title: "Мережевий проєкт",
        description: "Лабораторна робота з моделювання комп'ютерної мережі у Cisco Packet Tracer.",
        image: "assets/project3.jpg"
    },
    {
        title: "Програма C++",
        description: "Навчальна система для обробки даних, реалізована мовою програмування C++.",
        image: "assets/project4.jpg"
    }
];

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
}

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-theme");

        if (document.body.classList.contains("dark-theme")) {
            localStorage.setItem("theme", "dark");
            console.log("Темна тема увімкнена");
        } else {
            localStorage.setItem("theme", "light");
            console.log("Світла тема увімкнена");
        }
    });
}

if (projectsContainer) {
    projectsContainer.innerHTML = "";

    projects.forEach(function(project) {
        const card = document.createElement("div");
        card.classList.add("project-card");

        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" width="280" height="160">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="#" class="btn">Детальніше</a>
        `;

        projectsContainer.appendChild(card);
    });

    console.log("Картки проєктів згенеровано через JavaScript");
}

function showSections() {
    sections.forEach(function(section) {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", showSections);
window.addEventListener("load", showSections);

console.log("Сайт готовий до публікації");
