// Simula la base de datos en memoria
let items = [
  { id: 1, name: "Manzana", qty: 10 },
  { id: 2, name: "Plátano", qty: 5 }
];
let nextId = 3;

function getAll() {
  return items;
}

function getById(id) {
  return items.find(i => i.id === id);
}

function create(data) {
  const newItem = { id: nextId++, ...data };
  items.push(newItem);
  return newItem;
}

function update(id, data) {
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...data };
  return items[index];
}

function remove(id) {
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
