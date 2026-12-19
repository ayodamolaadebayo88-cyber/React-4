import product from "../product";

function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
    />
  );
}

export default Image;