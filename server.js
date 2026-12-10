const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, 'index.html'));

function createServer() {
  return http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page);
  });
}

// Solo arranca el servidor al ejecutar "node server.js", no al importarlo en las pruebas.
if (require.main === module) {
  const port = process.env.PORT || 3000; // Render define PORT por su cuenta
  createServer().listen(port, () => console.log(`Escuchando en el puerto ${port}`));
}

module.exports = { createServer };
