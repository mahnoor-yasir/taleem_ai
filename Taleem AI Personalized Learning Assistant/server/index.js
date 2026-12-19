import 'dotenv/config';
import { createApp } from './app.js';

const port = Number(process.env.PORT) || 8787;
createApp().listen(port, () => {
  const mode = process.env.MOCK_AI === 'true' ? 'MOCK mode (sample responses)' : process.env.ANTHROPIC_API_KEY ? 'live AI mode' : 'NO API KEY (set ANTHROPIC_API_KEY or MOCK_AI=true)';
  console.log(`TaleemAI server on http://localhost:${port} - ${mode}`);
});
