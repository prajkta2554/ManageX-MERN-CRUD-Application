import { useEffect, useState } from "react";
import { addUser, getUsers } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
  });
  const [error, setError] = useState("");

  // Load users for duplicate check
  useEffect(() => {
    getUsers().then((res) => setUsers(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // ✅ Gmail validation
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(form.email)) {
      return setError(
        "Please enter a valid Gmail address (example@gmail.com)"
      );
    }

    // ✅ Mobile validation (10 digits only)
    if (!/^\d{10}$/.test(form.mobile)) {
      return setError("Mobile number must be exactly 10 digits");
    }

    // ✅ Duplicate check
    const duplicate = users.find(
      (u) => u.email === form.email || u.mobile === form.mobile
    );
    if (duplicate) {
      return setError("Email or Mobile already exists");
    }

    // ✅ Save user
    await addUser(form);
    alert("User added successfully");
    navigate("/");
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Add User</h5>
          </div>

          <div className="card-body">
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  placeholder="Enter full name"
                  required
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="example@gmail.com"
                  required
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Mobile</label>
                <input
                  className="form-control"
                  placeholder="10 digit mobile number"
                  required
                  onChange={(e) =>
                    setForm({ ...form, mobile: e.target.value })
                  }
                />
              </div>

              <div className="text-end">
                <button className="btn btn-success">
                  Save User
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
