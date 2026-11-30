<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=270&color=0:06060a,35:4f7dff,70:7928ca,100:ff3d9a&text=OfficeBoy.ai&fontSize=58&fontColor=ffffff&animation=twinkling&fontAlignY=38&desc=Autonomous%20AI%20Office%20Workspace&descSize=18&descAlignY=58&descAlign=50" alt="OfficeBoy.ai banner"/>
</p>

<p align="center">
  <a href="https://github.com/saravanavel07/OfficeBoy.Ai">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=21&pause=1000&color=FF3D9A&center=true&vCenter=true&width=760&lines=AI-powered+multi-agent+workspace;Managing+Director+and+specialist+agents;Interactive+project+intake+and+delivery;Python+CLI+with+live+Flask+dashboard" alt="Typing introduction"/>
  </a>
</p>

<p align="center">
  <a href="https://github.com/saravanavel07/OfficeBoy.Ai/stargazers">
    <img src="https://img.shields.io/github/stars/saravanavel07/OfficeBoy.Ai?style=for-the-badge&logo=github&color=ff3d9a" alt="GitHub stars"/>
  </a>
  <a href="https://github.com/saravanavel07/OfficeBoy.Ai/network/members">
    <img src="https://img.shields.io/github/forks/saravanavel07/OfficeBoy.Ai?style=for-the-badge&logo=github&color=4f7dff" alt="GitHub forks"/>
  </a>
  <img src="https://img.shields.io/badge/License-Unlicensed-7928ca?style=for-the-badge" alt="License"/>
  <img src="https://img.shields.io/badge/Status-Active-35e0a1?style=for-the-badge" alt="Status"/>
</p>

---

# 🧑‍💼 OfficeBoy.ai

**An autonomous AI office workspace that coordinates specialist agents, manages project intake, and produces structured deliverables.**

OfficeBoy.ai combines a polished React simulation workspace with Python orchestration tools and live dashboards. A Managing Director assigns work to Developer, Designer, Reviewer, Writer, and Marketer agents.

> [!NOTE]
> The browser workspace uses a client-side workflow simulation. The Python CLI and TypeScript Gemini endpoint are separate execution paths.

---

## ✨ Features

- 🎮 **Interactive Workflow** — Start, pause, reset, step through, and speed up projects.
- 🧑‍💼 **Specialist Team** — Coordinate a Managing Director with five specialist roles.
- 📥 **Project Intake** — Review RFPs or create custom project briefs.
- 📊 **Live Activity** — Track agent actions, shared memory, and deliverable updates.
- 📦 **Deliverables** — Review generated summaries and specialist outputs.
- 🐍 **Python CLI** — Run project briefs and export generated artifacts.
- 📡 **Live Dashboard** — Stream agent activity using Flask and Server-Sent Events.
- 🤖 **Gemini Integration** — Connect the TypeScript agent endpoint to Google Gemini.
- 🎉 **Celebration Effects** — Confetti appears when deliverables are completed.

---

## 🛠️ Tech Stack

<p align="center">
  <a href="https://www.typescriptlang.org/" title="TypeScript"><img src="https://skillicons.dev/icons?i=typescript" height="64" alt="TypeScript"/></a>
  <a href="https://react.dev/" title="React"><img src="https://skillicons.dev/icons?i=react" height="64" alt="React"/></a>
  <a href="https://vite.dev/" title="Vite"><img src="https://skillicons.dev/icons?i=vite" height="64" alt="Vite"/></a>
  <a href="https://nodejs.org/" title="Node.js"><img src="https://skillicons.dev/icons?i=nodejs" height="64" alt="Node.js"/></a>
  <a href="https://expressjs.com/" title="Express"><img src="https://skillicons.dev/icons?i=express" height="64" alt="Express"/></a>
  <a href="https://tailwindcss.com/" title="Tailwind CSS"><img src="https://skillicons.dev/icons?i=tailwind" height="64" alt="Tailwind CSS"/></a>
  <a href="https://developer.mozilla.org/docs/Web/HTML" title="HTML5"><img src="https://skillicons.dev/icons?i=html" height="64" alt="HTML5"/></a>
  <a href="https://developer.mozilla.org/docs/Web/CSS" title="CSS3"><img src="https://skillicons.dev/icons?i=css" height="64" alt="CSS3"/></a>
  <a href="https://www.python.org/" title="Python"><img src="https://skillicons.dev/icons?i=python" height="64" alt="Python"/></a>
  <a href="https://flask.palletsprojects.com/" title="Flask"><img src="https://skillicons.dev/icons?i=flask" height="64" alt="Flask"/></a>
  <a href="https://ai.google.dev/" title="Google Gemini"><img src="https://skillicons.dev/icons?i=gcp" height="64" alt="Google Gemini"/></a>
  <a href="https://bun.sh/" title="Bun"><img src="https://skillicons.dev/icons?i=bun" height="64" alt="Bun"/></a>
</p>

| Technology | Purpose |
|:--|:--|
| **React 19** | Interactive multi-agent workspace |
| **TypeScript** | Frontend and server implementation |
| **Vite** | Development server and frontend build |
| **Express** | API and static asset server |
| **Tailwind CSS** | Styling and responsive interface |
| **Python** | CLI orchestration and autonomous agents |
| **Flask** | Live dashboard and Server-Sent Events |
| **Google Gemini** | Optional AI-powered agent responses |
| **Canvas Confetti** | Completion and celebration effects |
| **Motion / Lucide** | Animation and interface icons |

---

## 🧱 Architecture

```mermaid
flowchart LR
    A[Project Brief] --> B[Managing Director]
    B --> C[Developer]
    B --> D[Designer]
    B --> E[Reviewer]
    B --> F[Writer]
    B --> G[Marketer]
    C --> H[Shared Activity Memory]
    D --> H
    E --> H
    F --> H
    G --> H
    H --> I[Final Deliverable]
```

The repository contains:

1. **React workspace** — an interactive Vite interface driven by `src/services/agentEngine.ts`.
2. **TypeScript server** — Express/Vite server with Gemini-backed API routes.
3. **Python package** — CLI, orchestration, project models, and Flask dashboard.
4. **Integrated Innovations** — a standalone multi-agent Python implementation.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- npm or Bun
- Git
- Optional Google Gemini API key

### Clone the repository

```bash
git clone https://github.com/saravanavel07/OfficeBoy.Ai.git
cd OfficeBoy.Ai
```

### Run the web workspace

```bash
npm install
npm run dev
```

Open the address printed by the server, usually `http://localhost:3000`.

### Build for production

```bash
npm run build
npm start
```

### Run the Python CLI

```bash
python -m venv .venv

# macOS / Linux
source .venv/bin/activate

# Windows PowerShell
.\.venv\Scripts\Activate.ps1

pip install -r requirements.txt
python main.py "Build an invoice-processing workflow with reporting deliverables"
```

Launch the Python dashboard:

```bash
python main.py --web --port 5000
```

Open `http://localhost:5000`.

---

## 🔑 Configuration

Create a `.env` file in the repository root:

```dotenv
GEMINI_API_KEY=your-gemini-api-key
```

Keep API keys on the server and never expose credentials in frontend code.

Python integrations may also use:

```bash
export GEMINI_API_KEY="your-gemini-api-key"
export ANTHROPIC_API_KEY="your-anthropic-api-key"
export OPENAI_API_KEY="your-openai-api-key"
```

Windows PowerShell:

```powershell
$env:GEMINI_API_KEY="your-gemini-api-key"
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|:--|:--|:--|
| `GET` | `/api/health` | Health status and Gemini configuration |
| `POST` | `/api/agent/call` | Send a role and prompt to the configured AI provider |

Example:

```bash
curl -X POST http://localhost:3000/api/agent/call \
  -H "Content-Type: application/json" \
  -d '{"role":"Developer","prompt":"Outline an invoice-processing architecture."}'
```

---

## 📡 Integrated Innovations Dashboard

See [`integrated_innovations/README.md`](integrated_innovations/README.md).

Terminal 1:

```bash
cd integrated_innovations
python -m web.app
```

Terminal 2:

```bash
cd integrated_innovations
python main.py "Design a real-time crypto portfolio tracker"
```

Open `http://localhost:5000` to watch live workflow events through Server-Sent Events.

---

## 📁 Project Structure

```text
.
├── src/                         # React workspace and simulation engine
├── server.ts                    # Express + Vite server
├── package.json                 # Node scripts and dependencies
├── officeboy/                   # Python package and orchestration
├── integrated_innovations/      # Standalone multi-agent implementation
├── main.py                      # Python CLI entry point
├── requirements.txt             # Python dependencies
├── output_deliverables/         # Generated deliverables
├── vite.config.ts               # Vite configuration
└── tsconfig.json                # TypeScript configuration
```

---

## 🧪 Development Scripts

| Command | Purpose |
|:--|:--|
| `npm run dev` | Start the development server |
| `npm run build` | Build frontend and server |
| `npm start` | Start the production server |
| `npm run preview` | Preview the Vite build |
| `npm run lint` | Run TypeScript checks |

No automated test command is currently defined in the root `package.json`.

---

## 🔐 Security

- Never commit `.env` files or API keys.
- Keep provider credentials in server-side environment variables.
- Review generated code before production use.
- Treat AI-generated output as a draft requiring human review.

---

## 🤝 Contributing

Contributions are welcome:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Open a pull request with a clear description.

---

## 📄 License

No license file is currently included. Standard copyright restrictions apply unless a license is added.

---

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=slice&height=100&section=footer&color=0:ff3d9a,50:7928ca,100:4f7dff" alt="Footer banner"/>
</p>
