import { User, users } from "./83-ComponentsChildArray";

const ComponentsChildLoop = () => {
  const rows = users.map((user) => (
    <User key={user.id} name={user.name} surn={user.surn} age={user.age} />
  ));

  return (
    <table>
      <tbody>{rows}</tbody>
    </table>
  );
};

export default ComponentsChildLoop;
