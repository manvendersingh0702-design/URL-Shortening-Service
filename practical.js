// Part 2: URL Shortening Service


const http=require("http");
const url=require("url");

let urlDB = {};

function generateShortId(){
    return Math.random().toString(36).substring(2,8);
}

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;



    if (req.method === 'POST' && path === '/shortUrl') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const { longUrl } = JSON.parse(body);

            const shortId = generateShortId();

            urlDB[shortId] = {
                longUrl,
                accessCount: 0
            };

            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({
                shortUrl: `http://localhost:3000/${shortId}`
            }));
        });
    }



     
    else if (req.method === 'GET' && path.length > 1) {
        const shortId = path.slice(1);

        if (urlDB[shortId]) {
            urlDB[shortId].accessCount++;

            res.writeHead(302, {
                Location: urlDB[shortId].longUrl
            });
            res.end();
        } else {
            res.end('URL not found');
        }
    }


    
    else if (req.method === 'PATCH' && path.length > 1) {
        const shortId = path.slice(1);
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            if (!urlDB[shortId]) {
                return res.end('URL not found');
            }

            const updates = JSON.parse(body);

            if (updates.longUrl) {
                urlDB[shortId].longUrl = updates.longUrl;
            }

            if (updates.accessCount !== undefined) {
                urlDB[shortId].accessCount = updates.accessCount;
            }

            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(urlDB[shortId]));
        });
    }

    else {
        res.end('Invalid route');
    }
});

server.listen(3000, () => {
    console.log('URL Shortener running on port 3000');
});














































































































