import { useEffect, useState } from "react";
import { getUser, updateUser } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({});

  useEffect(() => {
    getUser(id).then(res => setForm(res.data));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(form.mobile)) {
      return alert("Mobile must be 10 digits");
    }
    await updateUser(id, form);
    alert("User updated successfully");
    navigate("/");
  };

  return (
    <div className="card p-4">
      <h4>Edit User</h4>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          value={form.name || ""}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          value={form.email || ""}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="form-control mb-3"
          value={form.mobile || ""}
          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
        />
        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}
