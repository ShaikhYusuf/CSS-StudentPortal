import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function jsonApiPlugin() {
    return {
        name: 'json-api',
        configureServer(server) {
            server.middlewares.use(async (req, res, next) => {
                if (req.url === '/api/save') {
                    // CORS preflight
                    if (req.method === 'OPTIONS') {
                        res.setHeader('Access-Control-Allow-Origin', '*');
                        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
                        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
                        res.statusCode = 204;
                        res.end();
                        return;
                    }

                    if (req.method === 'POST') {
                        let body = '';
                        for await (const chunk of req) {
                            body += chunk;
                        }

                        try {
                            const { file, data } = JSON.parse(body);
                            const allowed = [
                                'users.json', 'students.json', 'feedback.json',
                                'courses.json', 'attendance.json', 'marks.json',
                                'assignments.json', 'notices.json', 'fees.json', 'timetable.json'
                            ];
                            if (!allowed.includes(file)) {
                                res.statusCode = 403;
                                res.end(JSON.stringify({ error: 'File not allowed' }));
                                return;
                            }

                            const filePath = path.resolve(process.cwd(), 'public/data', file);
                            fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf-8');

                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ success: true }));
                            return;
                        } catch (err) {
                            res.statusCode = 500;
                            res.end(JSON.stringify({ error: err.message }));
                            return;
                        }
                    }
                }
                next();
            });
        }
    };
}

export default defineConfig({
    plugins: [react(), jsonApiPlugin()],
    server: {
        port: 4200,
        open: true
    }
});
