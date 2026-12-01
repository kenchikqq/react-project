import { useState } from "react";

const SelectIntro = () => {
  const [city, setCity] = useState("Москва");

  return (
    <div>
      <select value={city} onChange={(event) => setCity(event.target.value)}>
        <option>Москва</option>
        <option>Санкт-Петербург</option>
        <option>Екатеринбург</option>
        <option>Казань</option>
      </select>
      <p>Ваш выбор: {city}</p>
    </div>
  );
};

export default SelectIntro;
