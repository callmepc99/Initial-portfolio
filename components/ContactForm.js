"use client";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/portfolio";

const empty = { name: "", email: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address, like name@example.com.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters so I know what you need.";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function onChange(e) {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    setSent(false);
    if (Object.keys(errors).length) setErrors(validate(next));
  }

  function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    // No backend needed: open the visitor's email app with the message filled in.
    const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\nReply to: ${values.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setValues(empty);
  }

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {name === "message" ? (
        <textarea id={name} name={name} rows={5} value={values[name]} onChange={onChange} aria-invalid={!!errors[name]} aria-describedby={`${name}-err`} />
      ) : (
        <input id={name} name={name} value={values[name]} onChange={onChange} aria-invalid={!!errors[name]} aria-describedby={`${name}-err`} {...props} />
      )}
      <p id={`${name}-err`} className="error" role="alert">{errors[name]}</p>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card form">
      {field("name", "Your name", { autoComplete: "name" })}
      {field("email", "Your email", { type: "email", autoComplete: "email" })}
      {field("message", "Message")}
      <button type="submit" className="btn btn-primary"><Send size={16} /> Send message</button>
      {sent && (
        <p className="success" role="status"><CheckCircle2 size={16} /> Your email app should open with the message ready to send.</p>
      )}
    </form>
  );
}
