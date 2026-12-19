function Rating({ score = 4.5, reviews = 128 }) {
  const fullStars = Math.floor(score);
  const hasHalf = score - fullStars >= 0.5;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={
            star <= fullStars || (star === fullStars + 1 && hasHalf)
              ? "text-yellow-400"
              : "text-gray-300 dark:text-gray-600"
          }
        >
          ★
        </span>
      ))}
      <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
        {score} ({reviews} reviews)
      </span>
    </div>
  );
}

export default Rating;