import { PricingItems } from "../constants";

const Pricing = () => {
  return (
    <nav className="pricing">

      <ul className="items">
        {PricingItems.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  ); 
};

export default Pricing;





