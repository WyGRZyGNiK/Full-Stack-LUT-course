import http from 'http';
import fs from 'fs/promises';
import url from 'url';
import path from 'path';

const PORT = 8000;

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async (req, res) => {
    try{
        if (req.method === 'GET'){
            let filePath;

            if (req.url === '/'){
                filePath = path.join(__dirname, 'public', 'index.html');
            } else if (req.url === '/about'){
                filePath = path.join(__dirname, 'public', 'about.html');
            } else{
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end('<h1>404 - Page Not Found</h1>');
                return;
            }

            const data = await fs.readFile(filePath);

            res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
            res.end(data);
        } else{
            res.writeHead(405, {'Content-Type': 'text/plain; charset=utf-8'});
            res.end('Method not allowed');
        }
    } catch (error){
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal server error');
    }
    
});

server.listen(PORT, () => {
    console.log(`Server is running at: http://localhost:${PORT}`);
});