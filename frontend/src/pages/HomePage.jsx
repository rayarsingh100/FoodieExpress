import { useEffect, useState } from "react";
import api from "../services/api";
import { fallbackRestaurants } from "../data/seedData";
import RestaurantCard from "../components/RestaurantCard";

export default function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const res = await api.get("/restaurant");
      if (Array.isArray(res.data) && res.data.length > 0) {
        setRestaurants(res.data);
      } else {
        setRestaurants(fallbackRestaurants);
      }
    } catch (error) {
      setRestaurants(fallbackRestaurants);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1>Order food from your favourite restaurants</h1>
            <p>
              Fast delivery, tasty dishes, simple checkout, and live order
              tracking.
            </p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-header">
          <h2>Popular Restaurants</h2>
          <p>{restaurants.length} restaurants available</p>
        </div>

        {loading ? (
          <p>Loading restaurants from backend...</p>
        ) : (
          <div className="grid restaurants-grid">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant._id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}