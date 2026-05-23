import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  sendOtpApi,
  verifyOtpApi,
  resetPasswordApi,
} from "../api/authApi";
import FormField from "../components/molecules/FormField";
import Button from "../components/atoms/Button";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendOtp = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await sendOtpApi({ email: form.email });
      alert("OTP sent to your email");
      setStep(2);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await verifyOtpApi({
        email: form.email,
        otp: form.otp,
      });

      alert("OTP verified");
      setStep(3);
    } catch (error) {
      alert(error.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      alert("Password does not match");
      return;
    }

    try {
      setLoading(true);

      await resetPasswordApi({
        email: form.email,
        otp: form.otp,
        newPassword: form.newPassword,
      });

      alert("Password reset successful");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="auth-card forgot-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1>Forgot Password</h1>
      <p>Reset your password using email OTP.</p>

      <div className="step-box">
        <span className={step >= 1 ? "active" : ""}>Email</span>
        <span className={step >= 2 ? "active" : ""}>OTP</span>
        <span className={step >= 3 ? "active" : ""}>Password</span>
      </div>

      {step === 1 && (
        <form onSubmit={sendOtp}>
          <FormField
            label="Registered Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <Button type="submit" className="w-full">
            {loading ? "Sending..." : "Send OTP"}
          </Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={verifyOtp}>
          <FormField
            label="Enter OTP"
            name="otp"
            value={form.otp}
            onChange={handleChange}
            placeholder="6 digit OTP"
            required
          />

          <Button type="submit" className="w-full">
            {loading ? "Verifying..." : "Verify OTP"}
          </Button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={resetPassword}>
          <FormField
            label="New Password"
            name="newPassword"
            type="password"
            value={form.newPassword}
            onChange={handleChange}
            required
          />

          <FormField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <Button type="submit" className="w-full">
            {loading ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      )}

      <p className="auth-link">
        Remember password? <Link to="/login">Login</Link>
      </p>
    </motion.div>
  );
};

export default ForgotPassword;