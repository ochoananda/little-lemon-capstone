import TestimonialCard from "./TestimonialCard";
const customers = [
  {
    id: 1,
    name: "Sophia",
    initial: "S",
    rating: 5,
    review: "Wonderful food and a lovely atmosphere.",
  },
  {
    id: 2,
    name: "James",
    initial: "J",
    rating: 5,
    review: "The reservation process was so easy.",
  },
  {
    id: 3,
    name: "Emma",
    initial: "E",
    rating: 5,
    review: "Excellent service and delicious food.",
  },
  {
    id: 4,
    name: "Daniel",
    initial: "D",
    rating: 5,
    review: "A perfect place to celebrate with friends.",
  },
];
function CustomersSay() {
  return (
    <section id="testimonials">
      <div className="container">
        <h2>Testimonials</h2>
        <div className="testimonials-grid">
          {customers.map((customer) => (
            <TestimonialCard
              key={customer.id}
              name={customer.name}
              initial={customer.initial}
              rating={customer.rating}
              review={customer.review}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
export default CustomersSay;
