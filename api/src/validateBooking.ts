export function validateBooking(body: unknown): string[] {
  const err: string[] = [];
  const { name, time, guests } = (body ?? {}) as Record<string, unknown>;

  const isNameOk = typeof name === "string" && name.trim().length >= 2;
  const isTimeOk =
    typeof time === "string" && time.length === 5 && time[2] === ":";
  const isGuestsOk =
    guests === undefined ||
    (typeof guests === "number" &&
      Number.isInteger(guests) &&
      guests >= 1 &&
      guests <= 10);

  if (!isNameOk) {
    err.push("Invalid name");
  }
  if (!isTimeOk) {
    err.push("Invalid time");
  }
  if (!isGuestsOk) {
    err.push("Invalid guests");
  }

  return err;
}
