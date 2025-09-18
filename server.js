const http = require('http');
const url = require('url');
const fs = require("fs");
let generalPageController = require('./src/controllers/GeneralPage.controller');
const router = require("./src/routers/web.router")
const PORT = 2000

const Server = http.createServer((req, res) => {
    let mimeTypes={
        'jpg' : 'image/jpeg',
        'jpeg': 'image/jpeg',
        'png' : 'image/png',
        'js' :'text/javascript', 
        'css' : 'text/css',
        'svg':'image/svg+xml',
        'ttf':'font/ttf',
        'woff':'font/woff',
        'woff2':'font/woff2',
        'eot':'application/vnd.ms-fontobject',
        'gif': 'image/gif',
        'ico': 'image/x-icon'
    }
    
    let urlPath = url.parse(req.url).pathname;
    const filesDefences = urlPath.match(/\.js|\.css|\.png|\.svg|\.jpg|\.ttf|\.woff|\.woff2|\.eot/);
    
    if (filesDefences) {
        const extension = mimeTypes[filesDefences[0].toString().split('.')[1]];
        // Serve static files from public directory
        const filePath = req.url.startsWith('/') ? req.url.substring(1) : req.url;
        const fullPath = __dirname + '/public/' + filePath;
        
        // Check if file exists before trying to read it
        if (fs.existsSync(fullPath)) {
            res.writeHead(200, {'Content-Type': extension});
            fs.createReadStream(fullPath).pipe(res);
        } else {
            // File not found - return 404
            res.writeHead(404, {'Content-Type': 'text/plain'});
            res.end('File not found');
        }
        return; // Exit early for static files
    }
    
    // Handle dynamic routes
    let chooseRouter;
    chooseRouter = ((typeof router[urlPath]) !== "undefined") ? router[urlPath] : generalPageController.getNotFoundPage;
    chooseRouter(req, res).catch(err => console.log(err.message));
});

Server.listen(PORT, 'localhost', () => {
    console.log('Server is running at http://localhost:2000');
});

