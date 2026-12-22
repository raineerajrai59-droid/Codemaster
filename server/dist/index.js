import { createApp } from './app.js';
import { env } from './config/env.js';
import { db } from './db/index.js';
import { runSeed } from './db/seed.js';
async function bootstrap() {
    try {
        await db.init();
        await runSeed();
        const app = createApp();
        app.listen(env.port, () => {
            console.log(`[CodeMaster API] Server running on http://localhost:${env.port}`);
        });
    }
    catch (err) {
        console.error('[CodeMaster API] Failed to start:', err);
        process.exit(1);
    }
}
bootstrap();
