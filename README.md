# ResearchConnect — Student Research Opportunity Platform

Built for the **Google Developer Groups on Campus, COMSATS Lahore 48-Hour Hackathon**.

---

## Problem Statement

Undergraduate students—especially those without prior publications or faculty connections—rarely know how to enter academic research. At the same time, university professors, postgraduate researchers, and thesis students struggle to recruit reliable research assistants and verified survey participants across campus departments.

## Proposed Solution

**ResearchConnect** bridges students and academic researchers in a dedicated collaboration workspace:

1. **Start Your Research Journey (Beginner-Friendly Track)**: Highlights mentored assistantships explicitly welcoming first-time student researchers (*Beginner Friendly*, *No Previous Experience Required*, *Mentorship Available*).
2. **Searchable Research Opportunity Board**: Filter projects by academic domain, required skills, experience level, work mode (Remote / On-site / Hybrid), and compensation (Paid / Voluntary).
3. **Structured Application & Review Workflow**: Students submit one focused statement of interest and track statuses (*Pending*, *Under Review*, *Accepted*, *Rejected*). Researchers review applicant profiles and update decisions in a unified queue.
4. **Academic Survey Hub**: Connects student researchers needing study participants with campus respondents, complete with target eligibility criteria, estimated completion times, and an explicit **Informed Consent & Ethics** confirmation gate.

---

## Core Modules Implemented

- **Homepage & Onboarding**: Value proposition, role selection (*Student* / *Researcher*), beginner-friendly showcase, interactive category directory, and live recently published projects.
- **Student Dashboard & Profile**: Personalized recommendations matched to student interests and skills, application status breakdown, active surveys, and editable academic profile.
- **Research Opportunities & Application Workflow**: Full project details, objectives, eligibility, application submission, and status tracking.
- **Researcher Dashboard & Project Management**: Publish new opportunities, view applicant counts per project, close or reopen listings, inspect applicant profiles, and update application statuses.
- **Research Survey Hub**: Browse and filter studies, inspect participant eligibility, open external questionnaires, track completed surveys, and publish new studies with informed-consent verification.

---

## Technology Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling & Icons**: Tailwind CSS v4, Lucide Icons
- **Persistence**: Persistent Browser Storage (`localStorage` Demo Mode) with a service layer structured for Supabase integration (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
- **Deployment Target**: Vercel (`vercel.json` included for SPA routing)

---

## Local Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on port 3000
npm run dev

# 3. Type-check and create a production build
npm run lint
npm run build
```

---

## Environment Variables

Copy `.env.example` to `.env` if connecting an external Supabase project:

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Optional | Your Supabase project URL. If omitted, the app runs in persistent Demo Mode via `localStorage`. |
| `VITE_SUPABASE_ANON_KEY` | Optional | Public Supabase anonymous key for client-side auth and database queries. |

---

## Demo Mode & Role Switching

No login barrier is required during evaluation:

- Use the **Student | Researcher** switcher in the top workspace bar (or the onboarding buttons on the homepage) to test both user journeys immediately.
- **Student Persona**: *Ayesha Tariq* (`BS Computer Science · 5th Semester · COMSATS University Islamabad, Lahore Campus`)
- **Researcher Persona**: *Dr. Salman Mahmood* (`Assistant Professor · Department of Management Sciences · COMSATS University Islamabad, Lahore Campus`)
- All newly published opportunities, submitted applications, status updates, survey completions, and profile edits persist across page refreshes. Use **Reset Demo** in the workspace bar at any time to restore the original sample dataset.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Optionally configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Environment Variables.
4. Deploy—`vercel.json` automatically routes all client views to `index.html`.
