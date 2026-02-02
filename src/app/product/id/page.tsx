import { products } from "@/data/products";

interface Props {
  params: { id: string };
}

export default function ProductPage({ params }: Props) {
  const product = products.find(
    (p) => p.id === Number(params.id)
  );

  if (!product) return <p>Product not found</p>;

  return (
    <div className="max-w-xl mx-auto">
      <img src={product.image} className="w-full h-64 object-cover"/>
      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p className="text-xl mt-2">${product.price}</p>
      <button className="mt-4 w-full bg-black text-white py-3 rounded">
        Add to Cart
      </button>
    </div>
  );
}
