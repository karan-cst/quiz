# SafeLearn Quiz App

Production-grade React + Vite quiz app for workplace safety certification.

## Tech Stack
- React 18 + Vite
- Tailwind CSS v3
- Lucide React (icons)
- Google Fonts: Syne + DM Sans

## Project Structure
```
src/
├── data/modules.js             # 7 modules: video, transcript, questions
├── hooks/
│   ├── useQuiz.js              # Quiz state machine
│   └── useModuleProgress.js   # Completion tracking
├── components/
│   ├── Header/                 # Sticky header with progress bar
│   ├── ModuleSidebar/          # Responsive sidebar (drawer on mobile)
│   ├── VideoPlayer/            # Video placeholder
│   ├── Transcript/             # Show more / hide
│   ├── Quiz/                   # MCQ + results screen
│   └── ModuleView/             # Composes all module components
├── pages/QuizPage/             # Main page layout
└── index.css                  # Tailwind + base styles
```

## Setup
```bash
npm install
npm run dev        # localhost:5173
npm run build      # production build
```

## Adding Login / Welcome / T&C pages
1. npm install react-router-dom
2. Add routes in App.jsx
3. Create src/pages/LoginPage, WelcomePage, TermsPage
