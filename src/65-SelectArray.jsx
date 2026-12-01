import { useState } from "react";

const SelectArray = () => {
  const cities = ["Москва", "Санкт-Петербург", "Екатеринбург", "Казань"];
  const [city, setCity] = useState(cities[0]);

  return (
    <div>
      <select value={city} onChange={(event) => setCity(event.target.value)}>
        {cities.map((item) => <option key={item}>{item}</option>)}
      </select>
      <p>Ваш выбор: {city}</p>
    </div>
  );
};

export default SelectArray;
