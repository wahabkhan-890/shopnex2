import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

function Cart() {
  const {
    cartProducts,
    totalPrice,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  return (
    <div className="min-h-screen bg-[#F9F4EE] py-10 px-4 sm:px-8">
      <div className="text-center mb-10 border-b border-gray-300 pb-4">
        <h2 className="text-4xl font-bold text-gray-800"> Shopping Cart</h2>
        <p className="text-lg text-gray-500 mt-2">Review your selected items</p>
      </div>

      {cartProducts.length === 0 ? (
        <div className="text-center text-gray-600 text-lg mt-20">
          <p className="text-purple-600 ">Your cart is empty </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white shadow-lg rounded-2xl p-6 space-y-6">
            {cartProducts.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-contain rounded-lg bg-gray-100 p-2"
                />

                <div className="flex-1 sm:ml-6 text-center sm:text-left">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </h3>
                  <p className="text-purple-600  font-medium">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                  <p className=" mt-1 text-purple-600 ">
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-4 sm:mt-0">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="w-9 h-9 rounded-full bg-purple-600 text-white hover:bg-purple-700 flex items-center justify-center text-lg font-bold shadow-sm transition-all"
                  >
                    −
                  </button>

                  <span className="text-lg font-semibold text-gray-800 w-6 text-center">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="w-9 h-9 rounded-full bg-purple-600 text-white hover:bg-purple-700 flex items-center justify-center text-lg font-bold shadow-sm transition-all"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-3 bg-purple-600 text-white px-3 py-1 rounded-lg hover:bg-purple-700 transition-all text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col justify-between">
            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-3 text-center">
              Order Summary
            </h3>
            <div className="flex justify-between text-gray-700 mb-2">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-700 mb-2">
              <span>Shipping</span>
              <span>$10.00</span>
            </div>
            <div className="flex justify-between text-gray-800 mb-6 font-semibold">
              <span>Total</span>
              <span>${(totalPrice + 10).toFixed(2)}</span>
            </div>
            <button className="bg-purple-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-purple-700 transition-all">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
