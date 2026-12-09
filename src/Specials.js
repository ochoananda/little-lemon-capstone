import { Link } from "react-router-dom";
import FoodCard from "./FoodCard";
const dishes = [
  {
    id: 1,
    name: "Greek Salad",
    price: "$12.99",
    image: "/assets/greek-salad.jpg",
    description:
      "Fresh lettuce, peppers, olives and feta cheese served with a Mediterranean dressing.",
  },
  {
    id: 2,
    name: "Bruschetta",
    price: "$7.99",
    image: "/assets/bruschetta.jpg",
    description: "Grilled bread topped with tomatoes, garlic and olive oil.",
  },
  {
    id: 3,
    name: "Lemon Dessert",
    price: "$5.00",
    image: "/assets/lemon-dessert.jpg",
    description:
      "A light and refreshing lemon dessert inspirted by our family recipe.",
  },
];
function Specials() {
  return (
    <section id="menu">
      <div className="container">
        <div className="specials-heading">
          <h2>This week's specials!</h2>
          <Link to="/order" className="primary-button">
            Online Menu
          </Link>
        </div>
        <div className="specials-grid">
          {dishes.map((dish) => (
            <FoodCard
              key={dish.id}
              name={dish.name}
              price={dish.price}
              image={dish.image}
              description={dish.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
export default Specials;
