# AI Code Reviewer

A local AI-powered code reviewer that analyzes your source files for security issues, code quality problems, and improvement suggestions — all running **100% offline** via [Ollama](https://ollama.com). No API keys, no data sent to the cloud.

## Features

- Detects security vulnerabilities (hardcoded secrets, SQL injection, etc.)
- Flags code quality issues
- Provides actionable suggestions
- Outputs clean, structured JSON

---

## Setup

### Step 1 — Install Ollama

Download and install Ollama from [https://ollama.com/download](https://ollama.com/download).

It runs as a local server on `http://localhost:11434`. After installing, make sure it is running (it starts automatically on most systems).

### Step 2 — Pull the AI Model

Open a terminal and run:

```bash
ollama pull qwen2.5-coder:7b
```

This downloads the coding model (~4 GB). You only need to do this once.

To confirm the model is available:

```bash
ollama list
```

You should see `qwen2.5-coder:7b` in the list.

### Step 3 — Install Node.js

Download and install Node.js (v18 or later) from [https://nodejs.org](https://nodejs.org).

Verify installation:

```bash
node --version
```

### Step 4 — Clone and Install the Project

```bash
git clone https://github.com/CGaidhane/ai-code-reviewer.git
cd ai-code-reviewer
npm install
```

---

## Usage

```bash
node review.js <path-to-file>
```

### Test it with the included sample

```bash
node review.js examples/bad_code_sample.js
```

This sample file contains intentional issues — hardcoded credentials and SQL injection — so you can see the reviewer in action.

### Expected output

```json
{
  "summary": "Express app with hardcoded credentials and SQL injection vulnerability.",
  "severity": "CRITICAL",
  "security_issues": [
    "Hardcoded DB_PASSWORD and API_KEY expose credentials in source code",
    "SQL query built with string interpolation is vulnerable to SQL injection"
  ],
  "quality_issues": [
    "No error handling on db.query",
    "app.listen called without a callback"
  ],
  "suggestions": [
    "Move secrets to environment variables using a .env file",
    "Use parameterized queries or an ORM to prevent SQL injection",
    "Add proper error handling middleware"
  ]
}
```

### Review any file

```bash
node review.js path/to/your/file.js
node review.js src/app.py
node review.js index.ts
```

---

## Project Structure

```
ai-code-reviewer/
├── review.js               # Main reviewer script
├── examples/
│   └── bad_code_sample.js  # Sample file with intentional issues for testing
├── package.json
├── .gitignore
└── README.md
```

---

## Requirements

| Tool | Version |
|------|---------|
| Node.js | v18+ |
| Ollama | Latest |
| qwen2.5-coder:7b | (pulled via ollama) |

---

## License

MIT
