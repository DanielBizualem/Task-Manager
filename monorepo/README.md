# Monorepo — Task Manager

A full-stack monorepo built with **pnpm workspaces**, featuring a Next.js frontend, a Node.js REST API, and shared internal packages for UI components and utilities.

---

## Project Structure

```
monorepo/
├── apps/
│   ├── web/                  # Next.js frontend (port 3000)
│   └── api/                  # Node.js REST API (port 3001)
├── packages/
│   ├── ui/                   # Shared React components (Button, Card, Badge)
│   ├── utils/                # Shared utilities (formatDate, validateTask)
│   └── config/               # Shared configuration (ESLint, TypeScript)
├── package.json              # Root package with workspace scripts
└── pnpm-workspace.yaml       # Workspace package definitions
```

### Apps

| App | Description | Port |
|-----|-------------|------|
| `apps/web` | Next.js + Tailwind CSS frontend | 3000 |
| `apps/api` | Node.js HTTP server + MongoDB | 3001 |

### Packages

| Package | Description |
|---------|-------------|
| `@monorepo/ui` | Shared React components — Button, Card, Badge |
| `@monorepo/utils` | Shared helpers — `formatDate()`, `validateTask()` |
| `@monorepo/config` | Shared ESLint and TypeScript configs |

---

## Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org) v18 or higher
- [pnpm](https://pnpm.io) v8 or higher

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

Verify installations:

```bash
node --version
pnpm --version
```

---

## Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd monorepo
```

### 2. Install all dependencies

Run this once from the root — pnpm installs dependencies for all apps and packages:

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env` file inside `apps/api/`:

```bash
# apps/api/.env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/taskdb?retryWrites=true&w=majority
PORT=3001
```

> Get your connection string from [MongoDB Atlas](https://cloud.mongodb.com) → your cluster → Connect → Drivers.

---

## Running the Project

### Run everything at once

From the root:

```bash
pnpm dev
```

This starts both `apps/web` and `apps/api` in parallel.

### Run a single app

```bash
# Frontend only
pnpm --filter web dev

# API only
pnpm --filter api dev
```

### Open in browser

| URL | Description |
|-----|-------------|
| http://localhost:3000 | Task Manager frontend |
| http://localhost:3001/tasks | API — list all tasks |

---

## API Endpoints

Base URL: `http://localhost:3001`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/tasks` | Get all tasks |
| `POST` | `/tasks` | Create a new task |
| `PATCH` | `/tasks/:id` | Toggle task completed |
| `DELETE` | `/tasks/:id` | Delete a task |

### Example requests

**Get all tasks**
```bash
curl http://localhost:3001/tasks
```

**Create a task**
```bash
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\": \"My new task\"}"
```

**Toggle completed**
```bash
curl -X PATCH http://localhost:3001/tasks/<task-id>
```

**Delete a task**
```bash
curl -X DELETE http://localhost:3001/tasks/<task-id>
```

---

## Shared Packages

### `@monorepo/ui`

Reusable React components used across apps. Import like any npm package:

```jsx
import { Button, Card, Badge } from '@monorepo/ui';

<Button label="Click me" variant="primary" />
<Badge label="done" variant="success" />
<Card title="My Card">Content here</Card>
```

**Button variants:** `primary` · `secondary` · `danger`  
**Badge variants:** `default` · `success` · `warning` · `danger` · `info`

### `@monorepo/utils`

Shared utility functions used by both `web` and `api`:

```js
import { formatDate, validateTask } from '@monorepo/utils';

formatDate('2024-01-15');
// → "Jan 15, 2024"

validateTask({ title: 'My task' });
// → { valid: true, error: null }

validateTask({ title: '' });
// → { valid: false, error: 'Task title is required' }
```

---

## How Shared Packages Work

Packages reference each other using `workspace:*` in `package.json` instead of publishing to npm:

```json
{
  "dependencies": {
    "@monorepo/ui": "workspace:*",
    "@monorepo/utils": "workspace:*"
  }
}
```

pnpm resolves these to the local packages automatically. Changes to `packages/ui` are reflected immediately in `apps/web` — no rebuild or republish needed.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, React, Tailwind CSS |
| Backend | Node.js, HTTP module |
| Database | MongoDB Atlas, Mongoose |
| Package manager | pnpm workspaces |
| Shared components | Custom React component library |

---

## Scripts

All scripts run from the root unless noted.

| Command | Description |
|---------|-------------|
| `pnpm install` | Install all dependencies |
| `pnpm dev` | Start all apps in parallel |
| `pnpm --filter web dev` | Start frontend only |
| `pnpm --filter api dev` | Start API only |
| `pnpm --filter <name> add <pkg>` | Add a package to a specific app |

## UI

![image alt](https://github.com/DanielBizualem/Task-Manager/blob/f2a7082851a172367e6e93685f7bef8c8415ba63/monorepo/task_manager.png)
