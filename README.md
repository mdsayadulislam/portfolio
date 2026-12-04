# Md Sayadul Islam — Developer Portfolio

A modern, responsive personal developer portfolio built with pure **HTML5, CSS3, and Vanilla JavaScript** (no external frameworks).

**Live Demo:** https://portfolio-puce-rho-41.vercel.app/

## Features

- **Dark / Light Mode Toggle:** Defaults to a sleek dark theme (`#0b1116` background, `#16202a` card surface, `#10b981` emerald accent) with preference persisted in `localStorage`.
- **Sticky Glassmorphic Navbar:** Smooth scrolling, active section highlighting via `IntersectionObserver`, and a responsive mobile hamburger menu.
- **Interactive Project Filtering:** Filter featured projects between `All`, `Web & App`, and `Hardware & Robotics`.
- **Scroll-Reveal Animations:** Subtle fade-in transitions using `IntersectionObserver` with `prefers-reduced-motion` support.
- **One-Click Copy Email:** Copies `mdsayadulislamsayad2626@gmail.com` to the clipboard with a live toast notification.
- **Dynamic Footer Year:** Automatically displays the current year.

## Project Structure

```text
.
├── index.html      # Semantic HTML5 markup and portfolio content
├── style.css       # Design tokens, dark/light themes, responsive grid & animations
├── script.js       # Theme toggle, mobile nav, scroll spy, project filter & toast
├── profile.jpg     # Profile photo displayed in the hero section (add your photo here)
└── README.md       # Setup and deployment instructions
```

## Local Setup

1. Ensure `profile.jpg` is placed in the root directory alongside `index.html`.
2. Open `index.html` directly in your browser, or run a local static server:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. **Initialize Git & Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/mdsayadulislam/<repo-name>.git
   git push -u origin main
   ```
   *(Tip: Name the repository `mdsayadulislam.github.io` to host it at `https://mdsayadulislam.github.io`.)*

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub.
   - Navigate to **Settings** → **Pages**.
   - Under **Build and deployment**, select **Deploy from a branch**.
   - Choose the `main` branch and `/ (root)` folder, then click **Save**.
   - Your portfolio will be live within a minute or two.
