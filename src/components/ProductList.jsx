import React from "react";

const ProductList = ({ products, addToCart, WHATSAPP_NUMBER }) => {
  const inquiryOnWhatsApp = (productName) => {
    const msg = `Hello, I'm interested in the product: ${productName}. Please share details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const containerStyle = {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
    marginBottom: "20px",
  };

  const cardStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #ddd",
    borderRadius: "5px",
    padding: "10px 15px",
    marginBottom: "10px",
  };

  const buttonStyle = {
    border: "none",
    padding: "8px 12px",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  const addBtn = { ...buttonStyle, backgroundColor: "#28a745", color: "#fff" };
  const whatsBtn = { ...buttonStyle, backgroundColor: "#25D366", color: "#fff" };

  return (
    <section style={containerStyle}>
      <h2>🛍️ Products List</h2>
      {products.map((p) => (
        <div key={p.id} style={cardStyle}>
          <div>
            <h3 style={{ color: "#007bff", margin: 0 }}>{p.name}</h3>
            <p>Price: Rs. {p.price.toFixed(2)}</p>
          </div>
          <div>
            <button style={addBtn} onClick={() => addToCart(p)}>
              Add to Cart
            </button>
            <button style={whatsBtn} onClick={() => inquiryOnWhatsApp(p.name)}>
              Inquiry
            </button>
          </div>
        </div>
      ))}
    </section>
  );
};

export default ProductList;
