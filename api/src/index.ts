import express from "express";
import { getServiceById, services } from "./services.ts";
const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/services", (req, res) => {
  res.json({ services });
});

app.get("/services/:id", (req, res) => {
  const id = req.params.id;
  const service = getServiceById(id);

  if (!service) {
    return res.status(404).json({ error: "Service not found" });
  }

  res.json({ service });
});
app.listen(4000, () => console.log("API: http://localhost:4000"));
