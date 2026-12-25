import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Local dev middleware so /api/chat works seamlessly during `npm run dev`
// GEMINI_API_KEY stays strictly server-side in Node and is NEVER bundled into client JS.
function localApiChatPlugin() {
  return {
    name: 'local-api-chat',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        const chunks = [];
        let totalBytes = 0;

        req.on('data', (chunk) => {
          totalBytes += chunk.length;
          if (totalBytes <= 4096) {
            chunks.push(chunk);
          }
        });

        req.on('end', async () => {
          if (totalBytes > 4096) {
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Payload terlalu besar.' }));
            return;
          }

          req.body = Buffer.concat(chunks).toString('utf8');

          const wrappedRes = {
            setHeader: (k, v) => res.setHeader(k, v),
            status(code) {
              res.statusCode = code;
              return this;
            },
            json(payload) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
              return this;
            },
            end(data) {
              res.end(data);
              return this;
            },
          };

          try {
            const { default: handler } = await server.ssrLoadModule('/api/chat.js');
            await handler(req, wrappedRes);
          } catch {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Gagal memuat endpoint /api/chat.' }));
          }
        });
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
    process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
  }

  return {
    plugins: [react(), localApiChatPlugin()],
    build: {
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            'vendor-icons': ['react-icons'],
          },
        },
      },
    },
  };
});
