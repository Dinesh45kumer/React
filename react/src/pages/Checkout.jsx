import { useState } from "react";

function Checkout() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [showQR, setShowQR] = useState(false);

  const generatePaymentQR = () => {
    if (!name || !phone || !address) {
      alert("Please fill all details");
      return;
    }

    setShowQR(true);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <br /><br />

      <textarea
        rows="4"
        cols="40"
        placeholder="Full Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <br /><br />

      <button onClick={generatePaymentQR}>
        Generate Payment QR
      </button>

      {showQR && (
        <div style={{ marginTop: "20px" }}>
          <h2>Scan To Pay</h2>

          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=yourupiid@okaxis&pn=EcommerceStore&am=100"
            alt="Payment QR"
          />

          <h3>Delivery Address</h3>

          <p><strong>Name:</strong> {name}</p>
          <p><strong>Phone:</strong> {phone}</p>
          <p><strong>Address:</strong> {address}</p>

          <button
            onClick={() =>
              alert("Order Placed Successfully")
            }
          >
            Confirm Order
          </button>
        </div>
      )}
    </div>
  );
}

export default Checkout;