# 🚀 Team Productivity Dashboard

A full-stack analytics dashboard that helps engineering managers and team leads monitor software delivery performance, identify bottlenecks, and make data-driven decisions.

![Dashboard Preview](./screenshots/dashboard-overview.png)

---

## 📌 Overview

Engineering teams generate a huge amount of data from pull requests, issues, deployments, and bug reports. However, raw data alone does not reveal where the team is slowing down.

The **Team Productivity Dashboard** consolidates engineering metrics into a single interface and automatically generates actionable insights.

With this dashboard, managers can:

* Track productivity and delivery performance
* Filter analytics by developer and date range
* Detect process bottlenecks
* Receive engineering recommendations
* Improve team efficiency and software quality

---

## ✨ Features

### 📊 Key Metrics

The dashboard calculates and displays:

* **Average Lead Time** – Time from PR creation to merge
* **Average Cycle Time** – Time from issue start to completion
* **Bug Rate** – Percentage of work resulting in defects
* **PR Throughput** – Number of pull requests merged
* **Deployment Frequency** – Number of deployments in a time period

### 🔍 Advanced Filtering

Users can filter analytics by:

* Developer Name
* Start Date
* End Date

### 💡 Automated Engineering Insights

The system analyzes metric thresholds and generates recommendations such as:

* Tasks may be too large
* Low deployment frequency
* Low PR throughput
* Elevated bug rate

### 👨‍💼 Manager Panel

A dedicated admin area for engineering managers to:

* Access deeper analytics
* Configure thresholds
* Manage data sources and settings

### 🎨 Modern UI

* Responsive design
* Dark and light theme support
* Smooth animations using Framer Motion
* Clean, Apple-inspired interface

---

## 🖼️ Screenshots

### Dashboard Overview

![Overview](./screenshots/dashboard-overview.png)

### Analytics Filters

![Filters](./screenshots/filters.png)

### Engineering Insights

![Insights](./screenshots/insights.png)

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Framer Motion
* Axios

### Backend

* Node.js
* Express.js
* TypeScript

### Data Sources

* Pull Requests
* Issues
* Deployments
* Bug Reports

---

## 📂 Project Structure

```text
team-productivity-dashboard/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── App.tsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── index.ts
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/team-productivity-dashboard.git
cd team-productivity-dashboard
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../backend
npm install
```

---

## ▶️ Running the Project

### Start Backend

```bash
cd backend
npm run dev
```

Backend runs on:

```text
http://localhost:3000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

### Get Dashboard Metrics

```http
GET /api/dashboard
```

### Get Metrics with Filters

```http
GET /api/dashboard?developer=Noah%20Patel&startDate=2026-01-01&endDate=2026-01-31
```

### Get Developers List

```http
GET /api/developers
```

---

## 📈 Metric Definitions

| Metric               | Description                                  |
| -------------------- | -------------------------------------------- |
| Lead Time            | Time from PR creation to merge               |
| Cycle Time           | Time from issue start to completion          |
| Bug Rate             | Percentage of issues associated with defects |
| PR Throughput        | Number of merged pull requests               |
| Deployment Frequency | Number of deployments to production          |

---

## 💡 Example Insights

| Condition                | Insight                         |
| ------------------------ | ------------------------------- |
| High Cycle Time          | Tasks may be too large          |
| Low Deployment Frequency | Increase release cadence        |
| Low PR Throughput        | Encourage smaller pull requests |
| High Bug Rate            | Improve testing and code review |

---

## 🎯 Real-World Use Cases

* Sprint retrospectives
* Performance reviews
* Team health monitoring
* Engineering leadership reporting
* Process improvement initiatives

---

## 🧠 Why I Built This Project

I built this project to solve a practical problem: engineering teams generate a lot of data, but turning that data into clear decisions is difficult.

This dashboard transforms raw metrics into meaningful insights, helping managers understand where teams are blocked and what actions will improve delivery performance.

---

## 🗺️ Future Improvements

* Interactive trend charts
* CSV and PDF export
* Team-to-team comparisons
* Drill-down into PRs and issues
* Predictive analytics using machine learning
* GitHub and Jira integrations

---

## 👨‍💻 About Me

I am **Pradhumn Singh Tomar**, a software developer passionate about full-stack development, data-driven products, and building tools that s
