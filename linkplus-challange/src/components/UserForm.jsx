import { useState, useEffect } from "react";

export default function UserForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    () => initial || { name: "", email: "", phone: "", company: { name: "" } }
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) setForm(initial);
  }, [initial]);

  function validate(f) {
    const errs = {};
    if (!f.name.trim()) errs.name = "Name required";
    if (!f.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
      errs.email = "Valid email required";
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === "company") {
      setForm((f) => ({ ...f, company: { ...f.company, name: value } }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;
    onSubmit({ ...form, company: { name: form.company?.name || "" } });
  }

  return (
    <form onSubmit={handleSubmit} className="form-grid surface-card">
      <div>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </div>
      <div>
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <div className="form-error">{errors.email}</div>}
      </div>
      <div>
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />
      </div>
      <div>
        <label>Company</label>
        <input
          name="company"
          value={form.company?.name || ""}
          onChange={handleChange}
        />
      </div>
      <div className="form-actions">
        <button className="btn btn-primary" type="submit">
          Save
        </button>
        {onCancel && (
          <button className="btn" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
