const http = require('http');
const fs = require('fs');

const server = http.createServer( (req, res)=>{
    //cek request yang didapat
    console.log('Request Baru Client');
    console.log('host', req.headers.host);
    console.log('Path', req.url);
    console.log('method', req.method);


    //response
      let path = './view/';
    switch(req.url){
        case'/':
        path += 'index.html';
        res.statusCode = 200;
        break;
        case '/about':
        path += 'about.html';
        res.statusCode = 200;
        break;
        case '/contact':
        path += 'contact.html';
        res.statusCode = 301;
        res.setHeader('Location', '/about');
        break;
        default:
        path += '404.html';
        res.statusCode = 404;
        break;
    }
    fs.readFile(path, 'utf8', (err, data) => {
        if (err) {
            console.log(err);
        } else {
            res.setHeader('Content-Type', 'text/html');
        };
        res.write(data);
        res.end();
    })

    //res.setHeader('Content-Type', 'text/html');
    //res.write('<h1>Text Teman Koding</h1>');
    //res.write('<h2>Hello Teman Koding</h2>');
})

server.listen(3000);