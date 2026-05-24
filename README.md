# DevTracker

Modern dashboard for tracking programming studies, technologies, and academic progress.

![Next.js](https://img.shields.io/badge/Next.js-000?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![Recharts](https://img.shields.io/badge/Recharts-FF6384?style=for-the-badge)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge)

---

## Overview

DevTracker is a modern and interactive dashboard built to help developers and students monitor their learning journey.

The platform allows users to:

- Track weekly study hours
- Manage technologies and frameworks
- Monitor subject progress
- Filter technologies by category and level
- Update learning levels dynamically
- Save all data locally in the browser

---

## Features

### Dashboard
- Weekly study analytics
- Study streak tracking
- Progress overview
- Technology statistics

### Technologies
- 40+ predefined technologies
- Categories:
  - Front-end
  - Back-end
  - Database
  - Mobile
  - Tools
  - Data/AI
  - Languages
- Dynamic filters
- Search system
- Click-to-change skill level
- Add new technologies

### Subjects
- Add study subjects
- Progress tracking
- Hours studied
- Remove subjects
- Interactive sliders

### Persistence
- LocalStorage integration
- Automatic saving

### UI
- Responsive layout
- Dark mode interface
- Modern SaaS-inspired design
- Smooth scrolling navigation
- Interactive cards and hover effects

---

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts
- Lucide React

---

## Project Structure

```txt
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── Sidebar.tsx
│   ├── StatCard.tsx
│   ├── SubjectCard.tsx
│   ├── TechCard.tsx
│   ├── WeeklyChart.tsx
│   └── ui/
│
├── data/
│   └── initialData.ts
│
├── lib/
│   └── utils.ts
│
└── types/
    └── index.ts