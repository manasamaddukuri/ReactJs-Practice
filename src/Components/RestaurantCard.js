import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
  const { resData } = props;
  //   const {
  //     cloudinaryImageId,
  //     name,
  //     avgRating,
  //     cuisines,
  //     deliveryTime,
  //     costForTwo,
  //   } = resData?.data;

  const {
    cloudinaryImageId,
    name,
    avgRating,
    cuisines,
    deliveryTime,
    costForTwo,
    sla,
  } = resData?.info || {};

  //   const imageUrl = cloudinaryImageId.startsWith("http")
  //     ? cloudinaryImageId
  //     : `${CDN_URL}${cloudinaryImageId}`;
  //   console.log("image loading");

  return (
    <div
      className="res-card"
      style={{ backgroundColor: "rgba(241, 226, 222, 0.45)" }}
    >
      {/* <img
        src={imageUrl}
        alt={`${name} restaurant`}
        onError={() =>
          console.log(`Failed to load image for ${name}: ${imageUrl}`)
        }
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      /> */}

      <img src={CDN_URL + cloudinaryImageId} alt={name} />
      <h3 style={{ padding: "5px" }}>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4 className="rating">{avgRating} stars</h4>
      <h4>₹{costForTwo}</h4>
      <h4>{deliveryTime} mins</h4>
    </div>
  );
};

export default RestaurantCard;
