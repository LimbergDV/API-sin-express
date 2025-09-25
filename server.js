const http = require("http");
const itemRoutes = require("./routes/itemRoute");

const PORT = 3000;

const server = http.createServer((req, res) => {
  itemRoutes(req, res);
});

server.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
