import { Ollama } from 'ollama';
import { readFileSync } from 'fs';

const ollama = new Ollama({ host: 'http://localhost:11434' });

const SYSTEM = `You are a senior DevOps code reviewer.
Return ONLY valid JSON with this exact shape:
{
  "summary": "one-sentence overview",
  "severity": "LOW|MEDIUM|HIGH|CRITICAL",
  "security_issues": ["..."],
  "quality_issues": ["..."],
  "suggestions": ["..."]
}
No markdown fences. No explanations. Only the JSON object.`;

async function review(filePath) {
  const code = readFileSync(filePath, 'utf-8');

  const response = await ollama.chat({
    model: 'qwen2.5-coder:7b',
    messages: [
      { role: 'system', content: SYSTEM },
      { role: 'user', content: `File: ${filePath}\n\n\`\`\`\n${code}\n\`\`\`` }
    ],
    options: { temperature: 0.1 },
    format: 'json'
  });

  // pretty-print the JSON
  const parsed = JSON.parse(response.message.content);
  console.log(JSON.stringify(parsed, null, 2));
}

const filePath = process.argv[2];
if (!filePath) {
  console.error('Usage: node review.js <path-to-file>');
  process.exit(1);
}

review(filePath).catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});