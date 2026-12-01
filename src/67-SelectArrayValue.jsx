import { useState } from "react";

const SelectArrayValue = () => {
  const cities = ["Москва", "Санкт-Петербург", "Екатеринбург", "Казань"];
  const [value, setValue] = useState("0");

  return (
    <div>
      <select value={value} onChange={(event) => setValue(event.target.value)}>
        {cities.map((city, index) => <option key={city} value={index}>{city}</option>)}
      </select>
      <p>Номер: {Number(value) + 1}, город: {cities[value]}</p>
    </div>
  );
};

export default SelectArrayValue;
