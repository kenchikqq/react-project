import { Employee } from "./81-ComponentsProps";

const ComponentsChild = () => {
  const surname = "Котов";
  const name = "Максим";
  const patronymic = "Сергеевич";
  const salary = 60000;

  return <Employee surname={surname} name={name} patronymic={patronymic} salary={salary} />;
};

export default ComponentsChild;
