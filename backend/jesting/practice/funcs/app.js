import express from "express";

const app = express();
app.use(express.json());

let items = [];
let nextId = 1;

export function resetItems() {
  items = [];
  nextId = 1;
}

app.post("/items", (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ error: "Name is required" });
  }
  const item = { id: nextId++, name: req.body.name };
  items.push(item);
  res.status(201).json(item);
});

app.get("/items/:id", (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});

app.delete("/items/:id", (req, res) => {
  const index = items.findIndex((i) => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Item not found" });
  items.splice(index, 1);
  res.status(204).end();
});

app.put("/items/:id", (req, res) => {
    const item = items.find((i) => i.id === Number(req.params.id));
    if (!item) return res.status(404).json({ error: "Item not found" });
    if (!req.body.name) {
        return res.status(400).json({ error: "Name is required" });
    };
    item.name = req.body.name;
    res.json(item);
})

export default app;