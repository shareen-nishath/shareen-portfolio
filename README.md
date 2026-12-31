# Shareen Nishath S — Portfolio Website

Personal portfolio website for **Shareen Nishath S**, a B.Tech Artificial Intelligence & Data Science student and aspiring AI/ML Engineer based in Chennai, India.

Built with pure **HTML5, CSS3, and vanilla JavaScript** — zero build step, fast loading, fully mobile responsive, and ready to deploy directly to **GitHub Pages** or **Netlify**.

## Live Links
- **GitHub Repository:** https://github.com/shareen-nishath/shareen-portfolio
- **GitHub Pages:** https://shareen-nishath.github.io/shareen-portfolio/
- **LinkedIn:** https://www.linkedin.com/in/shareen-nishath-4a4559222/
- **Email:** shareennishath02@gmail.com

## Highlights & Features
- **Preserved Theme:** Deep midnight navy (`#0b1020`) with soft violet (`#9c8cff`) and subtle teal (`#2f9fae`) accents, glassmorphic cards, and cursor spotlight glow.
- **Interactive Animations:**
  - Neural constellation background canvas (respects `prefers-reduced-motion`)
  - Typewriter rotating hero role subtitle & shimmering gradient headline
  - 3D-tilt hero profile card with floating chips and `profile.py` snapshot
  - Scroll progress bar, back-to-top circular progress ring & scroll-spy navigation
  - Animated count-up KPIs, infinite tech marquee & scroll-linked experience timeline rail
- **Full Resume Showcase:**
  - **About & Snapshot:** Academic summary, KPI bento grid, location & languages spoken
  - **Technical Skills:** 6 filterable categories (`Programming`, `AI / ML / Vision`, `Data Analysis`, `Frameworks`, `Backend & Databases`, `Tools`)
  - **Projects:** Filterable showcase with custom visual thumbnails and an interactive **Case Study Modal** (architecture flow + details) for:
    - *Multi-Object Tracking & Counting System (MOT Counter)* — Python, YOLOv8, ByteTrack, OpenCV, Streamlit
    - *Loan Approval Predictor* — Python, Pandas, Scikit-learn, FastAPI, Streamlit
    - *E-Commerce Web Application* — React.js, Tailwind CSS, Strapi, SQLite
  - **Experience:** Internship timeline for *StayIn Digital*, *Data Patterns*, and *Evoulth Digital*
  - **Education & Certifications:** B.Tech (9.0 GPA), HSC (88%), and a dedicated **Certifications Gallery** featuring 6 digitally enhanced certificates with a click-to-view lightbox viewer (Prev/Next navigation & full-size view) plus pending status for Business Toys School (*AI and Generative AI*)
  - **Interactive Printable Resume (`resume.html`):** Dark/Light print preview toggle with single-page A4 Print-to-PDF layout
- **Mobile Responsive:** Optimized for phones (`320px+`), tablets, and notched devices with a slide-out drawer, swipeable filter tabs, compact `2×2` stats grid, iOS safe-area insets, and `16px` form inputs.
- **Zero-Backend Contact:** One-click email copy with toast notification and a `mailto:` quick message composer.

## Project Structure
```text
shareen-portfolio/
├── index.html    # Main portfolio page
├── style.css     # Theme, animations & responsive styles
├── script.js     # Interactivity, canvas, filters, modal & copy helpers
├── resume.html   # Interactive web resume with A4 print/PDF support
├── assets/       # Custom project visuals & enhanced certificates/
│   └── certificates/
└── README.md     # Project documentation
```

## Run Locally
Double-click `index.html` to open it in your browser, **or** run a local static server:

```bash
python -m http.server 8000
```

Then visit:
- Portfolio: `http://localhost:8000`
- Resume: `http://localhost:8000/resume.html`

## Deployment

### GitHub Pages
1. Open the repository on GitHub → **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/(root)`, then click **Save**.

### Netlify
- **Continuous Deployment (Recommended):** Link `shareen-nishath/shareen-portfolio` (`main` branch, publish directory `.`) so every `git push` auto-deploys.
- **Manual Update:** Open your site in Netlify → **Deploys** and drag the project folder onto the upload area to refresh the existing URL.

## Author
**Shareen Nishath S** — AI & Data Science · Triplicane, Chennai
- GitHub: [@shareen-nishath](https://github.com/shareen-nishath)
- LinkedIn: [Shareen Nishath](https://www.linkedin.com/in/shareen-nishath-4a4559222/)
