// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const App = () => {
//   const [amount, setAmount] = useState(0);
//   const [rzpLoaded, setRzpLoaded] = useState(false);

//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src = "https://checkout.razorpay.com/v1/checkout.js";
//     script.async = true;
//     script.onload = () => {
//       setRzpLoaded(true);
//       console.log("Razorpay script loaded");
//     };
//     script.onerror = () => console.error("Failed to load Razorpay script");
//     document.body.appendChild(script);

//     return () => {
//       if (document.body.contains(script)) {
//         document.body.removeChild(script);
//       }
//     };
//   }, []);

//   const handlePay = async () => {
//     if (!rzpLoaded) {
//       alert("Razorpay is still loading. Please wait.");
//       return;
//     }

//     try {
//       let res = await axios.post(
//         "http://localhost:3000/api/payment/create-order",
//         { amount }
//       );

//       if (res) {
//         console.log("res->", res);

//         let options = {
//           key: res.data?.rzp_key_id,
//           amount: res.data?.amount,
//           currency: "INR",
//           order_id: res.data?.order.order_id,
//           name: "FS33/E-comm",
//           description: "Test Transaction",
//           handler: async (response) => {
//             let verifyRes = await axios.post(
//               "http://localhost:3000/api/payment/verify-payment",
//               response
//             );
//             if (verifyRes) {
//               console.log(verifyRes);
//             }
//           },
//           theme: {
//             color: "red",
//           },
//         };

//         let rzp = new window.Razorpay(options);  // Now safe to use
//         rzp.open();
//       }
//     } catch (error) {
//       console.log("error in orders api", error);
//     }
//   };

//   return (
//     <div>
//       <h1>hello</h1>
//       <input
//         onChange={(e) => setAmount(e.target.value)}
//         type="number"
//         placeholder="Enter amount"
//       />
//       <button onClick={handlePay} disabled={!rzpLoaded}>
//         Pay now {rzpLoaded ? "" : "(Loading...)"}
//       </button>
//     </div>
//   );
// };

// export default App;














import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const App = () => {
  const [amount, setAmount] = useState("");
  const [rzpLoaded, setRzpLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setRzpLoaded(true);
    script.onerror = () => console.error("Failed to load Razorpay script");
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handlePay = async () => {
    if (!rzpLoaded) return alert("Razorpay loading...");

    try {
      const res = await axios.post(
        "http://localhost:3000/api/payment/create-order",
        { amount }
      );

      const options = {
        key: res.data?.rzp_key_id,
        amount: res.data?.amount,
        currency: "INR",
        order_id: res.data?.order.order_id,
        name: "RAZORPAY",
        description: "Test Transaction",
        handler: async (response) => {
          await axios.post(
            "http://localhost:3000/api/payment/verify-payment",
            response
          );
        },
        theme: { color: "#111" },
      };

      new window.Razorpay(options).open();
    } catch (error) {
      console.log("error in orders api", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-700 p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Razorpay 
        </h1>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 border rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <button
          onClick={handlePay}
          disabled={!rzpLoaded}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold p-3 rounded-xl transition disabled:opacity-50"
        >
          {rzpLoaded ? "Pay Now" : "Loading..."}
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Secure payment powered by Razorpay
        </p>
      </motion.div>
    </div>
  );
};

export default App;
