const controller = require("../controllers/itemController");

function itemRoutes(req, res) {
  const url = req.url.replace(/\/+$/, "") || "/";
  const method = req.method.toUpperCase();

  if (method === "GET" && url === "/items") {
    return controller.getItems(req, res);
  }

  if (method === "GET" && /^\/items\/\d+$/.test(url)) {
    const id = Number(url.split("/")[2]);
    return controller.getItemById(req, res, id);
  }

  if (method === "POST" && url === "/items") {
    return controller.createItem(req, res);
  }

  if (method === "PUT" && /^\/items\/\d+$/.test(url)) {
    const id = Number(url.split("/")[2]);
    return controller.updateItem(req, res, id);
  }

  if (method === "DELETE" && /^\/items\/\d+$/.test(url)) {
    const id = Number(url.split("/")[2]);
    return controller.deleteItem(req, res, id);
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Ruta no encontrada" }));
}

module.exports = itemRoutes;
