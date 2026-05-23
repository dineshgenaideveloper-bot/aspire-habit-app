import { useState } from "react";
import { changePasswordApi } from "../api/authApi";

const ChangePassword = () => {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await changePasswordApi(form);

    alert("Password changed successfully");

    setForm({
      oldPassword: "",
      newPassword: "",
    });
  };

  return (
    <div>
      <h1 className="page-title">Change Password</h1>

      <form className="profile-card" onSubmit={handleSubmit}>
        <label>Old Password</label>
        <input
          type="password"
          value={form.oldPassword}
          onChange={(e) =>
            setForm({ ...form, oldPassword: e.target.value })
          }
        />

        <label>New Password</label>
        <input
          type="password"
          value={form.newPassword}
          onChange={(e) =>
            setForm({ ...form, newPassword: e.target.value })
          }
        />

        <button>Change Password</button>
      </form>
    </div>
  );
};

export default ChangePassword;