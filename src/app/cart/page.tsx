const CartPage = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {/* Cart Item */}
      <div className="flex items-center justify-between border-b py-4">
        <div className="flex items-center gap-4">
          <img
            src="/headphones.jpg"
            alt="product"
            className="w-20 h-20 object-cover rounded"
          />
          <div>
            <h2 className="font-semibold">Wireless Headphones</h2>
            <p className="text-gray-500">$120</p>
          </div>
        </div>

        <button className="text-red-500 hover:underline">
          Remove
        </button>
      </div>

      {/* Cart Summary */}
      <div className="mt-6 p-6 border rounded-lg">
        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>$120</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Shipping</span>
          <span>$10</span>
        </div>
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>$130</span>
        </div>

        <button className="w-full mt-4 bg-black text-white py-3 rounded">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
