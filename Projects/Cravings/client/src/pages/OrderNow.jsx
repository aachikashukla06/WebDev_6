import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../config/api.config.js";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import NoDataFound from "../components/NoDataFound";
import defaultRestaurantImage from "../assets/Samplerestaurant.jpg";
import { DEMO_RESTAURANTS } from "../data/demoRestaurants.js";

const OrderNow = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRestaurants = async () => {
    try {
      setIsLoading(true);
      const response = await api.get("/public/restaurants");
      setRestaurants([...(response.data.data || []), ...DEMO_RESTAURANTS]);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not load live restaurants. Showing our featured demo restaurants.",
      );
      setRestaurants(DEMO_RESTAURANTS);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestaurant = (restaurant) => {
    navigate(`/restaurant-details/${restaurant._id}`);
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  if (isLoading) {
    return <Loader height="100vh" width="100%" />;
  }

  return (
    <>
      <header>
        <div className="py-6">
          <h1 className="text-3xl font-bold text-(--color-primary) mb-2 text-center">
            Order From your Favorite Restaurants{" "}
          </h1>
        </div>
      </header>
      <div className="max-w-7xl mx-auto p-4">
        {restaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {restaurants.map((restaurant) => (
              <div
                key={restaurant._id}
                className="border border-(--color-base-300) bg-(--color-base-100) rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                onClick={() => {
                  handleRestaurant(restaurant);
                }}
              >
                <div className="w-full h-48">
                  <img
                    src={restaurant?.coverImage?.url || defaultRestaurantImage}
                    alt={restaurant.restaurantName}
                    className="w-full h-full object-cover rounded-t-xl"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-bold text-(--color-base-content)">
                      {restaurant.restaurantName}
                    </h2>
                    <span className="shrink-0 rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">
                      ★ {restaurant.averageRating || "New"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-(--color-secondary)">{restaurant.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(restaurant.cuisineTypes || []).map((cuisine) => (
                      <span key={cuisine} className="rounded-full bg-(--color-base-200) px-2.5 py-1 text-xs text-(--color-base-content)">
                        {cuisine}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleRestaurant(restaurant);
                    }}
                    className="mt-4 w-full rounded-lg bg-(--color-primary) px-4 py-2.5 font-semibold text-(--color-primary-content) transition hover:opacity-90"
                  >
                    View menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <NoDataFound
            height="100vh"
            width="100%"
            text="No Restaurants Found"
          />
        )}
      </div>
    </>
  );
};

export default OrderNow;
