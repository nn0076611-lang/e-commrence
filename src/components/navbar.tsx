import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 bg-black text-white">
      <Link href="/" className="text-xl font-bold">
        MyShop
      </Link>
      <div className="space-x-4">
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>
      </div>
    </nav>
  );
};

export default Navbar;
