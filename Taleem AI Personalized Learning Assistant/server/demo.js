// Starts the server in demo mode (sample responses, no API key). Works on Windows, macOS and Linux.
process.env.MOCK_AI = 'true';
await import('./index.js');
