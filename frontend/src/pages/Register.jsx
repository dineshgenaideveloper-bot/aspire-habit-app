import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import FormField from "../components/molecules/FormField";
import Button from "../components/atoms/Button";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    tenantId: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await register(form);
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <motion.div
      className="auth-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1>Create account</h1>
      <p>Your account is saved in ASPIRE_HABBIT main database.</p>

      <form onSubmit={handleSubmit}>
        <FormField label="Name" name="name" value={form.name} onChange={handleChange} required />
        <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
        <FormField label="Password" name="password" type="password" value={form.password} onChange={handleChange} required />
        <FormField label="Tenant ID" name="tenantId" value={form.tenantId} onChange={handleChange} placeholder="TENANT_001" />

        <Button type="submit" className="w-full">
          Register
        </Button>
      </form>

      <p className="auth-link">
        Already have account? <Link to="/login">Login</Link>
      </p>
    </motion.div>
  );
};

export default Register;