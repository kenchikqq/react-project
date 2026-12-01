import { useState } from "react";

const InputOutput = () => {
  const [value, setValue] = useState("");

  return (
    <div>
      <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Введите текст" />
      <p>Количество символов: {value.length}</p>
    </div>
  );
};

export default InputOutput;
