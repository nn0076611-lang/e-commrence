
import Link from "next/link";
import { Product } from "./types/product";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.title} className="h-40 w-full object-cover"/>
      <h2 className="mt-2 font-semibold">{product.title}</h2>
      <p className="text-gray-600">${product.price}</p>
      <Link
        href={`/product/${product.id}`}
        className="block mt-2 text-center bg-black text-white py-2 rounded"
      >
        View
      </Link>
    </div>
  );
};

export default ProductCard;
