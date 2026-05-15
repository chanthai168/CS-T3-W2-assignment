// server.js
const http = require('http');
const fs = require('fs/promises');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    if (url === '/' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('Welcome to the Home Page');
    }

    if (url === '/contact' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <form method="POST" action="/contact">
            <input type="text" name="name" placeholder="Your name" />
            <button type="submit">Submit</button>
          </form>
        `);
        return;
    }

    if (url === '/contact' && method === 'POST') {
        let body = '';

        // Collect data chunks
        req.on('data', chunk => {
            body += chunk.toString();
        });

        // When all data is received
        req.on('end', () => {
            try {
                let parsedData;
                
                const contentType = req.headers['content-type'];

                if (contentType === 'application/x-www-form-urlencoded') {

                    // Parse URL-encoded data
                    parsedData = Object.fromEntries(new URLSearchParams(body));
                } 

                else if (contentType === 'application/json') {
                    parsedData = JSON.parse(body);
                } 

                else {
                    return res.writeHead(401).end('Unsupported Content-Type');
                }

                console.log("Received Data:", parsedData);

                const { name } = parsedData;

                if(name.trim() == ''){
                    return res.writeHead(401).end('Name must not be empty');
                }

                async function appendNameToFile(){
                    try{
                        await fs.appendFile('submissions.txt',JSON.stringify(parsedData));
                        console.log('Data appended successfully');
                    }
                    catch(error){
                        console.log("Write file error:" + error);
                    }
                } 

                appendNameToFile();


                if (!name) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    return res.end(JSON.stringify({ error: "Missing required fields" }));
                }


                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    message: "Race result received successfully",
                    data: parsedData
                }));

            } catch (err) {
                console.error(err);
                res.writeHead(500).end('Server Error');
            }
        });
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
