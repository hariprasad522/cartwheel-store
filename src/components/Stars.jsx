const Stars = ({ rating }) => {
  const full = Math.round(rating);

  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`}>
      {"★".repeat(full)}
      {"☆".repeat(5 - full)}
    </span>
  );
};

export default Stars;