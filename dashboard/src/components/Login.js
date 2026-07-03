import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let interval;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleGenerateOtp = async () => {
    if (!mobile || mobile.length < 10) return setError("Please enter a valid mobile number");
    setError('');
    setMessage('');
    
    try {
      const res = await fetch("http://localhost:3002/auth/generate-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate OTP");
      
      setStep(2);
      setTimer(60);
      setMessage(data.message);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) return setError("Please enter the OTP");
    setError('');
    setMessage('');
    
    try {
      const res = await fetch("http://localhost:3002/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, otp })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Invalid OTP");
      
      if (!data.isRegistered) {
        throw new Error("You are not registered. Please sign up first on the main website.");
      }

      localStorage.setItem("dashboard_mobile", mobile);
      onLogin();
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '400px', textAlign: 'center' }}>
        <h2 style={{ fontWeight: '400', marginBottom: '10px', color: '#424242' }}>Login to Dashboard</h2>
        
        {error && <div style={{ color: 'red', marginBottom: '15px', fontSize: '14px', backgroundColor: '#ffe5e5', padding: '8px', borderRadius: '4px' }}>{error}</div>}
        {message && <div style={{ color: 'green', marginBottom: '15px', fontSize: '14px', backgroundColor: '#e5ffe5', padding: '8px', borderRadius: '4px' }}>{message}</div>}

        {step === 1 && (
          <div>
            <input 
              type="text" 
              placeholder="Mobile Number" 
              value={mobile} 
              onChange={(e) => setMobile(e.target.value)}
              style={{ width: '100%', padding: '12px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '4px', outline: 'none', boxSizing: 'border-box' }}
              autoFocus
            />
            <button onClick={handleGenerateOtp} style={{ width: '100%', padding: '12px', backgroundColor: '#387ed1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: '500' }}>
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>OTP sent to +91 {mobile}</p>
            <input 
              type="text" 
              placeholder="Enter OTP" 
              value={otp} 
              onChange={(e) => setOtp(e.target.value)}
              style={{ width: '100%', padding: '12px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '4px', textAlign: 'center', letterSpacing: '5px', outline: 'none', boxSizing: 'border-box' }}
              autoFocus
            />
            <button onClick={handleVerifyOtp} style={{ width: '100%', padding: '12px', backgroundColor: '#387ed1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: '500' }}>
              Login
            </button>
            <div style={{ marginTop: '15px', fontSize: '14px' }}>
              {timer > 0 ? (
                <span style={{ color: '#999' }}>Resend OTP in {timer}s</span>
              ) : (
                <a href="#" onClick={(e) => { e.preventDefault(); handleGenerateOtp(); }} style={{ color: '#387ed1', textDecoration: 'none' }}>Resend OTP</a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
