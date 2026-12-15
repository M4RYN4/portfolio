// ============================================================
// 1. FETCH PROJECTS FROM JSON FILE
// ============================================================
async function fetchProjects() {
    try {
        const response = await fetch('src/data/projects.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('❌ Error loading projects:', error);
        return [];
    }
}

// ============================================================
// 2. RENDER PROJECTS
// ============================================================
function renderProjects(projects) {
    const grid = document.getElementById('projectsGrid');

    if (!projects || projects.length === 0) {
        grid.innerHTML = `
            <div style="text-align:center;padding:40px;grid-column:1/-1;">
                <p style="font-size:1.2rem;opacity:0.7;">No projects to display yet 🚀</p>
            </div>
        `;
        return;
    }

    let html = '';
    projects.forEach(project => {
        // Build tech tags
        const techTags = project.technologies.map(tech =>
            `<span class="tech-tag ${tech.toLowerCase()}">${tech}</span>`
        ).join('');

        // Build features list
        const featuresList = project.features.map(feature =>
            `<li>${feature}</li>`
        ).join('');

        // Build links
        const liveLink = project.isLive && project.liveUrl
            ? `<a href="${project.liveUrl}" target="_blank" class="live-link">🔗 Live Demo</a>`
            : `<a href="#" class="live-link disabled" title="Deploy to enable">🔗 Live Demo (Deploy soon)</a>`;

        const deployNote = project.deployNote
            ? `<p class="deploy-note">⚡ <em>${project.deployNote}</em></p>`
            : '';

        html += `
            <div class="project-card">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.imageAlt || project.title}" />
                    <span class="placeholder-text">📸 ${project.title}</span>
                </div>
                <div class="project-info">
                    <h3 class="project-title">${project.title}</h3>
                    <div class="project-tech">${techTags}</div>
                    <p class="project-description">${project.description}</p>
                    <ul class="project-features">${featuresList}</ul>
                    <div class="project-links">
                        ${liveLink}
                        <a href="${project.githubUrl}" target="_blank" class="github-link" aria-label="View Source Code on GitHub">
                            <img src="https://cdn.simpleicons.org/github" alt="GitHub" class="github-icon-small">
                            Source Code
                        </a>
                    </div>
                    ${deployNote}
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
}

// ============================================================
// 3. LOAD PROJECTS
// ============================================================
async function loadProjects() {
    const grid = document.getElementById('projectsGrid');

    // Show loading state
    grid.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading projects...</p>
        </div>
    `;

    const projects = await fetchProjects();
    renderProjects(projects);
}

// ============================================================
// 4. DARK MODE TOGGLE
// ============================================================
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️';
    }
});

// ============================================================
// 5. HAMBURGER MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// ============================================================
// 6. SMOOTH SCROLL
// ============================================================
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            const navHeight = document.querySelector('nav').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
    });
});

// ============================================================
// 7. INIT
// ============================================================
document.addEventListener('DOMContentLoaded', loadProjects);

console.log('🚀 Maryna| Junior Front-End Developer');
console.log('📧 rimana.ca@gmail.com');
console.log('🐙 https://github.com/M4RYN4');
console.log('📦 Projects loaded from JSON file: src/data/projects.json');