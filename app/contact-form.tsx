"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name || "someone"}`);
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
    window.location.href = `mailto:kalgetachew375@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={submit}>
      <input placeholder="YOUR NAME" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="EMAIL" aria-label="Your email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <textarea rows={5} placeholder="THE ROLE / THE PROJECT" aria-label="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button className="btn solid" type="submit">
        SEND THE BRIEF →
      </button>
    </form>
  );
}
