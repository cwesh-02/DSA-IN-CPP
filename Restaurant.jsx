import { useEffect, useState } from "react";
import RestCard from "./RestCard";

export default function Restaurant() {
  const [restData, setRestData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchRestaurants() {
      try {
        // No proxy needed anymore — extension handles CORS
        const swiggyAPI =
          "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.4595&lng=77.0266&is-seo-homepage-enabled=true";

        const response = await fetch(swiggyAPI, {
          method: "GET",
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            Accept: "application/json, text/plain, */*",
            Referer: "https://www.swiggy.com/",
            // Optional: sometimes helps mimic real browser more
            "X-Requested-With": "XMLHttpRequest",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        // Swiggy error check
        if (data?.statusCode !== 0) {
          throw new Error(data?.statusMessage || "Swiggy API error");
        }

        // Dynamically find the restaurant grid card (id changes sometimes)
        const restaurantCard = data?.data?.cards?.find(
          (card) =>
            card?.card?.card?.id === "restaurant_grid_listing" ||
            card?.card?.card?.gridElements?.infoWithStyle?.restaurants?.length > 0
        );

        const restaurants =
          restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

        console.log("Restaurants fetched:", restaurants.length);
        setRestData(restaurants);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchRestaurants();
  }, []);

  return (
    <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
      <h1 className="w-full text-3xl font-bold mb-6">Top Restaurants Near You</h1>

      {loading && (
        <div className="w-full text-center text-xl text-gray-700">
          Loading restaurants...
        </div>
      )}

      {error && (
        <div className="w-full text-center text-red-600 text-xl">
          Error: {error}
          <br />
          <small className="text-gray-600">
            • Make sure Allow CORS extension is enabled and refreshed page
            <br />• Try a different lat/lng (your location: Gurugram → try lat=28.4595 lng=77.0266)
            <br />• Or check console/Network tab for more details
          </small>
        </div>
      )}

      {!loading && !error && restData.length === 0 && (
        <div className="w-full text-center text-gray-600 text-lg">
          No restaurants found — try changing location or check API response in console
        </div>
      )}

      {!loading &&
        !error &&
        restData.map((restInfo) => (
          <RestCard
            key={restInfo?.info?.id || Math.random()}
            restInfo={restInfo}
          />
        ))}
    </div>
  );
}