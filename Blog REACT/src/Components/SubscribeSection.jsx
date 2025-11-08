import React from "react";
import "../SubscribeSection.css";

function SubscribeSection() {
  return (
    <section className="subscribe-section">
      <h2>Receive updates</h2>
      <p>Get updates delivered straight to your inbox, once every two weeks.</p>
     
      <form className="subscribe-form">
        <input
          type="email"
          placeholder="Your email address"
          required
        />
        <button type="submit">SUBSCRIBE</button>
      </form>
    </section>
  );
}

export default SubscribeSection;