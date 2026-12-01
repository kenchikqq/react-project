import { useState } from "react";

const InputFunction = () => {
  const [age, setAge] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  function getBirthYear(value) {
    return new Date().getFullYear() - Number(value);
  }

  function toCelsius(value) {
    return (Number(value) - 32) * 5 / 9;
  }

  return (
    <div>
      <input type="number" value={age} onChange={(event) => setAge(event.target.value)} placeholder="Возраст" />
      <p>Год рождения: {age !== "" && getBirthYear(age)}</p>
      <input type="number" value={fahrenheit} onChange={(event) => setFahrenheit(event.target.value)} placeholder="Градусы Фаренгейта" />
      <p>Градусы Цельсия: {fahrenheit !== "" && toCelsius(fahrenheit)}</p>
    </div>
  );
};

export default InputFunction;
