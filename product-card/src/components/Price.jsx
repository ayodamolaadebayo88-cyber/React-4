import product from "../product";

function Price() {
  return (
    <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
      ₦{product.price.toLocaleString()}
    </p>
  );
}

export default Price;