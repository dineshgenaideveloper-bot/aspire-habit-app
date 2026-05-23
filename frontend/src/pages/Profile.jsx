import { useState } from "react";
import { updateProfileApi } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    workType: user?.workType || "IT",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProfileApi(form);
    alert("Profile updated. Please login again to refresh profile.");
  };

  return (
    <div className="profile-page">
      <h1 className="page-title">Profile Details</h1>

      <form className="profile-card" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <label>Email</label>
        <input value={user?.email} disabled />

        <label>Phone</label>
        <input
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <label>Work Type</label>
        <select
          value={form.workType}
          onChange={(e) => setForm({ ...form, workType: e.target.value })}
        >
          <option>IT</option>
          <option>CIVIL</option>
          <option>FARMER</option>
          <option>MECHANIC</option>
          <option>OTHER</option>
        </select>

        <button>Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;