import { useState, useEffect } from "react";
import axios from "axios";

const initialForm = {
  name: "",
  email: "",
  birthday: "",
};

export default function Szerkeszt() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fel, SetFel] = useState([]);
  const [id, SetId] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((response) => {
        SetFel(response.data);
      })
      .catch((error) => {
        console.error("Hiba a lekérdezés során", error);
      });
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await axios.put("http://localhost:3000/users/" + id, form);
      setSuccess("Sikeres mentés!");
      setForm(initialForm);
    } catch (err) {
      const message =
        err?.response?.data?.Hiba ||
        err?.response?.data?.Szerverhiba ||
        "Sikertelen mentés. Ellenőrizd a mezőket vagy a szervert.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (event) => {
    const selectedId = event.target.value;
    SetId(selectedId);

    const selectedUser = fel.find(
      (item) => String(item.user_id) === String(selectedId)
    );

    if (selectedUser) {
      setForm({
        name: selectedUser.name ?? "",
        email: selectedUser.email ?? "",
        birthday: selectedUser.birthday
          ? String(selectedUser.birthday).slice(0, 10)
          : "",
      });
    } else {
      setForm(initialForm);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <select
          className="form-select"
          aria-label="Felhasználó választása"
          value={id}
          onChange={handleSelect}
        >
          <option value="" disabled>
            Felhasználó választása
          </option>
          {fel.map((user) => (
            <option key={user.user_id} value={user.user_id}>
              {user.name}
            </option>
          ))}
        </select>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Teljes név
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="birthday" className="form-label">
            Születési idő
          </label>
          <input
            type="date"
            className="form-control"
            id="birthday"
            name="birthday"
            value={form.birthday}
            onChange={handleChange}
            required
          />
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="col-12">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading && (
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
            )}
            {loading ? "Feltöltés..." : "Feltöltés"}
          </button>
        </div>
      </form>
    </>
  );
}
