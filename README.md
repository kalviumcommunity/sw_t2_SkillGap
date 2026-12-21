# sw_t2_SkillGap
# SkillGap

**A DevOps-focused skill gap analysis platform**

SkillGap is a platform that helps college students identify missing skills by comparing their existing skills with job requirements. It provides basic skill matching while demonstrating reliable application deployment and management using Docker, Docker Compose, Nginx and GitHub Actions.

---

## Project Information

| Field | Details |
|---|---|
| Project Type | DevOps / Full-Stack |
| Team Number | 2 |
| Sprint Duration | 2 Weeks |
| Project Duration | 21 December 2026 – 3 January 2027 |
| Faculty Reviewer | Anubhav |
| Status | Progressing |

### Team Members

| Member | Responsibility |
|---|---|
| Supriya | Frontend Development |
| Sri Charan | Backend Development |
| Dinesh | Docker and DevOps |

---

## Problem Statement

Students often search through company job descriptions and manually compare the required skills with their existing knowledge. They may find it difficult to identify missing skills and decide which technologies to learn first.

Additionally, managing frontend, backend and database services separately can create configuration and deployment problems for developers.

SkillGap aims to simplify skill comparison while providing a reliable, containerized application that can be started, monitored and recovered using DevOps practices.

---

## Features

| ID | Feature | Priority |
|---|---|---|
| F1 | Basic skill and job description matching | Must |
| F2 | Docker-based multi-container setup | Must |
| F3 | Nginx reverse proxy | Must |
| F4 | GitHub Actions CI pipeline | Must |
| F5 | Application and database health checks | Must |
| F6 | Application logging | Must |
| F7 | Database persistence using Docker volumes | Must |
| F8 | Rollback runbook | Must |
| F9 | Advanced skill recommendations | Could |
| F10 | Student analysis history | Should |

### Core Application Features

- Accepts students' existing skills and job requirements.
- Displays matched and missing skills.
- Calculates an indicative skill matching percentage.

### DevOps Features

- Runs frontend, backend and database services using Docker Compose.
- Uses Nginx as a reverse proxy.
- Automates testing and Docker image builds through GitHub Actions.
- Provides application and database health checks.
- Maintains application logs and persistent database storage.
- Documents rollback procedures for deployment recovery.

---

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | PostgreSQL |
| Reverse Proxy | Nginx |
| Containerization | Docker |
| Orchestration | Docker Compose |
| CI/CD | GitHub Actions |
| Testing | Jest / Supertest |

---

## System Architecture

```text
                    Student
                       |
                       v
                     Nginx
                       |
             +---------+---------+
             |                   |
             v                   v
       React Frontend      Node.js Backend
                                  |
                                  v
                              PostgreSQL

          Docker Compose manages all services
```

### Application Flow

1. Student opens the SkillGap application.
2. Student enters existing skills and job requirements.
3. Backend processes the submitted information.
4. Application identifies matched and missing skills.
5. Results are displayed to the student.

### DevOps Flow

```text
Developer
    |
    v
GitHub Pull Request
    |
    v
GitHub Actions
    |
    +--> Checkout Code
    |
    +--> Install Dependencies
    |
    +--> Run Tests
    |
    +--> Build Docker Images
    |
    v
Docker Compose Deployment
    |
    v
Health Checks and Logging
    |
    v
Application Monitoring
```

---

## Getting Started

### Prerequisites

Install the following tools before starting:

- Git
- Docker
- Docker Compose

### 1. Clone the Repository

```bash
git clone <repository-url>
cd SkillGap
```

### 2. Configure Environment Variables

Create a `.env` file using the provided example:

```bash
cp .env.example .env
```

Update the required environment variables with local configuration values.

**Important:** Do not commit the actual `.env` file or expose passwords, API keys or database credentials in GitHub.

### 3. Start the Application

Run the following command to start all services:

```bash
docker compose up -d
```

### 4. Check Running Containers

```bash
docker compose ps
```

### 5. View Application Logs

```bash
docker compose logs -f
```

### 6. Stop the Application

```bash
docker compose down
```

---

## CI Pipeline

GitHub Actions automatically executes the following steps whenever code is pushed or a pull request is created:

1. **Checkout:** Retrieve the latest repository code.
2. **Install dependencies:** Install frontend and backend dependencies.
3. **Run tests:** Execute automated tests using Jest and Supertest.
4. **Build Docker images:** Build the frontend and backend Docker images.
5. **Verify build:** Mark the workflow successful only if all required steps pass.

---

## Non-Functional Requirements

| Requirement | Verification Condition |
|---|---|
| Reliability | Backend health endpoint responds within 3 seconds when healthy. |
| Performance | Normal skill-matching requests complete within 2 seconds. |
| Portability | Application starts and services communicate successfully on at least two team members' systems using Docker Compose, without manual application configuration changes. |
| Security | `.env` is ignored by Git, `.env.example` contains placeholders only, actual secrets are not committed or hardcoded, CI secrets use GitHub Actions Secrets, and logs/errors do not expose credentials. |
| Maintainability | A new team member can clone the repository, follow the README and start the application within 15 minutes, excluding Docker installation and image downloads. |
| Data Privacy | Only synthetic resumes and sample job descriptions are used. No real student personal information is collected or stored. |

---

## Project Scope

### In Scope

- Basic keyword-based skill matching.
- React frontend and Node.js + Express backend.
- PostgreSQL database.
- Dockerfiles and Docker Compose.
- Nginx reverse proxy.
- GitHub Actions automated testing.
- Application and database health checks.
- Application logging.
- Database persistence and rollback documentation.

### Out of Scope

- Advanced AI/ML resume analysis.
- Real-time job portal integrations.
- Production-scale cloud infrastructure.
- Real student resume collection.
- Complex recommendation algorithms.

---

## Real-World Exposure Plan

We plan to involve 2–3 college students who are preparing for internships and placements.

| Date | Activity |
|---|---|
| 21–22 December | Contact 2–3 students through classmates and college computer science groups. |
| 23–25 December | Introduce the application and prepare synthetic resumes and sample job descriptions. |
| 26–28 December | Conduct application testing with selected students. |
| 29–30 December | Collect feedback through a short Google Form. |
| 31 December – 3 January | Implement suitable improvements and document results. |

Screenshots and written testimonials will be maintained with permission. Only synthetic data will be used.

---

## Implementation Timeline

| Date | Planned Work | Feature |
|---|---|---|
| 21 December | Finalize skill matching and database integration. | F1 |
| 22 December | Complete frontend/backend integration and initial testing. | F1 |
| 23 December | Create Dockerfiles and configure multi-container environment. | F2 |
| 24 December | Configure Docker Compose networking and database persistence. | F2, F7 |
| 25 December | Configure Nginx reverse proxy and test routing. | F3 |
| 26 December | Set up GitHub Actions and automated tests. | F4 |
| 27 December | Add Docker image build steps and verify CI. | F4 |
| 28 December | Implement application and database health checks. | F5 |
| 29 December | Implement application logging. | F6 |
| 30 December | Test database persistence after container replacement. | F7 |
| 31 December | Prepare rollback runbook and identify known-good image. | F8 |
| 1 January | Perform rollback testing and verify data persistence. | F8, F5, F7 |
| 2 January | Integrate services, conduct end-to-end testing and review student feedback. | F1–F8 |
| 3 January | Fix remaining issues and finalize documentation. | F1–F8 |

---

## Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Docker configuration issues | Test containers independently before integration. |
| Database data loss | Use persistent Docker volumes and verify recovery. |
| CI pipeline failures | Maintain automated tests and inspect workflow logs. |
| Deployment failures | Maintain a known-good image and rollback runbook. |
| Limited user participation | Contact student testers early through college groups. |

### Assumptions

- Team members have access to systems supporting Docker.
- Students are available for application testing.
- Open-source technologies will be sufficient.
- The application will initially use sample data and keyword-based matching.

---

## Success Criteria

The project will be considered successful when:

- All application services start within 2 minutes using one Docker Compose command.
- Backend health endpoint returns HTTP 200 within 3 seconds when healthy.
- GitHub Actions executes automated tests on every pull request.
- Database records remain available after backend container replacement.
- A teammate can restore the previous working version within 5 minutes using the rollback runbook.
- A new team member can independently start the application by following the README within 15 minutes, excluding Docker installation and image downloads.

---

## License

This project is developed for academic purposes as part of Team 2's DevOps / Full-Stack project.