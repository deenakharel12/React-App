import React, { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CustomerForm from "./components/CustomerForm";

const App = () => {
  const WHATSAPP_NUMBER = "+919366425765";

  const products = [
    { id: 1, name: "Premium Coffee Mug", price: 350.0 },
    { id: 2, name: "Bluetooth Headphones", price: 1200.0 },
    { id: 3, name: "Organic T-Shirt (M)", price: 750.0 },
  ];

  const [cart, setCart] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleForm = () => {
    if (cart.length === 0) {
      alert("Please add items to your cart before confirming order.");
      return;
    }
    setShowForm(!showForm);
  };

  const sendOrderViaWhatsApp = () => {
    const { name, phone, address } = customer;
    if (!name || !phone || !address) {
      alert("Please fill all customer details.");
      return;
    }

    let message = `Hello, I would like to confirm my order.%0A%0A*--- CUSTOMER DETAILS ---*%0AName: ${name}%0APhone: ${phone}%0AAddress: ${address}%0A%0A*--- ORDER DETAILS ---*%0A`;

    let total = 0;
    cart.forEach((item) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
      message += `- ${item.name} (x${item.quantity}) = Rs. ${subtotal.toFixed(2)}%0A`;
    });
    message += `%0A*TOTAL: Rs. ${total.toFixed(2)}*`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen">
      <header className="bg-gray-800 text-white py-4 text-center text-2xl font-bold">
        🛒 Simple E-Commerce Shop
      </header>

      <div className="max-w-3xl mx-auto p-4">
        <ProductList
          products={products}
          addToCart={addToCart}
          WHATSAPP_NUMBER={WHATSAPP_NUMBER}
        />

        <Cart cart={cart} removeFromCart={removeFromCart} toggleForm={toggleForm} />

        {showForm && (
          <CustomerForm
            customer={customer}
            setCustomer={setCustomer}
            sendOrderViaWhatsApp={sendOrderViaWhatsApp}
          />
        )}
      </div>
    </div>
  );
};

export default App;
