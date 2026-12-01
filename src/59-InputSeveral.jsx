import { useState } from "react";

const InputSeveral = () => {
  const [values, setValues] = useState(["", "", "", "", ""]);

  function handleChange(index, value) {
    setValues(values.map((item, i) => i === index ? value : item));
  }

  const numbers = values.filter((value) => value !== "").map(Number);
  const average = numbers.length ? numbers.reduce((sum, number) => sum + number, 0) / numbers.length : "";

  return (
    <div>
      {values.map((value, index) => (
        <input key={index} type="number" value={value} onChange={(event) => handleChange(index, event.target.value)} />
      ))}
      <p>Среднее арифметическое: {average}</p>
    </div>
  );
};

export default InputSeveral;
