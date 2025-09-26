const Shimmer = () => {
  const shimmerCards = Array.from({ length: 12 });

  return (
    <div className="shimmer-container">
      {shimmerCards.map((_, index) => (
        <div className="shimmer-card" key={index}>
          <div className="shimmer-image"></div>
          <div className="shimmer-title"></div>
          <div className="shimmer-info"></div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;
