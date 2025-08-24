// Sample project data
        const projects = [
            {
                id: 1,
                title: "E-Commerce Platform",
                description: "A full-stack e-commerce solution with user authentication, payment integration, and admin dashboard.",
                technologies: ["react", "nodejs", "mongodb", "javascript"],
                image: "🛒",
                liveUrl: "#",
                githubUrl: "#"
            },


            {
                id: 4,
                title: "Portfolio Website",
                description: "Responsive portfolio website showcasing projects and skills with modern design.",
                technologies: ["css", "javascript", "html"],
                image: "💼",
                liveUrl: "#",
                githubUrl: "#"
            },


        ];

        // Function to create project card HTML
        function createProjectCard(project) {
            const techTags = project.technologies.map(tech => 
                `<span class="tech-tag">${tech.charAt(0).toUpperCase() + tech.slice(1)}</span>`
            ).join('');

            return `
                <div class="project-card" data-technologies="${project.technologies.join(' ')}">
                    <div class="project-image">${project.image}</div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <div class="tech-stack">
                            ${techTags}
                        </div>
                        <div class="project-links">
                            <a href="project-detail.html?id=${project.id}" class="project-link btn-primary">View Details</a>
                            <a href="${project.githubUrl}" class="project-link btn-secondary" target="_blank">GitHub</a>
                        </div>
                    </div>
                </div>
            `;
        }

        // Function to render projects
        function renderProjects() {
            const projectsGrid = document.getElementById('projectsGrid');
            projectsGrid.innerHTML = projects.map(createProjectCard).join('');
        }

        // Function to filter projects
        function filterProjects(filterValue) {
            const projectCards = document.querySelectorAll('.project-card');
            
            projectCards.forEach(card => {
                const technologies = card.getAttribute('data-technologies');
                
                if (filterValue === 'all' || technologies.includes(filterValue)) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        }

        // Add event listeners to filter buttons
        function setupFilterButtons() {
            const filterButtons = document.querySelectorAll('.filter-btn');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    button.classList.add('active');
                    
                    // Filter projects
                    const filterValue = button.getAttribute('data-filter');
                    filterProjects(filterValue);
                });
            });
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', () => {
            renderProjects();
            setupFilterButtons();
        });