import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Xabar yuborildi! (Hozircha demo)");
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2>Aloqa</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Ismingiz" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
          <textarea name="message" placeholder="Xabaringiz" rows="4" onChange={handleChange} required></textarea>
          <button type="submit">Yuborish</button>
        </form>
        <div className="social">
          <a href="#">GitHub</a> | <a href="#">LinkedIn</a> | <a href="#">Telegram</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;