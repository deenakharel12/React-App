import React from "react";

const Cart = ({ cart, removeFromCart, toggleForm }) => {
  const containerStyle = {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
  };

  const listItemStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #eee",
    padding: "8px 0",
  };

  const removeBtn = {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "5px 10px",
    cursor: "pointer",
  };

  const confirmBtn = {
    backgroundColor: "#ffc107",
    border: "none",
    borderRadius: "4px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <section style={containerStyle}>
      <h2>🧺 Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {cart.map((item) => (
            <li key={item.id} style={listItemStyle}>
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>
                Rs. {(item.price * item.quantity).toFixed(2)}
                <button style={removeBtn} onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div style={{ textAlign: "right", marginTop: "15px" }}>
        <p>
          <strong>Total: Rs. {total.toFixed(2)}</strong>
        </p>
        <button style={confirmBtn} onClick={toggleForm}>
          Confirm Order
        </button>
      </div>
    </section>
  );
};

export default Cart;
