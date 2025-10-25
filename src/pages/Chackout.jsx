import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

export default function Checkout() {
  const { cartProducts, totalPrice } = useContext(CartContext);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-purple-700 mb-10 text-center">
         Checkout
      </h2>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/*  Order Summary */}
        <div className="lg:col-span-2 bg-white shadow-md rounded-2xl p-6">
          <h3 className="text-2xl font-semibold mb-6 border-b pb-3 text-purple-700">
            Order Summary
          </h3>

          {cartProducts.length === 0 ? (
            <p className="text-purple-700 text-center">No items in your cart.</p>
          ) : (
            <div className="space-y-4">
              {cartProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b pb-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-32 h-32 object-contain"
                    />
                    <div>
                      <h4 className="font-semibold text-purple-700">
                        {item.name}
                      </h4>
                      <p className="text-base text-purple-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-purple-700 text-lg">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex justify-between font-bold text-xl text-purple-700">
            <p>Total:</p>
            <p>${totalPrice.toFixed(2)}</p>
          </div>
        </div>

        {/* Billing Details */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h3 className="text-2xl font-semibold mb-6 border-b pb-3 text-purple-700">
            Billing Details
          </h3>
          <form className="space-y-4">
            <div>
              <label className="block text-purple-700 font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-purple-300 rounded-lg p-2 focus:ring-2 focus:ring-purple-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-purple-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="example@gmail.com"
                className="w-full border border-purple-300 rounded-lg p-2 focus:ring-2 focus:ring-purple-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-purple-700 font-medium mb-1">
                Address
              </label>
              <textarea
                rows="3"
                placeholder="Enter your delivery address"
                className="w-full border border-purple-300 rounded-lg p-2 focus:ring-2 focus:ring-purple-400 outline-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-purple-700 font-medium mb-1">
                Payment Method
              </label>
              <select className="w-full border border-purple-300 rounded-lg p-2 focus:ring-2 focus:ring-purple-400 outline-none">
                <option>Cash on Delivery</option>
                <option>Credit / Debit Card</option>
                <option>JazzCash / EasyPaisa</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition-all mt-4"
            >
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
