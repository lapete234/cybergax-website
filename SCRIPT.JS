// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")

  if (hamburger && navMenu) {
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
  }

  // Contact Form Submission
  const contactForm = document.getElementById("contactForm")
  if (contactForm) {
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
        alert("Please fill in all fields.")
        return
      }

      // Simulate form submission
      alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`)
      contactForm.reset()
    })
  }

  // Pricing Toggle (Monthly/Annual)
  const pricingToggle = document.getElementById("pricingToggle")
  if (pricingToggle) {
    pricingToggle.addEventListener("change", function () {
      const monthlyPrices = document.querySelectorAll(".monthly")
      const annualPrices = document.querySelectorAll(".annual")

      if (this.checked) {
        // Show annual prices
        monthlyPrices.forEach((price) => (price.style.display = "none"))
        annualPrices.forEach((price) => (price.style.display = "inline"))
      } else {
        // Show monthly prices
        monthlyPrices.forEach((price) => (price.style.display = "inline"))
        annualPrices.forEach((price) => (price.style.display = "none"))
      }
    })
  }

  // Settings Tab Navigation
  const settingsLinks = document.querySelectorAll(".settings-link")
  const settingsTabs = document.querySelectorAll(".settings-tab")

  settingsLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetTab = this.getAttribute("data-tab")

      // Remove active class from all links and tabs
      settingsLinks.forEach((l) => l.classList.remove("active"))
      settingsTabs.forEach((t) => t.classList.remove("active"))

      // Add active class to clicked link and corresponding tab
      this.classList.add("active")
      document.getElementById(targetTab).classList.add("active")
    })
  })

  // Settings Form Submissions
  const settingsForms = document.querySelectorAll(".settings-form")
  settingsForms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      alert("Settings saved successfully!")
    })
  })

  // Smooth Scrolling for Anchor Links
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

  // Add scroll effect to navbar
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar")
    if (window.scrollY > 100) {
      navbar.style.background = "rgba(10, 10, 10, 0.98)"
    } else {
      navbar.style.background = "rgba(10, 10, 10, 0.95)"
    }
  })

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animateElements = document.querySelectorAll(
    ".feature-card, .testimonial-card, .pricing-card, .vision-card, .timeline-item",
  )
  animateElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  // Add loading animation to buttons
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      if (
        this.type === "submit" ||
        this.textContent.includes("Get Started") ||
        this.textContent.includes("Contact Sales")
      ) {
        const originalText = this.textContent
        this.textContent = "Loading..."
        this.disabled = true

        setTimeout(() => {
          this.textContent = originalText
          this.disabled = false
        }, 2000)
      }
    })
  })

  // Theme toggle functionality (for settings page)
  const themeSelect = document.getElementById("theme")
  if (themeSelect) {
    themeSelect.addEventListener("change", function () {
      const theme = this.value
      if (theme === "light") {
        document.body.style.filter = "invert(1) hue-rotate(180deg)"
      } else {
        document.body.style.filter = "none"
      }
    })
  }

  // Add typing effect to hero title
  const heroTitle = document.querySelector(".hero-title")
  if (heroTitle) {
    const text = heroTitle.innerHTML
    heroTitle.innerHTML = ""
    let i = 0

    function typeWriter() {
      if (i < text.length) {
        heroTitle.innerHTML += text.charAt(i)
        i++
        setTimeout(typeWriter, 50)
      }
    }

    setTimeout(typeWriter, 500)
  }
})

// Add some interactive effects
document.addEventListener("mousemove", (e) => {
  const cursor = document.querySelector(".cursor")
  if (!cursor) {
    const newCursor = document.createElement("div")
    newCursor.className = "cursor"
    newCursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(0,255,136,0.3) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
        `
    document.body.appendChild(newCursor)
  }

  const cursorElement = document.querySelector(".cursor")
  cursorElement.style.left = e.clientX - 10 + "px"
  cursorElement.style.top = e.clientY - 10 + "px"
})

// Add particle effect to hero section
function createParticles() {
  const hero = document.querySelector(".hero-visual")
  if (!hero) return

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement("div")
    particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--primary-color);
            border-radius: 50%;
            opacity: 0.5;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `
    hero.appendChild(particle)
  }
}

// Add CSS animation for particles
const style = document.createElement("style")
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.5; }
        50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
    }
`
document.head.appendChild(style)

// Initialize particles
setTimeout(createParticles, 1000)
