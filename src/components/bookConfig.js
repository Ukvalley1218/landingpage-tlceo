import { ShoppingCart, Trash2, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BOOKS } from "./components/bookConfig";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();

  /* ---------------- URL PARAMS ---------------- */
  const params = new URLSearchParams(location.search);
  const bookCode = params.get("book_code") || "tlceo";
  const selectedType = params.get("type") || "ebook";

  const mainBook = BOOKS.find(b => b.code === bookCode);
  const upsellBooks = BOOKS.filter(b => b.code !== bookCode);

  /* ---------------- CART ---------------- */
  const [cartItems, setCartItems] = useState([
    {
      code: mainBook.code,
      title: mainBook.title,
      type: selectedType,
      price:
        selectedType === "ebook"
          ? mainBook.ebook.discount
          : mainBook.hardcopy.discount,
      actual:
        selectedType === "ebook"
          ? mainBook.ebook.actual
          : mainBook.hardcopy.actual,
      qty: 1,
      cover: mainBook.cover,
      upsell: false,
    },
  ]);

  /* ---------------- CART ACTIONS ---------------- */
  const addUpsellBook = (book, type) => {
    setCartItems(prev => {
      const exists = prev.find(
        i => i.code === book.code && i.type === type
      );
      if (exists) return prev;

      return [
        ...prev,
        {
          code: book.code,
          title: book.title,
          type,
          price:
            type === "ebook"
              ? book.ebook.discount / 2
              : book.hardcopy.discount / 2,
          actual:
            type === "ebook"
              ? book.ebook.actual
              : book.hardcopy.actual,
          qty: 1,
          cover: book.cover,
          upsell: true,
        },
      ];
    });
  };

  const increaseQty = (code, type) => {
    setCartItems(prev =>
      prev.map(i =>
        i.code === code && i.type === type && i.qty < 10
          ? { ...i, qty: i.qty + 1 }
          : i
      )
    );
  };

  const decreaseQty = (code, type) => {
    setCartItems(prev =>
      prev.map(i =>
        i.code === code && i.type === type && i.qty > 1
          ? { ...i, qty: i.qty - 1 }
          : i
      )
    );
  };

  const removeItem = (code, type) => {
    setCartItems(prev =>
      prev.filter(i => !(i.code === code && i.type === type))
    );
  };

  /* ---------------- TOTALS ---------------- */
  const totalActual = cartItems.reduce(
    (sum, i) => sum + i.actual * i.qty,
    0
  );

  const totalDiscounted = cartItems.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* LEFT */}
          <div className="bg-gradient-to-b from-[#123050] to-[#1B497A] p-8 text-white">
            <img
              src={mainBook.cover}
              alt={mainBook.title}
              className="w-56 mx-auto rounded-xl shadow-lg mb-6"
            />

            <p className="text-center text-sm mb-6">
              Add more books at a special discounted price
            </p>

            {upsellBooks.map(book => (
              <div key={book.code} className="bg-white/10 p-4 rounded-xl mb-4">
                <div className="flex items-center gap-4">
                  <img src={book.cover} className="w-16 rounded" />
                  <div>
                    <h3 className="font-semibold">{book.title}</h3>

                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => addUpsellBook(book, "ebook")}
                        className="bg-white text-black px-3 py-1 rounded text-sm"
                      >
                        Ebook ₹{book.ebook.discount / 2}
                      </button>

                      <button
                        onClick={() => addUpsellBook(book, "hardcopy")}
                        className="bg-white text-black px-3 py-1 rounded text-sm"
                      >
                        Hardcopy ₹{book.hardcopy.discount / 2}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <div className="p-8 bg-gray-50">
            <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

            <div className="space-y-4 max-h-[400px] overflow-y-auto">
              {cartItems.map(item => (
                <div
                  key={`${item.code}-${item.type}`}
                  className="flex items-center justify-between bg-white p-4 rounded-xl shadow"
                >
                  <div className="flex items-center gap-3">
                    <img src={item.cover} className="w-12 rounded" />
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-xs text-gray-500">
                        {item.type.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decreaseQty(item.code, item.type)}
                      disabled={item.qty === 1}
                      className="w-6 h-6 bg-gray-200 rounded"
                    >
                      −
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => increaseQty(item.code, item.type)}
                      className="w-6 h-6 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-xs line-through text-gray-400">
                      ₹{item.actual * item.qty}
                    </p>
                    <p className="font-bold">
                      ₹{item.price * item.qty}
                    </p>
                  </div>

                  <Trash2
                    onClick={() => removeItem(item.code, item.type)}
                    className="text-red-500 cursor-pointer"
                    size={18}
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-6 text-lg font-bold">
              <span>Total</span>
              <div>
                <span className="line-through text-gray-400 mr-2">
                  ₹{totalActual}
                </span>
                <span>₹{totalDiscounted}</span>
              </div>
            </div>

            <button
              onClick={() => alert("Proceed to payment")}
              className="mt-6 w-full bg-gradient-to-b from-[#123050] to-[#1B497A] text-white py-4 rounded-full font-bold flex items-center justify-center gap-2"
            >
              <ShoppingCart />
              Checkout ₹{totalDiscounted}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
