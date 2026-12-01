import { useState } from "react";

const SelectValue = () => {
  const [age, setAge] = useState("");

  return (
    <div>
      <select value={age} onChange={(event) => setAge(event.target.value)}>
        <option value="">Выберите возраст</option>
        <option value="0-12">От 0 до 12 лет</option>
        <option value="13-17">От 13 до 17 лет</option>
        <option value="18-25">От 18 до 25 лет</option>
        <option value="26+">Старше 25 лет</option>
      </select>
      <p>Возрастная группа: {age}</p>
    </div>
  );
};

export default SelectValue;
