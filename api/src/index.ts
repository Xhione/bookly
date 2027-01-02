import express from "express";
import { validateBooking } from "./validateBooking.ts";

import { prisma } from "./db.ts";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/services", async (req, res) => {
  const services = await prisma.service.findMany();

  res.json({ services });
});

app.get("/services/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) {
    return res.status(404).json({ error: "Service not found" });
  }

  res.json({ service });
});

app.post("/bookings", async (req, res) => {
  const errors = validateBooking(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { name, serviceId, startsAt } = req.body;

  const service = await prisma.service.findUnique({ where: { id: serviceId } });
  if (!service) {
    return res.status(404).json({ error: "Invalid service id" });
  }
  const booking = await prisma.booking.create({
    data: { name, serviceId, startsAt: new Date(startsAt) },
  });
  res.status(201).json({ booking });
});
app.listen(4000, () => console.log("API: http://localhost:4000"));
