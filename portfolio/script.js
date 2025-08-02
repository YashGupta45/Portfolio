// Theme Toggle with Enhanced Slide Animation
const themeToggle = document.getElementById("theme-toggle")
const body = document.body

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem("theme") || "dark"
body.setAttribute("data-theme", currentTheme)

themeToggle.addEventListener("click", () => {
  const currentTheme = body.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"

  body.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)

  // Update navbar background immediately
  updateNavbarBackground()

  // Add click animation
  themeToggle.style.transform = "scale(0.9)"
  setTimeout(() => {
    themeToggle.style.transform = "scale(1)"
  }, 150)
})

// Enhanced Navbar Background on Scroll
function updateNavbarBackground() {
  const navbar = document.querySelector(".navbar")
  const currentTheme = body.getAttribute("data-theme")

  if (window.scrollY > 50) {
    if (currentTheme === "light") {
      navbar.style.background = "rgba(255, 255, 255, 0.98)"
    } else {
      navbar.style.background = "rgba(51, 51, 51, 0.98)"
    }
  } else {
    if (currentTheme === "light") {
      navbar.style.background = "rgba(255, 255, 255, 0.95)"
    } else {
      navbar.style.background = "rgba(51, 51, 51, 0.95)"
    }
  }
}

window.addEventListener("scroll", updateNavbarBackground)

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Enhanced Typing Animation
const typingText = document.querySelector(".typing-text")
const texts = [
  "Computer Science Student",
  "Web Developer",
  "Data Science Enthusiast",
  "Problem Solver",
  "Tech Innovator",
  "SAP Developer",
]
let textIndex = 0
let charIndex = 0
let isDeleting = false

function typeWriter() {
  const currentText = texts[textIndex]

  if (isDeleting) {
    typingText.textContent = currentText.substring(0, charIndex - 1)
    charIndex--
  } else {
    typingText.textContent = currentText.substring(0, charIndex + 1)
    charIndex++
  }

  let typeSpeed = isDeleting ? 50 : 100

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2000 // Pause at end
    isDeleting = true
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false
    textIndex = (textIndex + 1) % texts.length
    typeSpeed = 500 // Pause before starting new text
  }

  setTimeout(typeWriter, typeSpeed)
}

// Start typing animation when page loads
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(typeWriter, 1000) // Start after 1 second
})

// Counter Animation
function animateCounters() {
  const counters = document.querySelectorAll(".counter")

  counters.forEach((counter) => {
    const target = Number.parseFloat(counter.getAttribute("data-target"))
    const increment = target / 100
    let current = 0

    const updateCounter = () => {
      if (current < target) {
        current += increment
        counter.textContent = current.toFixed(1)
        setTimeout(updateCounter, 20)
      } else {
        counter.textContent = target.toFixed(1)
      }
    }

    updateCounter()
  })
}

// Enhanced Intersection Observer for Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")

      // Trigger specific animations
      if (entry.target.classList.contains("about-stats")) {
        setTimeout(animateCounters, 500)
      }

      // Stagger animation for project cards
      if (entry.target.classList.contains("projects-grid")) {
        const cards = entry.target.querySelectorAll(".project-card")
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("visible")
          }, index * 100)
        })
      }

      // Stagger animation for skill logos
      if (entry.target.classList.contains("skill-category")) {
        const logos = entry.target.querySelectorAll(".skill-logo")
        logos.forEach((logo, index) => {
          setTimeout(() => {
            logo.style.opacity = "0"
            logo.style.transform = "translateY(20px)"
            logo.style.transition = "all 0.5s ease"
            setTimeout(() => {
              logo.style.opacity = "1"
              logo.style.transform = "translateY(0)"
            }, index * 50)
          }, 200)
        })
      }
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  // Add animation classes to elements
  const animatedElements = document.querySelectorAll(
    ".hero-content, .hero-image, .about-content, .section-title, .about-stats, .skills-container, .projects-grid, .timeline, .contact-content",
  )

  animatedElements.forEach((el) => {
    el.classList.add("fade-in")
    observer.observe(el)
  })

  // Observe individual skill categories
  document.querySelectorAll(".skill-category").forEach((category) => {
    observer.observe(category)
  })

  // Timeline items animation
  document.querySelectorAll(".timeline-item").forEach((item, index) => {
    item.classList.add(index % 2 === 0 ? "slide-in-left" : "slide-in-right")
    observer.observe(item)
  })

  // Project cards individual animation
  document.querySelectorAll(".project-card").forEach((card) => {
    card.classList.add("fade-in")
    observer.observe(card)
  })
})

// Contact Form Handling
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form data
  const formData = new FormData(contactForm)
  const name = formData.get("name")
  const email = formData.get("email")
  const subject = formData.get("subject")
  const message = formData.get("message")

  // Simple validation
  if (!name || !email || !subject || !message) {
    showNotification("Please fill in all fields", "error")
    return
  }

  if (!isValidEmail(email)) {
    showNotification("Please enter a valid email address", "error")
    return
  }

  // Simulate form submission
  showNotification("Message sent successfully! I'll get back to you soon.", "success")
  contactForm.reset()
})

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function showNotification(message, type) {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.textContent = message

  // Style the notification
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        ${type === "success" ? "background: #10b981;" : "background: #ef4444;"}
    `

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(400px)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger")
const navMenu = document.querySelector(".nav-menu")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Enhanced Active Navigation Highlighting
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]")
  const navLinks = document.querySelectorAll(".nav-link")

  let current = ""

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight

    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})

// Add scroll-to-top button
const scrollToTopBtn = document.createElement("button")
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>'
scrollToTopBtn.className = "scroll-to-top"
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border: none;
    border-radius: 50%;
    background: var(--gradient);
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: var(--shadow);
`

document.body.appendChild(scrollToTopBtn)

// Show/hide scroll-to-top button
window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.opacity = "1"
    scrollToTopBtn.style.visibility = "visible"
  } else {
    scrollToTopBtn.style.opacity = "0"
    scrollToTopBtn.style.visibility = "hidden"
  }
})

// Scroll to top functionality
scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// Enhanced hover effects for project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)"
  })
})

// Parallax Effect for Hero Section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")
  const heroContent = document.querySelector(".hero-content")

  if (hero && heroContent && scrolled < hero.offsetHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`
  }
})

// Initialize everything when page loads
document.addEventListener("DOMContentLoaded", () => {
  console.log("Enhanced Portfolio loaded successfully!")

  // Set initial navbar background
  updateNavbarBackground()

  // Initialize skill logo animations
  document.querySelectorAll(".skill-logo").forEach((logo) => {
    logo.style.opacity = "1"
    logo.style.transform = "translateY(0)"
  })
})

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})
