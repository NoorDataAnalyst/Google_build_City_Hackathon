# ResearchConnect 

### Making Academic Research Accessible to Every Student

**ResearchConnect** is a student-focused academic research collaboration platform that connects university students with professors, postgraduate researchers, research opportunities, and academic studies.

Built for the **Google Developer Groups (GDG) on Campus – COMSATS Lahore | Problem to Product 48-Hour Hackathon 2026**.

<p align="center">
  <a href="https://researchconnect.ai.studio/"><strong>🚀 Explore the Live Application</strong></a>
</p>

---

## 1. The Problem

Research is an essential part of academic and professional development. However, gaining practical research experience remains challenging for many undergraduate students, particularly those who have never participated in a research project or lack connections with faculty members and established researchers.

Students often face several barriers:

- **Limited Access to Opportunities:** Students struggle to discover research assistantships, internships, and collaborative academic projects.
- **Lack of Research Exposure:** Many undergraduate students want to enter research but do not know where to begin, how to approach researchers, or what skills are required.
- **Experience Barriers:** Research opportunities frequently expect previous experience, making it difficult for beginners to get their first opportunity.
- **Research Recruitment Challenges:** Professors, postgraduate students, and independent researchers need capable research assistants to support their academic work.
- **Difficulty Finding Survey Participants:** Students conducting academic studies often struggle to reach suitable respondents for questionnaires and surveys.

As a result, students miss opportunities to develop research skills, work with experienced researchers, and build meaningful academic portfolios.

## 2. Our Proposed Solution

**ResearchConnect** bridges the gap between aspiring student researchers and the academic research community through a centralized collaboration platform.

It provides an accessible space where students can discover research opportunities, apply for projects, gain practical exposure, and participate in academic studies.

Our approach focuses on making research accessible not only to experienced students but also to those taking their very first steps into academic research.

### Our Core Approach

| User Group | What ResearchConnect Offers |
|---|---|
| Undergraduate Students | Research opportunities, internships, mentorship, and collaborative projects |
| Professors & Faculty | Access to undergraduate research assistants and student collaborators |
| Postgraduate Researchers | Support with research tasks and participant recruitment |
| Student Researchers | A platform to distribute surveys and recruit suitable respondents |

---

## 3. Key Features

### 3.1 Start Your Research Journey

**Research experience should not be a prerequisite for getting your first research opportunity.**

ResearchConnect prioritizes beginner-friendly opportunities that encourage students with little or no previous research exposure to participate in academic projects.

Opportunities can be identified through labels such as:

- Beginner Friendly
- No Previous Experience Required
- Mentorship Available
- Student Collaboration

This helps students discover opportunities that match their current academic level and encourages them to develop research skills through practical participation.

### 3.2 Research Opportunity Discovery

A centralized and searchable research opportunity board allows students to explore academic projects across multiple disciplines.

**Research domains include:**

- Marketing Analytics
- Natural Language Processing (NLP)
- Artificial Intelligence and Machine Learning
- Business Analytics
- Consumer Behaviour
- Economics and Econometrics
- Data Science
- Social Sciences
- Healthcare Research
- Environmental Research

**Students can filter opportunities by:**

- Research domain
- Required skills
- Experience level
- Work mode: Remote, On-site, or Hybrid
- Compensation: Paid or Voluntary

Each opportunity provides information about the research objectives, responsibilities, eligibility requirements, duration, and application deadline.

### 3.3 Structured Research Application Workflow

ResearchConnect simplifies the process of applying for academic research opportunities.

**Student workflow:**

1. Discover a research opportunity.
2. Review its objectives and eligibility requirements.
3. Submit an application with academic background, relevant skills, and a statement of interest.
4. Track application progress through the student dashboard.

**Researchers can:**

- View submitted applications.
- Review student profiles and qualifications.
- Evaluate applicants.
- Update application decisions.

Application statuses include:

- Pending
- Under Review
- Accepted
- Rejected

### 3.4 Researcher Dashboard & Project Management

Researchers receive a dedicated workspace to manage their academic recruitment activities.

Features include:

- Publish new research opportunities.
- Specify required skills and eligibility criteria.
- Define experience levels and project duration.
- View the number of applicants.
- Review student applications.
- Inspect applicant profiles.
- Accept or reject applications.
- Close or reopen research listings.

This creates a more organized process for connecting academic researchers with potential student collaborators.

### 3.5 Academic Survey Hub

ResearchConnect also supports students and researchers who need participants for academic studies.

The Survey Hub allows researchers to publish questionnaires and recruit respondents through a shared academic community.

**Each survey can include:**

- Study title and research purpose.
- Target respondent group.
- Eligibility requirements.
- Estimated completion time.
- Researcher information and affiliation.
- External questionnaire link, such as Google Forms.

**Students can:**

- Explore available surveys.
- Check eligibility requirements.
- View study information.
- Access external questionnaires.
- Mark completed surveys in their dashboard.

An informed-consent and research ethics confirmation step is included for survey publishers to encourage responsible participant recruitment.

### 3.6 Personalized Student Dashboard

Students receive a dedicated workspace to manage their research journey.

The dashboard includes:

- Academic profile and research interests.
- Recommended research opportunities.
- Recently published projects.
- Application status overview.
- Available research surveys.
- Completed survey tracking.

Students can also update their academic profiles and highlight their interests and skills.

---

## 4. User Journeys

ResearchConnect is designed around two primary user journeys.

### Journey A: A Student Finds Their First Research Opportunity

1. A student visits ResearchConnect.
2. Selects the Student role.
3. Creates or accesses their academic profile.
4. Explores beginner-friendly research opportunities.
5. Finds a project matching their interests.
6. Reviews the requirements and submits an application.
7. Tracks the application status through the dashboard.

**Outcome:** Students get an accessible starting point for gaining practical research exposure.

### Journey B: A Researcher Recruits Student Collaborators

1. A researcher accesses the Researcher workspace.
2. Publishes an academic research opportunity.
3. Defines the research domain, skills, responsibilities, and eligibility.
4. Receives student applications.
5. Reviews applicant profiles.
6. Updates application statuses.

**Outcome:** Researchers gain a structured way to discover and engage potential student collaborators.

---

## 5. Technology Stack

ResearchConnect is developed using modern web technologies to provide a responsive and interactive user experience.

| Technology | Purpose |
|---|---|
| React 19 | Component-based frontend development |
| TypeScript | Type safety and maintainable code |
| Vite | Development server and build tooling |
| Tailwind CSS v4 | Responsive styling and UI design |
| Lucide Icons | Consistent interface icons |
| Browser localStorage | Persistent demo data and application state |
| Supabase-ready configuration | Future authentication and database integration |
| Vercel | Web application deployment |

### Architecture & Data Persistence

The current hackathon MVP uses browser `localStorage` to persist demo interactions.

This allows users to:
- Publish new research opportunities.
- Submit student applications.
- Update application statuses.
- Edit academic profiles.
- Publish surveys.
- Track survey participation.

Data remains available after refreshing the browser on the same device and browser profile.

The application also includes Supabase environment variable configuration to support future backend integration.

**Note:** The current localStorage demo mode is not a shared production database. Data created in one browser is not automatically synchronized with other users or devices.

---

## 6. Demo Mode & Test Personas

ResearchConnect includes a demo experience so evaluators can explore both user roles without requiring account registration.

Use the **Student | Researcher** switcher in the workspace navigation or the role selection options on the homepage.

### Student Demo Persona

**Ayesha Tariq**

- Degree: BS Computer Science
- Semester: 5th
- Institution: COMSATS University Islamabad, Lahore Campus
- Role: Undergraduate Student

Explore opportunities, submit applications, update an academic profile, and participate in surveys.

### Researcher Demo Persona

**Dr. Salman Mahmood**

- Designation: Assistant Professor
- Department: Management Sciences
- Institution: COMSATS University Islamabad, Lahore Campus
- Role: Academic Researcher

Publish opportunities, review applications, manage projects, and publish academic surveys.

### Reset Demo

The **Reset Demo** option restores the original sample dataset, allowing evaluators to repeat the demonstration from the beginning.

---

## 7. Sample Research Opportunities & Surveys

The platform includes sample academic content to demonstrate its core functionality.

### Sample Research Opportunities

1. Consumer Behaviour and Online Purchase Decisions
2. Sentiment Analysis of Customer Reviews Using NLP
3. Social Media Marketing Effectiveness Study
4. Predictive Analytics for Student Academic Performance
5. E-commerce Customer Retention Research
6. AI Applications in Business Decision-Making

### Sample Academic Surveys

1. Social Media Usage and Consumer Buying Behaviour
2. Student Perceptions of AI-Based Learning Tools
3. Online Shopping Preferences Among University Students
4. Digital Payment Adoption Among Young Adults

These are demonstration listings and should not be interpreted as independently verified or active institutional research projects.

---

## 8. Getting Started Locally

Follow these steps to run ResearchConnect on your local machine.

### Prerequisites

- Node.js (recommended: current LTS version)
- npm
- Git
- A code editor such as VS Code

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/Google_Build_City_Hackathon.git
```

**Step 2: Navigate to the project directory**

```bash
cd Google_Build_City_Hackathon
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Visit the local URL displayed in your terminal (typically):

```text
http://localhost:5173
```

### Production Build

To create and test a production build:

```bash
npm run build
```

To run the production preview:

```bash
npm run preview
```

If the project includes a lint script, run:

```bash
npm run lint
```

---

## 9. Environment Variables

Supabase configuration is optional for the current localStorage-based demo.

Create a `.env` file in the project root if you intend to configure Supabase:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
```

| Variable | Required | Description |
|---|---|---|
| `VITE_SUPABASE_URL` | Optional | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Optional | Supabase publishable/legacy anon key |

**Security note:** Never commit private API keys, database passwords, or Supabase service-role credentials to a public repository. Enable appropriate Row Level Security policies before connecting real user data.

---

## 10. Deployment on Vercel

ResearchConnect is designed for deployment through Vercel.

### Deployment Steps

1. Push the project to a public GitHub repository.
2. Visit [Vercel](https://vercel.com/).
3. Sign in using GitHub.
4. Select **Add New Project**.
5. Import the ResearchConnect repository.
6. Configure the project:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

7. Add optional environment variables if using Supabase.
8. Click **Deploy**.

The included `vercel.json` configuration supports single-page application routing.

### Live Application

**[https://researchconnect.ai.studio/](https://researchconnect.ai.studio/)**

---

## 11. Project Limitations & Future Scope

The current version focuses on demonstrating the core ResearchConnect experience within the hackathon development window.

Future development can expand the platform through:

- **Verified Researcher Profiles:** Institutional email verification and academic affiliation checks.
- **Real-Time Collaboration:** Integrated messaging between students and researchers.
- **Advanced Opportunity Matching:** Personalized recommendations based on research interests, skills, and academic backgrounds.
- **Research Portfolio:** A record of completed projects, responsibilities, skills, and verified contributions.
- **Mentorship Network:** Connections between undergraduate students and experienced researchers.
- **International Opportunities:** Access to research internships and collaborative projects across universities and countries.
- **Backend Integration:** Supabase authentication, database storage, and secure cross-device synchronization.
- **Institutional Partnerships:** Collaboration with university departments, research societies, and academic laboratories.

Our long-term vision is to build an accessible academic research ecosystem where students can develop their research capabilities through real opportunities and meaningful collaboration.

---

## 12. Why ResearchConnect?

Research opportunities should not be limited to students who already have academic connections or previous research experience.

Every student interested in learning, exploring, and contributing to research deserves an accessible starting point.

ResearchConnect aims to make that possible by bringing students and researchers together in one academic collaboration platform.

**Your Research Journey Starts Here.**

---

## 13. Hackathon Information

| Detail | Information |
|---|---|
| Event | Problem to Product — 48-Hour Hackathon |
| Organizer | Google Developer Groups on Campus |
| Institution | COMSATS University Islamabad, Lahore Campus |
| Competition Dates | 26–28 November 2026 |
| Track | Self-selected problem / academic research accessibility |
| Project | ResearchConnect |
| Deployment | [Live Application](https://researchconnect.ai.studio/) |

---

## 14. Contributing

Contributions, feedback, and suggestions are welcome.

If you are interested in improving ResearchConnect:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Submit a pull request with a clear description.

Let's make academic research more accessible, collaborative, and inclusive.

---

<p align="center">
  <strong>ResearchConnect — Your Research Journey Starts Here.</strong>
  <br/>
  Built with the vision of making research accessible to every student.
</p>
