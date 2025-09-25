const Item = require("../models/itemModel");

const sendJSON = (res, statusCode, payload) => {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
};

const parseBody = (req) => {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", chunk => raw += chunk);
    req.on("end", () => {
      if (!raw) return resolve(null);
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("JSON inválido"));
      }
    });
  });
};

async function getItems(req, res) {
  sendJSON(res, 200, Item.getAll());
}

async function getItemById(req, res, id) {
  const item = Item.getById(id);
  if (!item) return sendJSON(res, 404, { error: "No encontrado" });
  sendJSON(res, 200, item);
}

async function createItem(req, res) {
  const body = await parseBody(req).catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.qty !== "number") {
    return sendJSON(res, 400, { error: "Body inválido" });
  }
  const item = Item.create(body);
  sendJSON(res, 201, item);
}

async function updateItem(req, res, id) {
  const body = await parseBody(req).catch(() => null);
  if (!body) return sendJSON(res, 400, { error: "Body inválido" });
  const updated = Item.update(id, body);
  if (!updated) return sendJSON(res, 404, { error: "No encontrado" });
  sendJSON(res, 200, updated);
}

async function deleteItem(req, res, id) {
  const deleted = Item.remove(id);
  if (!deleted) return sendJSON(res, 404, { error: "No encontrado" });
  sendJSON(res, 204, {});
}

module.exports = { getItems, getItemById, createItem, updateItem, deleteItem };
