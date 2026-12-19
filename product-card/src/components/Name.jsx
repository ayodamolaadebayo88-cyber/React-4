import product from "../product";

function Name() {
  return (
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
      {product.name}
    </h2>
  );
}

export default Name;