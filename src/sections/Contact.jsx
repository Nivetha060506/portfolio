import emailjs from "emailjs-com";
import { useRef } from "react";
import "./Contact.css";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_b6k2ka4",
      "template_032mmw7",
      form.current,
      "g1eiI-tpQmJj1ClWY"
    ).then(
      () => alert("Message Sent Successfully!"),
      () => alert("Failed to send message")
    );

    e.target.reset();
  };

  return (
    <section id="contact" className="contact">
      
      {/* Main Heading */}
      <h2 className="contact-title">Contacts</h2>

      {/* Info Row */}
      <div className="contact-info">
        <p><strong>Email:</strong> nivethakaruppanan553@gmail.com</p>
        <p><strong>Phone:</strong> 9342366068</p>
      </div>

      {/* Sub Heading */}
      <h3 className="contact-subtitle">Send me a message</h3>

      {/* Form */}
      <form ref={form} onSubmit={sendEmail}>
        <input type="text" name="user_name" placeholder="Your Name" required />
        <input type="email" name="user_email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required />
        <button type="submit">Send Message</button>
      </form>

    </section>
  );
};

export default Contact;
