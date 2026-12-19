import product from "../product";

function Description() {
  return (
    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
      {product.description}
    </p>
  );
}

export default Description;