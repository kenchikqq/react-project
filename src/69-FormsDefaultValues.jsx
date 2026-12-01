const FormsDefaultValues = () => {
  return (
    <div>
      <input defaultValue="Текст по умолчанию" />
      <label>
        <input type="checkbox" defaultChecked />
        Выбрано по умолчанию
      </label>
    </div>
  );
};

export default FormsDefaultValues;
