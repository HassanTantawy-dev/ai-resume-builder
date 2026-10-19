# AI Resume Builder

A modern and responsive Resume Builder application that helps users create professional resumes through an intuitive form-based interface with a real-time resume preview.

##  Screenshots

### Resume Builder Interface

![Resume Builder Interface](/frontend/screenshots/resume-builder.png)

### Live Resume Preview

![Resume Preview](./frontend/screenshots/resume-preview.png)

### Resume Builder Interface

![Resume Preview](./frontend/screenshots/resume-preview2.png)


##  Features

- **Real-Time Preview:** See resume changes instantly while editing.
- **PDF Export:** Download a crisp, print-ready A4 PDF with a single click, dynamic filename (`<Name>.pdf`), and page-break protection.
- **Personal Information:** Add contact details and professional information.
- **Professional Summary:** Write a concise introduction about your career.
- **Work Experience:** Add relevant work experience and responsibilities.
- **Education:** Include academic qualifications and educational background.
- **Skills Management:** Add and remove individual skills dynamically.
- **Awards & Activities:** Showcase achievements and extracurricular activities.
- **Target Job:** Specify the position you are preparing your resume for.
- **Reusable Components:** Maintain a clean and organized React component structure.
- **Responsive Interface:** Designed to provide a user-friendly experience across different screen sizes.

##  Tech Stack

- **React.js** — Building reusable UI components.
- **JavaScript (ES6+)** — Application logic and interactive functionality.
- **Bootstrap** — Responsive layout and styling.
- **CSS3** — Custom interface and print-ready styling.
- **Bootstrap Icons** — Interface icons.
- **html2pdf.js** — High-resolution client-side PDF generation.

##  Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### Installation & Running

**1. Clone the repository**

```bash
git clone https://github.com/hassan4366/Ai-Resume-Bulider.git
```

**2. Navigate to the project directory**

```bash
cd Ai-Resume-Bulider
```

**3. Install dependencies**

```bash
cd frontend
npm install
```

**4. Start the development server**

```bash
npm start
```

> Alternatively, you can run `npm start` directly from the root project folder.

Open [http://localhost:3000](http://localhost:3000) in your browser.

##  Project Structure

```text
Ai-Resume-Bulider/
├── public/

src/
├── App.js
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ResumeForm.jsx
│   ├── ResumePreview.jsx
│   ├── FormSection.jsx
│   └── SectionHeading.jsx
├── pages/
│   ├── Home.jsx
│   └── Builder.jsx
├── hooks/
│   └── useResume.js
└── utils/
    ├── initialResume.js
    └── resumeHelpers.js
├── package.json
└── README.md
```

## Project Goals

This project focuses on building a practical React application while applying component-based architecture, reusable UI elements, state management, and dynamic form handling.
