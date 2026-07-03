import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Signup() {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(60);
  
  // Profile state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [aadhar, setAadhar] = useState('');
  const [pan, setPan] = useState('');

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Handle Timer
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
    if (!mobile || mobile.length < 10) {
      setError("Please enter a valid mobile number");
      return;
    }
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
      
      if (data.isRegistered) {
        setStep(4); // Success step - Already registered
      } else {
        setStep(3); // Profile completion
        setMessage("OTP Verified. Please complete your profile.");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !address || !aadhar || !pan) {
      return setError("All fields are required");
    }
    setError('');
    setMessage('');
    
    try {
      const res = await fetch("http://localhost:3002/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, firstName, lastName, address, aadhar, pan })
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Registration failed");
      
      setStep(4); // Success step
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row text-center mt-5 mb-5">
        <div className="col-12 col-md-7 mt-5">
          <img src="media/images/signup.png" alt="Signup" className="img-fluid" style={{ maxWidth: "80%" }} />
        </div>
        
        <div className="col-12 col-md-4 p-5 mt-5 text-start">
          {error && <div className="alert alert-danger p-2">{error}</div>}
          {message && <div className="alert alert-success p-2">{message}</div>}
          
          {step === 1 && (
            <>
              <h2 className="mb-4 text-dark fw-normal">Signup now</h2>
              <p className="text-muted">Or track your existing application.</p>
              <div className="mb-3 mt-4">
                <label htmlFor="mobile" className="form-label text-muted fs-6">Mobile number</label>
                <div className="input-group">
                  <span className="input-group-text bg-white">+91</span>
                  <input type="text" className="form-control" id="mobile" autoFocus value={mobile} onChange={(e) => setMobile(e.target.value)} />
                </div>
                <div className="form-text text-muted mt-2">You will receive an OTP on your number</div>
              </div>
              <button onClick={handleGenerateOtp} type="button" className="btn btn-primary w-100 mt-3 mb-3 fs-5" style={{backgroundColor: "#387ed1", border: "none"}}>Continue</button>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="mb-4 text-dark fw-normal">Verify OTP</h2>
              <p className="text-muted">OTP sent to +91 {mobile}</p>
              <div className="mb-3 mt-4">
                <label htmlFor="otp" className="form-label text-muted fs-6">Enter OTP</label>
                <input type="text" className="form-control" id="otp" autoFocus value={otp} onChange={(e) => setOtp(e.target.value)} />
                <div className="form-text text-muted mt-2">Check backend terminal for OTP</div>
              </div>
              <button onClick={handleVerifyOtp} type="button" className="btn btn-primary w-100 mt-3 mb-3 fs-5" style={{backgroundColor: "#387ed1", border: "none"}}>Verify</button>
              <div className="text-center">
                {timer > 0 ? (
                  <span className="text-muted">Resend OTP in {timer}s</span>
                ) : (
                  <a href="#" className="text-decoration-none" onClick={(e) => { e.preventDefault(); handleGenerateOtp(); }}>Resend OTP</a>
                )}
              </div>
            </>
          )}

          {step === 3 && (
            <form onSubmit={handleSignup}>
              <h2 className="mb-4 text-dark fw-normal">Complete Profile</h2>
              <div className="mb-2">
                <input type="text" className="form-control" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
              </div>
              <div className="mb-2">
                <input type="text" className="form-control" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
              </div>
              <div className="mb-2">
                <input type="text" className="form-control" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
              </div>
              <div className="mb-2">
                <input type="text" className="form-control" placeholder="Aadhar Number" value={aadhar} onChange={(e) => setAadhar(e.target.value)} required />
              </div>
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="PAN Number" value={pan} onChange={(e) => setPan(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary w-100 mt-3 mb-3 fs-5" style={{backgroundColor: "#387ed1", border: "none"}}>Complete Registration</button>
            </form>
          )}

          {step === 4 && (
            <div className="text-center mt-4">
              <h2 className="mb-4 text-success fw-normal">Success!</h2>
              <p className="text-muted fs-5">You are fully registered.</p>
              <p className="text-muted">Please go to the Dashboard to login using your mobile number and OTP.</p>
              <a href="http://localhost:3001" className="btn btn-primary w-100 mt-3 mb-3 fs-5" style={{backgroundColor: "#387ed1", border: "none"}}>Go to Dashboard</a>
            </div>
          )}
        </div>
      </div>
      <div className="row mt-5 pt-5 text-center text-muted" style={{fontSize: "12px", lineHeight: "1.6"}}>
        <p>I authorise Zerodha to contact me even if my number is registered on DND. I authorise Zerodha to fetch my KYC information from the C-KYC registry with my PAN.<br/>Please visit this article to know more.</p>
        <p>If you are looking to open a HUF, Corporate, Partnership, or NRI account, you have to use the <Link to="" className="text-decoration-none">offline forms</Link>. For help, <Link to="" className="text-decoration-none">click here</Link>.</p>
      </div>
    </div>
  );
}

export default Signup;
