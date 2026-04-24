import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { fallbackRestaurants } from "../data/seedData";
import DishCard from "../components/DishCard";
import CartSummary from "../components/CartSummary";

export default function RestaurantPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    loadRestaurant();
  }, [id]);

  const loadRestaurant = async () => {
    try {
      const allRestaurants = await api.get("/restaurant");
      const foundRestaurant = allRestaurants.data.find((r) => r._id === id);

      if (foundRestaurant) {
        setRestaurant(foundRestaurant);
      } else {
        const localRestaurant = fallbackRestaurants.find((r) => r._id === id);
        setRestaurant(localRestaurant || fallbackRestaurants[0]);
      }

      try {
        const menuRes = await api.get(`/restaurant/${id}/menu`);
        if (Array.isArray(menuRes.data) && menuRes.data.length > 0) {
          setMenu(menuRes.data);
        } else {
          const localRestaurant = fallbackRestaurants.find((r) => r._id === id);
          setMenu(localRestaurant?.menu || []);
        }
      } catch {
        const localRestaurant = fallbackRestaurants.find((r) => r._id === id);
        setMenu(localRestaurant?.menu || []);
      }
    } catch {
      const localRestaurant = fallbackRestaurants.find((r) => r._id === id);
      setRestaurant(localRestaurant || fallbackRestaurants[0]);
      setMenu(localRestaurant?.menu || []);
    }
  };

  if (!restaurant) return <div className="container section">Loading menu...</div>;

  return (
    <div className="container section">
      <div className="restaurant-banner">
        <div>
          <h1>{restaurant.name}</h1>
          <p>{restaurant.location}</p>
          <p>{menu.length} dishes available</p>
        </div>
      </div>

      <div className="restaurant-layout">
        <div className="menu-grid">
          {menu.map((item, index) => (
            <DishCard
              key={`${item.name}-${index}`}
              restaurant={restaurant}
              item={item}
            />
          ))}
        </div>

        <CartSummary />
      </div>
    </div>
  );
}