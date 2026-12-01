import { useState } from "react";

const DataArrayOperations = () => {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);
  const [items, setItems] = useState(["Первый", "Второй", "Третий"]);
  const [selected, setSelected] = useState(null);
  const [text, setText] = useState("");

  function selectItem(index) {
    setSelected(index);
    setText(items[index]);
  }

  function saveItem() {
    if (selected === null) return;
    setItems(items.map((item, index) => index === selected ? text : item));
    setSelected(null);
  }

  function deleteItem(index) {
    setItems(items.filter((item, i) => i !== index));
    setSelected(null);
    setText("");
  }

  return (
    <div>
      <ul>
        {numbers.map((number, index) => (
          <li key={index} onClick={() => setNumbers(numbers.map((item, i) => i === index ? item ** 2 : item))}>{number}</li>
        ))}
      </ul>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <span onClick={() => selectItem(index)}>{item}</span>
            <button onClick={() => deleteItem(index)}>Удалить</button>
          </li>
        ))}
      </ul>
      <input value={text} onChange={(event) => setText(event.target.value)} onBlur={saveItem} />
      <button onClick={() => { setItems([...items].reverse()); setSelected(null); }}>Перевернуть список</button>
    </div>
  );
};

export default DataArrayOperations;
