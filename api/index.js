import { initStorage } from '../server/uploads.js';
import app from '../server/app.js';

await initStorage().catch((err) => console.error('[storage]', err.message));

export default app;
