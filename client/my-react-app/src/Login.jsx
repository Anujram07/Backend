import React, { useState } from "react";
import axios from "axios";


const Login = () => {
  const [input, setInput] = useState({
    phoneNumber: "",
    otp: "",
  });

  const [isOtpSent, setIsOtpSent] = useState(false);

  // ✅ Update input values
  function handleChange(e) {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  }

  // ✅ Send OTP to backend
  async function sendOtp() {
    if (!input.phoneNumber) {
      alert("Please enter your phone number!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/send-otp", {
        phoneNumber: input.phoneNumber,
      });

      alert(res.data.message || "OTP sent successfully!");
      setIsOtpSent(true);
    } catch (error) {
      console.error("OTP SEND ERROR:", error);
      alert("Failed to send OTP. Check backend logs.");
    }
  }

  // ✅ Verify OTP
  async function verifyOtp() {
    if (!input.otp) {
      alert("Please enter the OTP!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/verify-otp", {
        phoneNumber: input.phoneNumber,
        otp: input.otp,
      });

      if (res.data.success) {
        alert("✅ OTP verified successfully!");
      } else {
        alert("❌ Invalid OTP. Try again.");
      }
    } catch (error) {
      console.error("OTP VERIFY ERROR:", error);
      alert("Verification failed! Check console for details.");
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h2>Login with OTP</h2>

      <fieldset style={{ width: "300px", margin: "auto" }}>
        <input
          type="text"
          name="phoneNumber"
          value={input.phoneNumber}
          onChange={handleChange}
          placeholder="Enter Phone Number"
        />
        <br /><br />

        {!isOtpSent ? (
          <button onClick={sendOtp}>Send OTP</button>
        ) : (
          <>
            <input
              type="text"
              name="otp"
              value={input.otp}
              onChange={handleChange}
              placeholder="Enter OTP"
            />
            <br /><br />
            <button onClick={verifyOtp}>Verify OTP</button>
          </>
        )}
      </fieldset>
    </div>
  );
};

export default Login;
