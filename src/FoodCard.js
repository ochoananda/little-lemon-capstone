function FoodCard(props) {
  return (
    <article className="food-card">
      <img src={props.image} alt={props.name} />

      <div className="food-card-content">
        <div className="food-card-heading">
          <h3>{props.name}</h3>
          <span>{props.price}</span>
        </div>
        <p>{props.description}</p>
        <p className="delivery-text">
          Order a delivery
          <img
            src="/assets/delivery-icon.svg"
            alt=""
            className="delivery-icon"
          />
        </p>
      </div>
    </article>
  );
}

export default FoodCard;
