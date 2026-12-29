"use client";

import { Suspense, useState } from "react";

function getNextDays(days: number): Date[] {
  const nextDaysArr = [];

  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    nextDaysArr.push(date);
  }

  return nextDaysArr;
}

export default function DatePicker() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7].map((btn) => (
            <div
              key={btn}
              className="h-[42px] w-28 animate-pulse rounded-lg bg-gray-200"
            />
          ))}
        </div>
      }
    >
      <DatePickerButton />
    </Suspense>
  );
}

function DatePickerButton() {
  const days = getNextDays(7);
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {days.map((day) => (
          <button
            onClick={() => setSelected(day.getDate())}
            className={`rounded-lg border border-black px-4 py-2 ${selected === day.getDate() ? "border-black bg-black text-white" : "border-gray-200 hover:border-black"}`}
            key={day.getDate()}
          >
            {day.toLocaleDateString("uk-UA", {
              weekday: "short",
              day: "numeric",
              month: "short",
            })}
          </button>
        ))}
      </div>
      <p>{selected ? `Обрано дату ${selected}` : "Оберіть дату"}</p>
    </>
  );
}
