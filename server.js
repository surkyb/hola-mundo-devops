const http = require('node:http');

function createServer() {
  return http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<!doctype html><title>Hola Mundo</title><h1>¡Hola Mundo desde DevOps!</h1>');
  });
}

// Solo arranca el servidor al ejecutar "node server.js", no al importarlo en las pruebas.
if (require.main === module) {
  const port = process.env.PORT || 3000; // Render define PORT por su cuenta
  createServer().listen(port, () => console.log(`Escuchando en el puerto ${port}`));
}

module.exports = { createServer };
