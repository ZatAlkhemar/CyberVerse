# CyberVerse

## Learn. Practice. Investigate.

CyberVerse is an interactive cybersecurity learning platform designed to help learners move beyond theoretical knowledge and develop practical cybersecurity skills through interactive lessons, quizzes, CTF challenges, and SOC-style investigation simulations.

## About the Project

Many cybersecurity learners depend mainly on videos and theoretical courses, which can make it difficult to apply what they learn in practical scenarios.

CyberVerse addresses this gap by providing an interactive learning environment where users can learn cybersecurity concepts, test their knowledge, solve challenges, investigate simulated incidents, and track their learning progress.

## Key Features

### Interactive Academy

Structured cybersecurity courses and lessons designed for beginners and learners who want to strengthen their practical knowledge.

### Interactive Quizzes

Test knowledge after completing lessons with interactive questions and immediate feedback.

### CTF Challenges

Practice cybersecurity concepts through Capture The Flag challenges in a controlled educational environment.

### SOC Investigation Simulation

Investigate simulated security incidents and practice the workflow of a Security Operations Center.

### Gamification

Earn XP, level up, unlock achievements, and stay motivated throughout the learning journey.

### Progress Tracking

Track completed courses, lessons, quizzes, challenges, and overall learning progress.

### Certificates

Earn certificates after completing learning paths and required activities.

### User Dashboard

A centralized dashboard for courses, quizzes, CTF challenges, simulations, achievements, reports, and settings.

## Technology Stack

Frontend:

* React
* TypeScript
* TanStack Router
* TanStack Start
* Tailwind CSS
* Lucide React

State and Data:

* TanStack Query
* Custom CyberVerse Store
* Zod

UI:

* Radix UI
* Sonner
* Recharts

Development:

* Vite
* ESLint
* Prettier
* npm

Deployment:

* Cloudflare

## Project Structure

```text
CyberVerse/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   ├── cyber/
│   │   ├── dashboard/
│   │   ├── site/
│   │   └── ui/
│   ├── hooks/
│   ├── lib/
│   │   ├── cyber-data.ts
│   │   ├── cyber-store.tsx
│   │   └── utils.ts
│   ├── routes/
│   ├── router.tsx
│   ├── server.ts
│   ├── start.ts
│   └── styles.css
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/ZatAlkhemar/CyberVerse.git
```

### Navigate to the Project

```bash
cd CyberVerse
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

## Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Available Scripts

| Command             | Description                       |
| ------------------- | --------------------------------- |
| `npm run dev`       | Start the development server      |
| `npm run build`     | Build the project for production  |
| `npm run build:dev` | Build using development mode      |
| `npm run preview`   | Preview the production build      |
| `npm run lint`      | Run ESLint                        |
| `npm run format`    | Format the project using Prettier |

## Target Users

CyberVerse is designed for:

* Cybersecurity beginners
* Cybersecurity students
* Self-learners
* Instructors
* Training programs and educational organizations

## Learning Journey

The CyberVerse learning experience follows a practical learning path:

```text
Learn
  ↓
Practice
  ↓
Test
  ↓
Investigate
  ↓
Earn XP
  ↓
Level Up
  ↓
Develop Practical Skills
```

## Security Philosophy

CyberVerse provides a safe educational environment for cybersecurity practice.

The platform uses simulated scenarios and controlled challenges to help learners understand cybersecurity concepts without interacting with real-world systems.

## Future Improvements

Future versions of CyberVerse may include:

* Real-time SOC dashboards
* Advanced incident response scenarios
* More CTF challenges
* AI-powered learning assistance
* Instructor dashboards
* Advanced learning analytics
* Cloud-based user accounts
* Expanded certification paths

## Project Vision

CyberVerse aims to make cybersecurity education more practical and engaging by transforming passive learning into an interactive experience.

Learn cybersecurity. Practice it. Investigate it. Master it.

## Project Team

CyberVerse is a collaborative graduation project focused on improving cybersecurity education through interactive learning and practical training.
