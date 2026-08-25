const http = require('http');
const port = process.env.PORT || 8080; // App Platform injects a PORT variable

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('200 OK\n');
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});