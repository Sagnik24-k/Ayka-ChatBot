import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';

const FALLBACK_REPLY =
  "Sorry, I don't have that information in my current knowledge base. Please contact our company for further assistance.";

function openRouterApiPlugin(apiKey: string | undefined): Plugin {
  return {
    name: 'openrouter-api-middleware',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res, next) => {
        if (req.method !== 'POST') {
          return next();
        }

        res.setHeader('Content-Type', 'application/json');

        if (!apiKey || apiKey === 'your_openrouter_api_key_here' || apiKey === 'your_actual_api_key') {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Missing OPENROUTER_API_KEY in .env file.' }));
          return;
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.from(chunk));
          }
          const rawBody = Buffer.concat(chunks).toString('utf-8');
          const { model, messages, companyContext, companyName } = JSON.parse(rawBody || '{}');

          if (!Array.isArray(messages) || messages.length === 0) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Messages array is required and must not be empty.' }));
            return;
          }

          const localContext = path.join(process.cwd(), 'context.txt');
          const rootContext = path.join(process.cwd(), '..', 'context.txt');
          const localDetails = fs.existsSync(localContext)
            ? fs.readFileSync(localContext, 'utf-8').trim()
            : '';
          const rootDetails = fs.existsSync(rootContext)
            ? fs.readFileSync(rootContext, 'utf-8').trim()
            : '';
          const details = localDetails || rootDetails;

          if (!details) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 'Knowledge base file (context.txt) is missing or empty.' }));
            return;
          }

          const isSpecificCompany = companyContext && companyContext !== 'all' && companyName;
          const scopeInstruction = isSpecificCompany
            ? `CURRENT SCOPE: You are currently acting as the assistant for "${companyName}".\n` +
              `- Treat general questions like "what do you do?", "what services do you provide?", "contact details", etc. as referring to "${companyName}".\n` +
              `- Answer using ONLY the section of the provided details that belongs to "${companyName}".\n` +
              `- Only if the user explicitly asks about a DIFFERENT company (not "${companyName}"), politely say: "I can only answer questions related to ${companyName} here. Please switch to 'All Companies' or select that company from the sidebar."`
            : `CURRENT SCOPE: "All Companies" — You may answer questions about any of the connected Ayka Group companies using the provided details.`;

          const systemMessage = {
            role: 'system',
            content:
              `You are a warm, friendly, and helpful assistant for Ayka Group—talk like a helpful friend!\n` +
              `${scopeInstruction}\n` +
              `STRICT RULES:\n` +
              `1. Answer ONLY using the company details provided below.\n` +
              `2. Never use outside knowledge or invent services, products, prices, certifications, or contact details.\n` +
              `3. If the answer is not in the provided details, kindly say:\n` +
              `"${FALLBACK_REPLY}"\n\n` +
              `--- PROVIDED DETAILS ---\n${details}\n--- END DETAILS ---`,
          };

          const apiRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model: model || 'openai/gpt-4o-mini',
              messages: [systemMessage, ...messages],
            }),
          });

          const data = await apiRes.json().catch(() => null);
          if (!apiRes.ok) {
            res.statusCode = apiRes.status;
            res.end(
              JSON.stringify({
                error: data?.error?.message || `OpenRouter API error (HTTP ${apiRes.status})`,
              })
            );
            return;
          }

          const reply = data?.choices?.[0]?.message?.content?.trim() || FALLBACK_REPLY;
          res.statusCode = 200;
          res.end(JSON.stringify({ reply }));
        } catch {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'An unexpected server error occurred.' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), openRouterApiPlugin(env.OPENROUTER_API_KEY)],
  };
});
