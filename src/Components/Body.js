import RestaurantCard from "./RestaurantCard";
import React, { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
const Body = () => {
  // local state variable
  const [listOfRestaurant, setListOfRestaurant] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    console.log(json);
    // setListOfRestaurant(json.data.cards[2].data.data.cards);

    // setListOfRestaurant(
    //   json?.data?.cards?.[4]?.card?.card?.gridElements?.infoWithStyle
    //     ?.restaurants || []
    // );

    const restaurants =
      json?.data?.cards?.[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants || [];

    setListOfRestaurant(restaurants);
    setAllRestaurants(restaurants);
  };

  return listOfRestaurant.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      {/* search box logic  */}

      <div className="controls-bar">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search restaurants..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            className="btn"
            onClick={() => {
              const filtered = allRestaurants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setListOfRestaurant(filtered);
            }}
          >
            Search
          </button>
        </div>

        {/* Top rated filtyer logic */}

        <div className="filter">
          <button
            className="btn"
            onClick={() => {
              // Filter logic for rating
              const filterList = allRestaurants.filter(
                (res) => parseFloat(res.info.avgRating) > 4.2
              );
              setListOfRestaurant(filterList);
            }}
          >
            Top Rated Restaurants
          </button>
        </div>
      </div>
      <div className="res-container">
        {listOfRestaurant.map((restaurant, index) => (
          <RestaurantCard key={index} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
