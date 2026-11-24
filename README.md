# Piyush Rathour | Developer & S&AI Academic Portfolio Website

A personal developer and S&AI academic portfolio website built for **Piyush Rathour**, undergraduate student in **B.Tech Computer Science and Engineering** at **Newton School of Technology (NST)**.

Designed for the **NST S&AI Project Portfolio Evaluation (10 Marks Track)**, highlighting verified open-source contributions, software engineering projects, categorized skills with repository links, and academic credentials.

---

## 🌟 Key Features & Visual Design

- **Visual Direction:** Obsidian dark/black palette (`#050508`) paired with golden/yellow accents (`#f59e0b`, `#fbbf24`), subtle glowing ambients, and glassmorphic cards.
- **Modern Typography:** Editorial serif headings paired with clean sans-serif UI typography (`Playfair Display`, `Cormorant Garamond`, `Plus Jakarta Sans`, and `JetBrains Mono`).
- **Interactive 3D Visual Experience:** High-performance Three.js canvas featuring a rotating geometric wireframe icosahedron, orbiting satellite nodes, glowing core, and smooth mouse parallax.
- **Ambient Mouse Follower:** Soft radial glow that follows the cursor across the dark interface.
- **Animated Text Highlight:** Dynamic cycling text highlighting core specializations.
- **Centralized Data File:** All personal details, S&AI PRs, skills, and projects are centralized in `src/data/portfolioData.js`.

---

## 📋 Evaluation Rubric Alignment (10 Marks)

| Section | Mandatory Requirement | Mark Weight | Status in Portfolio |
| :--- | :--- | :---: | :---: |
| **Section 1: Hero** | "Hi, I'm Piyush Rathour", "B.Tech CSE Student \| Aspiring Software Developer", 3D visual, action buttons | — | ✅ Implemented with Three.js |
| **Section 2: About Me** | 3–5 sentence professional introduction covering degree, NST, 1st year, technical interests, career goals | **1.0 Mark** | ✅ Original academic profile |
| **Section 3: Skills** | Categorized cards (Languages, Dev Tools, Frameworks, Collaborative Tools) with clickable repo/PR links | **1.5 Marks** | ✅ All skills link to verified repos |
| **Section 4: S&AI Contributions** | Dashboard with repo name (`S&AI-Projects`), total PRs, Task IDs, PR titles, modifications, rationale, direct links | **3.0 Marks** | ✅ Expandable PR cards with rationale |
| **Section 5: Projects** | Min. 2 detailed projects with Problem, Solution, Architecture, Stack, Individual Contribution, Repo, Docs, Demo | **2.5 Marks** | ✅ Tabbed breakdown architecture |
| **Section 6: Education & Achievements** | B.Tech CSE at NST, timeline, academic accomplishments with verification links | **1.0 Mark** | ✅ Verified NST timeline |
| **Section 7: Contact** | Professional email, GitHub (`Rathor-piyush8116`), LinkedIn, clickable icons | **1.0 Mark** | ✅ Working links & interactive dispatcher |

---

## 🛠️ Technology Stack

- **Framework:** React 19
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS v4
- **3D Graphics:** Three.js
- **Animations:** Framer Motion
- **Icons:** Lucide React & Custom Brand Vectors

---

## 📁 Project Structure

```
piyush_portfolio/
├── public/
│   └── favicon.svg              # Custom gold monogram favicon
├── src/
│   ├── components/
│   │   ├── About.jsx            # Section 2: Academic Profile (1 Mark)
│   │   ├── BrandIcons.jsx       # Crisp SVG icons for GitHub & LinkedIn
│   │   ├── Contact.jsx          # Section 7: Contact Channels & Form (1 Mark)
│   │   ├── Contributions.jsx    # Section 4: S&AI Contribution Dashboard (3 Marks)
│   │   ├── Education.jsx        # Section 6: Education & Achievements (1 Mark)
│   │   ├── Footer.jsx           # Portfolio footer with academic notices
│   │   ├── Hero.jsx             # Section 1: Hero with 3D developer visual
│   │   ├── LoadingScreen.jsx    # Luxury monogram progress screen
│   │   ├── MouseFollowGlow.jsx  # Interactive cursor ambient glow
│   │   ├── Navbar.jsx           # Glassmorphic top bar with active indicator
│   │   ├── Projects.jsx         # Section 5: Featured Projects Showcase (2.5 Marks)
│   │   ├── Skills.jsx           # Section 3: Categorized Skills (1.5 Marks)
│   │   └── ThreeVisual.jsx      # Interactive 3D Three.js Polyhedron Canvas
│   ├── data/
│   │   └── portfolioData.js     # ⭐ SINGLE SOURCE OF TRUTH (All editable details)
│   ├── App.jsx                  # Main page assembler
│   ├── index.css                # Global styles, glassmorphism & gradients
│   └── main.jsx                 # React root render
├── index.html                   # HTML entry with SEO metadata & fonts
├── package.json                 # Project dependencies & scripts
├── vercel.json                  # Single Page Application routing config
└── vite.config.js               # Vite build configuration with chunk splitting
```

---

## 🚀 How to Run Locally

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/Rathor-piyush8116/piyush-portfolio.git

# Navigate into directory
cd piyush-portfolio

# Install dependencies
npm install
```

### 3. Development Server
```bash
npm run dev
```
Visit `http://localhost:5173` to view the website.

### 4. Production Build
```bash
npm run build
```
Generates optimized static output inside the `dist/` directory.

---

## ✏️ How to Update Your Information

All details are centralized in `src/data/portfolioData.js`. To add or edit:

1. **Personal Information:** Edit `personalInfo` (name, email, linkedinUrl, taglines).
2. **S&AI Contributions (3 Marks):** Add new PR objects to `saiContributions.pullRequests`:
   ```javascript
   {
     id: "pr-03",
     taskId: "TASK-SAI-103",
     prNumber: "#24",
     title: "Feature Title",
     status: "Verified & Merged",
     mergeDate: "December 2024",
     branch: "feature/your-branch",
     directPrUrl: "https://github.com/...",
     repoName: "S&AI-Projects",
     tags: ["React", "State"],
     codeModifications: "Detailed description of modified code...",
     technicalRationale: "Reason why this change was necessary...",
     filesChangedCount: 3,
     additions: 80,
     deletions: 12,
     keyFiles: ["src/..."]
   }
   ```
3. **Projects (2.5 Marks):** Add or edit projects in `projectsData`.
4. **Skills (1.5 Marks):** Ensure every skill points to a verified repository URL in `skillCategories`.

---

## 🌐 Deployment to Vercel

1. Push this repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete developer & S&AI academic portfolio"
   git push origin main
   ```
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your `piyush-portfolio` repository.
4. Framework Preset: **Vite**.
5. Click **Deploy**. Vercel will build and publish your site with a live URL.

---

© Piyush Rathour • Newton School of Technology (NST)
