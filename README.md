# Gowtham Kishore S — Personal Portfolio Website

A premium, modern, fully responsive personal portfolio website built with **plain HTML, CSS, and JavaScript** — no frameworks, no build tools, no dependencies to install. Just open it in a browser.

Live sections: Hero, About, Skills, Projects, Education (timeline), Contact, and Footer — with a dark, glassmorphism design, scroll-triggered animations, a typing effect, animated stat counters and skill bars, a floating-particle hero background, a custom cursor, and a fully working (client-side validated) contact form.

---

## 📁 Folder Structure

```
Gowtham-Portfolio/
│
├── index.html               # Main HTML file — all page content & structure
├── style.css                # All styling: theme, layout, animations, responsiveness
├── script.js                # All interactivity: animations, form logic, effects
├── README.md                # This file
│
└── assets/
    ├── images/
    │   └── README.txt       # Notes on adding your own profile/project photos
    ├── icons/
    │   └── README.txt       # Notes on icons (Font Awesome via CDN by default)
    └── resume/
        └── Gowtham_Kishore_Resume.pdf   # Placeholder resume (replace with your real one)
```

---

## 🚀 How to Run

No installation, no server, and no build step required.

1. Download / unzip the `Gowtham-Portfolio` folder.
2. Double-click `index.html` — it will open directly in your default web browser.

That's it! The whole site — layout, styling, fonts, icons, and animations — works straight from the file system.

### Optional: run it through a local server

Opening the file directly works fine for this project, but if you ever add features that require `fetch()` calls to local files, browsers can block those under the `file://` protocol. If that happens, serve the folder locally instead:

```bash
# Python 3
cd Gowtham-Portfolio
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

or, with the VS Code "Live Server" extension, just right-click `index.html` → **Open with Live Server**.

---

## 🎨 Design System

| Element          | Value                                   |
|------------------|------------------------------------------|
| Theme            | Dark — "Subtle Elegance"                |
| Background       | `#020403` / `#141413`                   |
| Primary (rust)   | `#5F2E1B`                               |
| Secondary (slate)| `#1A2324`                               |
| Accent (bronze)  | `#C99472` (a lighter tint of the rust)  |
| Font             | Poppins (Google Fonts)                  |
| Icons            | Font Awesome 6 (via CDN)                |
| Card Style       | Glassmorphism (translucent + blur)      |

All colors, fonts, and spacing are controlled through CSS custom properties (`:root` variables) at the top of `style.css`, so you can re-theme the entire site by editing a handful of values.

---

## ✨ Features Implemented

- **Sticky, transparent navbar** that gains a frosted-glass background after scrolling, with an active-link indicator that tracks the section currently in view.
- **Animated typing effect** in the hero that cycles through role titles.
- **Scroll-progress bar** fixed to the top of the page.
- **Scroll-reveal animations** (fade-up, fade-left, fade-right, zoom-in, staggered cards) powered by `IntersectionObserver` — sections animate only once, only when they enter the viewport, and with minimal performance cost (no heavy scroll listeners).
- **Animated statistic counters** and **animated skill progress bars**, both triggered on scroll.
- **Mouse parallax** on the floating shapes in the hero section.
- **Floating particles** and an **animated gradient background** in the hero.
- **Glassmorphism cards** throughout (About, Skills, Projects, Timeline, Contact form).
- **Tilt-style hover lift** on project cards, with an image zoom effect and a reveal overlay for GitHub/Live Demo buttons.
- **Responsive timeline** for the Education section.
- **Client-side validated contact form** with inline error messages and a success confirmation (not yet wired to a backend — see below).
- **Back-to-top button** that fades in after scrolling.
- **Custom animated cursor** on desktop/mouse devices (automatically disabled on touch devices and for users with "reduce motion" enabled).
- Fully **responsive** across desktop, laptop, tablet, and mobile, with a slide-in mobile navigation menu.
- Respects `prefers-reduced-motion` — animations are minimized/disabled for users who request it at the OS level.

---

## 🔧 Customizing the Content

- **Personal info, project details, education, and contact links** all live directly in `index.html` — search for the relevant section comment (e.g. `<!-- HERO SECTION -->`) and edit the text.
- **Profile photo / project screenshots**: add image files to `assets/images/` and swap the placeholder `<div class="about-image-placeholder">` / `<div class="project-image-placeholder">` blocks for `<img>` tags pointing at your new files.
- **Resume**: replace `assets/resume/Gowtham_Kishore_Resume.pdf` with your real resume, keeping the same file name (or update the `href` in the "Download Resume" button in `index.html` if you rename it).
- **Colors/fonts**: edit the CSS variables at the top of `style.css` under `:root`.
- **Typing animation phrases**: edit the `phrases` array inside `initTypingAnimation()` in `script.js`.

## 📬 Making the Contact Form Actually Send Emails

Right now, the form validates input in the browser and shows a success message, but it does not send data anywhere (there's no backend in a plain HTML/CSS/JS project). To make it functional, you have a few easy options:

1. **[Formspree](https://formspree.io/)** — add a form action URL and it emails you submissions with no backend code needed.
2. **[EmailJS](https://www.emailjs.com/)** — call their JS SDK from `script.js` inside the form's `submit` handler to send an email directly from the browser.
3. **Your own backend** — replace the `submit` handler's success logic with a `fetch()` POST request to your API endpoint.

---

## 🧑‍💻 Browser Support

Built using modern, widely-supported CSS and JavaScript (`IntersectionObserver`, CSS custom properties, `backdrop-filter`, `clamp()`, flexbox/grid). Works in all current versions of Chrome, Edge, Firefox, and Safari. `backdrop-filter` blur has near-universal modern support; on the rare browser without it, glass cards will simply appear as solid translucent panels without the blur.

---

## 📄 License

This portfolio template was built for personal use by Gowtham Kishore S. Feel free to fork and adapt the structure for your own portfolio — just swap in your own content, images, and resume.
