import { testItems } from "../constants";

const test = () => {
  return (
    <nav className="test">

      <ul className="items">
        {testItems.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  ); 
};

export default test;





