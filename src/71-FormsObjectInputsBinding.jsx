import { useState } from "react";

const FormsObjectInputsBinding = () => {
  const [date, setDate] = useState({ year: 2025, month: 12, day: 31 });

  function handleChange(field, event) {
    setDate({ ...date, [field]: event.target.value });
  }

  const year = Number(date.year);
  const month = Number(date.month);
  const day = Number(date.day);
  const currentDate = new Date(year, month - 1, day);
  const valid = date.year !== "" && date.month !== "" && date.day !== "" &&
    currentDate.getFullYear() === year && currentDate.getMonth() === month - 1 && currentDate.getDate() === day;
  const weekday = valid ? currentDate.toLocaleDateString("ru-RU", { weekday: "long" }) : "";

  return (
    <div>
      <input type="number" value={date.year} onChange={(event) => handleChange("year", event)} placeholder="Год" />
      <input type="number" value={date.month} onChange={(event) => handleChange("month", event)} placeholder="Месяц" />
      <input type="number" value={date.day} onChange={(event) => handleChange("day", event)} placeholder="День" />
      <p>{date.day}.{date.month}.{date.year} {weekday}</p>
    </div>
  );
};

export default FormsObjectInputsBinding;
