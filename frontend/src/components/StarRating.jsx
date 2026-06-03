const StarRating = ({ value }) => {
  return (
    <span>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{ color: star <= value ? '#ffc107' : '#dee2e6', fontSize: '1.1rem' }}
        >
          ★
        </span>
      ))}
    </span>
  );
};

export default StarRating;
