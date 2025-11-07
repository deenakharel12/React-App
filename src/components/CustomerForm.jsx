import React from "react";

const CustomerForm = ({ customer, setCustomer, sendOrderViaWhatsApp }) => {
  const formStyle = {
    backgroundColor: "#f9f9f9",
    padding: "20px",
    marginTop: "20px",
    borderRadius: "5px",
    border: "1px solid #ddd",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  };

  const btnStyle = {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "10px 15px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };

  return (
    <div style={formStyle}>
      <h3>Customer Details</h3>
      <input
        type="text"
        placeholder="Full Name"
        style={inputStyle}
        value={customer.name}
        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
      />
      <input
        type="tel"
        placeholder="Phone Number"
        style={inputStyle}
        value={customer.phone}
        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
      />
      <input
        type="text"
        placeholder="Delivery Address"
        style={inputStyle}
        value={customer.address}
        onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
      />
      <button style={btnStyle} onClick={sendOrderViaWhatsApp}>
        Place Order & Pay via WhatsApp
      </button>
    </div>
  );
};

export default CustomerForm;
