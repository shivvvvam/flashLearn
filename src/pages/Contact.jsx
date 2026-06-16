import React, { useState } from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';

const socialLinks = [
  { name: "Github", url: "https://github.com/vaishali-s18/FlashLearn-app", iconClass: "bi bi-github" },
  { name: "LinkedIn", url: "https://linkedin.com/company/flashlearn", iconClass: "bi bi-linkedin" },
  { name: "Email", url: "mailto:support@flashlearn.com", iconClass: "bi bi-envelope" },
];

const faqs = [
  {
    question: "How fast is your response time?",
    answer: "We reply within 24 business hours—often much faster!"
  },
  {
    question: "Can I suggest a feature?",
    answer: "Yes! We love feedback. Drop your ideas with subject 'Feature Suggestion'."
  },
  {
    question: "Is support free?",
    answer: "Absolutely. All users get friendly, free support."
  }
];

const initialState = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

const Contact = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);

  function validate(val) {
    let errors = {};
    if (!val.name.trim()) errors.name = "Name is required.";
    if (!val.email.trim()) errors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(val.email)) errors.email = "Invalid email address.";
    if (!val.subject.trim()) errors.subject = "Subject required.";
    if (!val.message.trim()) errors.message = "Please enter a message.";
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(initialState);
    }, 1600);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  }

  return (
    <div
      className="contact-page"
      style={{
        width: "100%",
        minHeight: "640px",
        padding: "0",
        background: "linear-gradient(120deg, #ebf8e1 60%, #d2eafc 100%)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center"
      }}
    >
      <div
        style={{
          flex: "1 1 400px",
          minWidth: "340px",
          background: "linear-gradient(108deg, #34c98e 90%, #5ae1ff 100%)",
          color: "white",
          padding: "2.2rem 2.5rem 2rem 2.5rem",
          borderTopRightRadius: "38px",
          display: "flex",
          flexDirection: "column",
          alignItems: "start",
          justifyContent: "center"
        }}
      >
        <h2
          style={{
            fontSize: "2.1rem",
            fontWeight: "bold",
            marginBottom: "1.3rem",
            letterSpacing: "1.8px"
          }}
        >
          Contact Us
        </h2>
        <div style={{ marginBottom: "1.6rem", fontSize: "1.2rem" }}>
          For feedback or support, email us at
          <span
            style={{
              marginLeft: "6px",
              fontWeight: "bold",
              color: "#ffd600",
              textShadow: "0 0 8px #fff"
            }}
          >
            <a href="mailto:support@flashlearn.com" style={{ color: "#ffd600", textDecoration: "none" }}>
              support@flashlearn.com
            </a>
          </span>
        </div>
        <div style={{ marginBottom: "1.5rem", fontSize: "1.1rem" }}>
          <strong>Follow us:</strong>
          <div style={{ display: "flex", gap: "1rem", marginTop: "0.3rem" }}>
            {socialLinks.map((l, i) => (
              <a
                key={i}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                title={l.name}
                style={{
                  fontSize: "2rem",
                  background: "#f4ffef",
                  borderRadius: "11px",
                  display: "inline-block",
                  padding: ".2rem .6rem",
                  color: "#2946d3",
                  textDecoration: "none",
                  transition: "transform 0.23s"
                }}
              >
                <i className={l.iconClass} aria-hidden="true" />
                <span style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }}>{l.name}</span>
              </a>
            ))}
          </div>
        </div>
        <button
          onClick={() => setShowFAQ((s) => !s)}
          style={{
            background: "#ffd600",
            color: "#2946d3",
            border: "none",
            padding: ".7rem 1.2rem",
            borderRadius: "12px",
            fontSize: "1rem",
            fontWeight: "bold",
            marginTop: "1.3rem",
            boxShadow: "0 0 5px #fff3d6",
            cursor: "pointer",
            textAlign: "center",
            transition: "background .28s"
          }}
        >
          {showFAQ ? "Hide FAQs" : "View FAQs"}
        </button>
        {showFAQ && (
          <div style={{ marginTop: "1.2rem", width: "100%" }}>
            <div style={{ fontWeight: "bold", fontSize: "1.09rem", marginBottom: ".5rem" }}>
              Frequently Asked Questions
            </div>
            <ul style={{ paddingLeft: "0", listStyle: "none" }}>
              {faqs.map((faq, idx) => (
                <li
                  key={idx}
                  style={{
                    marginBottom: "0.7rem",
                    background: "rgba(255,255,255,0.24)",
                    borderRadius: "11px",
                    padding: ".8rem 1rem",
                    color: "#fafce7"
                  }}
                >
                  <div style={{ fontWeight: "bold" }}>{faq.question}</div>
                  <div>{faq.answer}</div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {/* Contact Form Column */}
      <div
        style={{
          flex: "1 1 380px",
          minWidth: "340px",
          background: "#fff",
          padding: "2.2rem 2.8rem 2rem 2.8rem",
          borderBottomLeftRadius: "38px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: "370px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "1.12rem"
          }}
        >
          <div
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              marginBottom: "0.8rem",
              color: "#34c98e",
              letterSpacing: "1.2px",
              textAlign: "center"
            }}
          >
            Send Us a Message
          </div>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            style={{
              padding: ".87rem .9rem",
              borderRadius: "13px",
              border: errors.name ? "2px solid #ff3b3b" : "1.5px solid #34c98e",
              fontSize: "1.07rem",
              background: "#f4f6ff",
              transition: "border 0.19s"
            }}
          />
          {errors.name && <div style={{ color: "#d32f2f", fontSize: ".97rem" }}>{errors.name}</div>}
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            style={{
              padding: ".87rem .9rem",
              borderRadius: "13px",
              border: errors.email ? "2px solid #ff3b3b" : "1.5px solid #34c98e",
              fontSize: "1.07rem",
              background: "#f4f6ff"
            }}
          />
          {errors.email && <div style={{ color: "#d32f2f", fontSize: ".97rem" }}>{errors.email}</div>}
          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            style={{
              padding: ".87rem .9rem",
              borderRadius: "13px",
              border: errors.subject ? "2px solid #ff3b3b" : "1.5px solid #34c98e",
              fontSize: "1.07rem",
              background: "#f4f6ff"
            }}
          />
          {errors.subject && <div style={{ color: "#d32f2f", fontSize: ".97rem" }}>{errors.subject}</div>}
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            placeholder="Your Message..."
            style={{
              padding: ".95rem .9rem",
              borderRadius: "13px",
              border: errors.message ? "2px solid #ff3b3b" : "1.5px solid #34c98e",
              fontSize: "1.07rem",
              background: "#f4f6ff",
              resize: "vertical"
            }}
          />
          {errors.message && <div style={{ color: "#d32f2f", fontSize: ".97rem" }}>{errors.message}</div>}
          <button
            type="submit"
            disabled={loading}
            style={{
              background: "linear-gradient(90deg,#34c98e 70%,#33b3e0 100%)",
              color: "white",
              fontWeight: "bold",
              border: "none",
              borderRadius: "14px",
              padding: "0.87rem 1.5rem",
              fontSize: "1.08rem",
              boxShadow: "0 4px 10px rgba(44,203,112,0.12)",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "background .2s"
            }}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
          {submitted && (
            <div
              style={{
                background: "#eaffd3",
                color: "#34c98e",
                padding: "1.1rem",
                borderRadius: "11px",
                textAlign: "center",
                fontWeight: "bold",
                marginTop: ".8rem"
              }}
            >
              Thank you! Your message has been sent.
            </div>
          )}
        </form>
        <div
          style={{
            marginTop: "1.7rem",
            fontSize: "1.13rem",
            textAlign: "center",
            color: "#36b48e",
            opacity: ".85"
          }}
        >
          Or email us directly at <b>support@flashlearn.com</b>
        </div>
      </div>
    </div>
  );
};

export default Contact;
