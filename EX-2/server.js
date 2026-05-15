// server.js
const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    // Helper function to send HTML responses to reduce repetition
    const sendHtml = (statusCode, htmlContent) => {
        res.writeHead(statusCode, { 'Content-Type': 'text/html' });
        res.end(htmlContent);
    };

    switch (url) {
        case '/':
            if (method === 'GET') {
                return sendHtml(200, `
                    <html>
                        <head><title>Home</title></head>
                        <body>
                            <h1>Welcome to the Home Page</h1>
                            <p>This is a simple Node.js server.</p>
                        </body>
                    </html>
                `);
            }
            break;

        case '/about':
            if (method === 'GET') {
                return sendHtml(200, "<h2>About us: at CADT, we love node.js!</h2>");
            }
            break;

        case '/contact-us':
            if (method === 'GET') {
                return sendHtml(200, "<h2>You can reach us vai email…</h2>");
            }
            break;

        case '/products':
            if (method === 'GET') {
                return sendHtml(200, "<h2>Buy one get one…</h2>");
            }
            break;

        case '/projects':
            if (method === 'GET') {
                return sendHtml(200, "<h2>Here are our awesome projects</h2>");
            }
            break;

        default:
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('404 Not Found');
    }

    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});