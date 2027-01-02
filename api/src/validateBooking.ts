export function validateBooking(body: unknown): string[] {
  const err: string[] = [];
  const { name, serviceId, startsAt } = (body ?? {}) as Record<string, unknown>;

  const isNameOk = typeof name === "string" && name.trim().length >= 2;
  const isServiceIdOk =
    typeof serviceId === "number" &&
    Number.isInteger(serviceId) &&
    serviceId >= 1;
  const isStartsAtOk =
    typeof startsAt === "string" && !Number.isNaN(Date.parse(startsAt));

  if (!isNameOk) {
    err.push("Invalid name");
  }
  if (!isServiceIdOk) {
    err.push("Invalid serviceId");
  }
  if (!isStartsAtOk) {
    err.push("Invalid startsAt");
  }

  return err;
}
