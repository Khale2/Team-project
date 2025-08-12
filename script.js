// Sample data - replace with your actual team and project information
const projects = [
    {
        title: "Notification System",
        description: "A real-time notification system that delivers updates to users via web and mobile applications, ensuring they stay informed about important events.",
        technologies: ["React Native", "Node.js", "MongoDB", "AWS"]
    },
    {
        title: "Static web application",
        description: "A static web application that serves as a portfolio for showcasing projects and skills.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"]
    },
    {
        title: "AI Chatbot for Customer Support",
        description: "An AI-powered chatbot designed to assist customers with their inquiries and provide instant support.",
        technologies: ["Vue.js", "Express.js", "MySQL", "Chart.js"]
    }
];

const teamMembers = [
    {
        name: "Prosper Agada",
        role: "DevOps Engineer",
        description: "Passionate DevOps engineer with a knack for automating processes and improving system reliability. Loves working with cloud technologies.",
        image: "images/team/prosper.jpeg",
        linkedin: "www.instagram.com/nvnelvis",
        instagram: "https://instagram.com/prosperagada"
    },
    {
        name: "Merilyne Fonyuy",
        role: "DevOps/Cloud Engineer",
        description: "Cloud enthusiast with expertise in deploying scalable applications. Enjoys optimizing infrastructure and ensuring high availability.",
        image: "images/team/merilyne.jpeg",
        linkedin: "https://www.linkedin.com/in/fonyuy-merilyne-a52516227",
        instagram: "https://instagram.com/merilynefonyuy"
    },
    {
        name: "Elvis Chiella",
        role: "DevOps Engineer",
        description: "DevOps engineer focused on continuous integration and delivery. Loves to streamline development workflows and enhance team productivity.",
        image: "images/team/elvis.jpeg",
        linkedin: "https://www.linkedin.com/in/chiella-elvis-bemnji-56401b84/",
        instagram: "https://instagram.com/elvischiella"
    },
    {
        name: "Ntseze Nelvis",
        role: "DevOps Engineer",
        description: "Dedicated DevOps engineer with a strong background in automation and cloud services. Enjoys building robust CI/CD pipelines.",
        image: "images/team/nelvis.jpeg",
        linkedin: "https://www.linkedin.com/in/ntsezenelvis/",
        instagram: "www.instagram.com/nvnelvis"
    }
];

// Function to create project cards
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    const techTags = project.technologies.map(tech => 
        `<span class="tech-tag">${tech}</span>`
    ).join('');
    
    card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-tech">
            ${techTags}
        </div>
    `;
    
    // Add click animation
    card.addEventListener('click', () => {
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
    });
    
    return card;
}

// Function to create team member cards
function createTeamCard(member) {
    const card = document.createElement('div');
    card.className = 'team-card';
    
    const socialLinks = [];
    if (member.linkedin) socialLinks.push(`<a href="${member.linkedin}" target="_blank" title="LinkedIn"><svg width="24" height="24" viewBox="0 0 24 24" fill="#0077B5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>`);
    if (member.instagram) socialLinks.push(`<a href="${member.instagram}" target="_blank" title="Instagram"><svg width="24" height="24" viewBox="0 0 24 24" fill="url(#instagram-gradient)"><defs><linearGradient id="instagram-gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f09433"/><stop offset="25%" stop-color="#e6683c"/><stop offset="50%" stop-color="#dc2743"/><stop offset="75%" stop-color="#cc2366"/><stop offset="100%" stop-color="#bc1888"/></linearGradient></defs><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>`);
    
    card.innerHTML = `
        <img src="${member.image}" alt="${member.name}" class="team-photo">
        <h3>${member.name}</h3>
        <div class="team-role">${member.role}</div>
        <p>${member.description}</p>
        <div class="social-links">${socialLinks.join('')}</div>
    `;
    
    return card;
}

// Function to load projects
function loadProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

// Function to load team members
function loadTeam() {
    const teamGrid = document.getElementById('teamGrid');
    teamMembers.forEach(member => {
        const teamCard = createTeamCard(member);
        teamGrid.appendChild(teamCard);
    });
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add scroll effect to header
function setupHeaderScroll() {
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
}

// Create floating particles
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.body.appendChild(particlesContainer);
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 6 + 2;
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 3 + 6;
        const delay = Math.random() * 2;
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = startX + 'px';
        particle.style.bottom = '-10px';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, (duration + delay) * 1000);
    }
    
    // Create initial particles
    for (let i = 0; i < 50; i++) {
        setTimeout(() => createParticle(), i * 100);
    }
    
    // Continue creating particles
    setInterval(createParticle, 300);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadTeam();
    setupSmoothScrolling();
    setupHeaderScroll();
    createParticles();
    
    // Add fade-in animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    document.querySelectorAll('.projects, .team, .contact').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});