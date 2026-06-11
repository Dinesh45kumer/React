import { useNavigate } from "react-router-dom";

function Payment({
  cart,
  setCart,
  orders,
  setOrders
}) {

  const navigate = useNavigate();

  const payNow = () => {
    setOrders([...orders, ...cart]);

    setCart([]);

    alert("Payment Successful");

    navigate("/orders");
  };

  return (
    <div>
      <h1>Payment Page</h1>

      <button onClick={payNow}>
        Pay Now
      </button>
    </div>
  );
}

export default Payment;


// import { useEffect, useState } from "react";
// import { Html5QrcodeScanner } from "html5-qrcode";

// function Payment() {
//   const [scanResult, setScanResult] = useState("");

//   useEffect(() => {
//     const scanner = new Html5QrcodeScanner(
//       "reader",
//       {
//         fps: 10,
//         qrbox: { width: 250, height: 250 },
//       },
//       false
//     );

//     scanner.render(
//       (decodedText) => {
//         setScanResult(decodedText);

//         scanner.clear();
//       },
//       (error) => {
//         console.log(error);
//       }
//     );

//     return () => {
//       scanner.clear().catch(() => {});
//     };
//   }, []);

//   return (
//     <div style={{ textAlign: "center" }}>
//       <h1>QR Payment Scanner</h1>

//       <div
//         id="reader"
//         style={{ width: "350px", margin: "auto" }}
//       ></div>

//       {scanResult && (
//         <div>
//           <h3>Payment QR Data</h3>

//           <p>{scanResult}</p>

//           <button
//             onClick={() =>
//               alert("Payment Successful")
//             }
//           >
//             Confirm Payment
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Payment;