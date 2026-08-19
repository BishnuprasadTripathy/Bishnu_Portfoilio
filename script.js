/* ==========================================================================
   Bishnu Prasad Tripathy - Portfolio JavaScript
   Theme Switching, Typewriter Effect, Skill Filtering, Modal Dialogs, Toast
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initTypewriter();
  initMobileMenu();
  initSkillFilters();
  initModalFallback();
  initActiveNav();
});

/* --- Theme Switcher (Dark/Light Mode) --- */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('bpt-portfolio-theme');
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('bpt-portfolio-theme', newTheme);
    showToast(`Switched to ${newTheme} mode`);
  });
}

/* --- Hero Section Typewriter Effect --- */
function initTypewriter() {
  const typewriterElement = document.getElementById('typewriter');
  if (!typewriterElement) return;

  const words = [
    'Java Full Stack Web Apps',
    'Spring Boot REST APIs',
    'Clean & Performant Backend Logic',
    'Optimized MySQL Databases',
    'Responsive User Interfaces'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 90;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typeSpeed = 1800; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* --- Mobile Menu Navigation Toggle --- */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const isActive = navLinks.classList.contains('active');
    menuBtn.innerHTML = isActive ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });

  // Close menu when link is clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

/* --- Skill Category Filter --- */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

/* --- Project Detail Modals --- */
const projectData = {
  cab: {
    title: "Online Cab Booking System",
    year: "2025",
    role: "Java Full Stack Developer",
    stack: ["Java", "Spring Boot", "JDBC", "Servlets", "MySQL", "HTML5", "CSS3", "JavaScript"],
    overview: "A comprehensive taxi booking platform engineered with a clean multi-tiered Java backend architecture. Supports three distinct user roles (Customer, Driver, Admin) with granular security and automated ride dispatch operations.",
    features: [
      "Role-Based Authentication: Separate login flows & session management for Customers, Drivers, and Administrators.",
      "Ride Dispatch & Assignment: REST-style endpoints for placing ride requests, auto-assigning nearby available drivers, and real-time status updates.",
      "Database Optimization: Indexed MySQL queries for distance calculations and ride matching, cutting dispatch manual effort.",
      "Interactive Dashboard: Intuitive UI for tracking trip history, calculating fare estimates, and viewing earnings."
    ],
    architecture: "Built with Spring Boot controller endpoints handling HTTP requests, JDBC/DAO persistence layers executing prepared SQL queries against MySQL, and responsive HTML5/JS views."
  },
  hospital: {
    title: "Hospital Management System",
    year: "2026",
    role: "Java Full Stack Developer",
    stack: ["Java", "Spring Boot", "Hibernate ORM", "JDBC", "MySQL", "HTML5", "CSS3", "JavaScript"],
    overview: "An integrated healthcare management solution designed to streamline hospital operations, patient medical records, doctor appointment scheduling, and automated billing statement generation.",
    features: [
      "Patient Record Management: Complete digital medical history, diagnosis logs, and secure patient lookup.",
      "Doctor Schedule & Appointments: Dynamic calendar slot booking preventing overlapping appointments.",
      "Hibernate ORM Integration: Replaced boilerplate SQL queries with Hibernate entity mappings and HQL queries, improving code maintainability.",
      "Automated Billing System: Generates detailed breakdown receipts for consultation fees, medicines, and bed charges."
    ],
    architecture: "Leverages Spring Boot for core business logic, Hibernate ORM for entity-relationship mapping, MySQL database for persistent storage, and responsive front-end components."
  }
};

function openProjectModal(projectId) {
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const data = projectData[projectId];

  if (!modal || !modalBody || !data) return;

  const stackHtml = data.stack.map(tech => `<span class="tech-tag">${tech}</span>`).join(' ');
  const featuresHtml = data.features.map(f => `<li>${f}</li>`).join('');

  modalBody.innerHTML = `
    <span class="modal-header-tag">${data.role} • ${data.year}</span>
    <h2 class="modal-title" id="modal-title">${data.title}</h2>
    <div class="project-tech-tags" style="margin-bottom: 20px;">${stackHtml}</div>
    
    <h3 class="modal-section-title"><i class="fa-solid fa-file-text"></i> Overview</h3>
    <p style="color: var(--text-secondary); margin-bottom: 20px;">${data.overview}</p>

    <h3 class="modal-section-title"><i class="fa-solid fa-list-check"></i> Key Implementation Features</h3>
    <ul class="modal-list">${featuresHtml}</ul>

    <h3 class="modal-section-title"><i class="fa-solid fa-sitemap"></i> Technical Architecture</h3>
    <p style="color: var(--text-secondary); margin-bottom: 24px;">${data.architecture}</p>

    <div style="display: flex; gap: 12px; margin-top: 24px;">
      <a href="https://github.com/BishnuprasadTripathy" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        <i class="fa-brands fa-github"></i> View GitHub Repository
      </a>
      <button class="btn btn-secondary btn-sm" onclick="closeProjectModal()">Close</button>
    </div>
  `;

  modal.showModal();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.close();
}

/* --- Backdrop Light-Dismiss Fallback for Browsers lacking closedby --- */
function initModalFallback() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    modal.addEventListener('click', (event) => {
      if (event.target !== modal) return;
      const rect = modal.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (isDialogContent) return;
      modal.close();
    });
  }
}

/* --- Copy to Clipboard Functionality --- */
function copyToClipboard(text, successMessage) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMessage || 'Copied to clipboard!');
    }).catch(() => {
      fallbackCopyText(text, successMessage);
    });
  } else {
    fallbackCopyText(text, successMessage);
  }
}

function fallbackCopyText(text, successMessage) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(successMessage || 'Copied to clipboard!');
  } catch (err) {
    showToast('Failed to copy');
  }
  document.body.removeChild(textArea);
}

/* --- Toast Notification Controller --- */
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* --- Contact Form Handling --- */
function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;

  if (!name || !email) return;

  showToast(`Thank you, ${name}! Your message has been sent.`);
  document.getElementById('contact-form').reset();
}

/* --- Active Navigation Item Observer --- */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}
