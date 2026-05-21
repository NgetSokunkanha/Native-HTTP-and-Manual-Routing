
const http = require('http');

const server = http.createServer ((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);
    switch (url) {
        case '/':
            if (method === 'GET') {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                return res.end(`<html>...<h1>Welcome</h1>...</html>`);
            }
            break;
        case '/about':
            if (method === 'GET') {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                return res.end(`<p>About us: at CADT, we love node.js!</p>`);
            }
            break;
        case '/contact-us':
            if (method === 'GET') {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                return res.end(`<p>You can reach us via email...</p>`);
            }
            break;
        case '/products':
            if (method === 'GET') {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                return res.end(`<p>Buy one get one...</p>`);
            }
            break;
        case '/projects':
            if (method === 'GET') {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                return res.end(`<p>Here are our awesome projects</p>`);
            }
            break;
        default:
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('404 Not Found');
    }
});

