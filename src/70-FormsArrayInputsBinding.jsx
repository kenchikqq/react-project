import { useState } from "react";

const FormsArrayInputsBinding = () => {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  function handleChange(index, event) {
    setNumbers(numbers.map((number, i) => i === index ? event.target.value : number));
  }

  const average = numbers.reduce((sum, number) => sum + Number(number), 0) / numbers.length;

  return (
    <div>
      {numbers.map((number, index) => (
        <input key={index} type="number" value={number} onChange={(event) => handleChange(index, event)} />
      ))}
      <p>Среднее арифметическое: {average}</p>
    </div>
  );
};

export default FormsArrayInputsBinding;
