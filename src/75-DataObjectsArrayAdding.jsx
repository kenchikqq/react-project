import { useState } from "react";

const initialNotes = [
  { id: "1", prop1: "value11", prop2: "value12", prop3: "value13" },
  { id: "2", prop1: "value21", prop2: "value22", prop3: "value23" },
  { id: "3", prop1: "value31", prop2: "value32", prop3: "value33" },
];

const DataObjectsArrayAdding = () => {
  const [notes, setNotes] = useState(initialNotes);
  const [values, setValues] = useState({ prop1: "", prop2: "", prop3: "" });

  function addNote(note) {
    setNotes([...notes, { id: crypto.randomUUID(), ...note }]);
  }

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  return (
    <div>
      <ul>{notes.map((note) => <li key={note.id}>{note.prop1} {note.prop2} {note.prop3}</li>)}</ul>
      <button onClick={() => addNote({ prop1: "Новый", prop2: "элемент", prop3: "списка" })}>Добавить элемент</button>
      <div>
        <input name="prop1" value={values.prop1} onChange={handleChange} />
        <input name="prop2" value={values.prop2} onChange={handleChange} />
        <input name="prop3" value={values.prop3} onChange={handleChange} />
        <button onClick={() => { addNote(values); setValues({ prop1: "", prop2: "", prop3: "" }); }}>Добавить из полей</button>
      </div>
    </div>
  );
};

export default DataObjectsArrayAdding;
