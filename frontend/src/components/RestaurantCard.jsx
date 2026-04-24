import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  return (
    <div className="card restaurant-card">
      <img src={restaurant.image} alt={restaurant.name} className="restaurant-img" />
      <div className="card-body">
        <h3>{restaurant.name}</h3>
        <p>{restaurant.location}</p>
        <p>{restaurant.menu?.length || 0} dishes available</p>
        <Link to={`/restaurant/${restaurant._id}`} className="primary-btn">
          View Menu
        </Link>
      </div>
    </div>
  );
}