import { useState } from "react";
import "./Contact.css";

function Contact() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [isSent, setIsSent] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setIsSent(true);
    }

    function handleClear() {
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
        setIsSent(false);
    }

    return (
        <section className="contact">
            <h2 className="contact__title">Contact us</h2>
            <p className="contact__subtitle">
                Send us your question and we will reply as soon as possible.
            </p>

            <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__field">
                    <label className="contact__label" htmlFor="contact-name">
                        Name
                    </label>
                    <input
                        className="contact__input"
                        id="contact-name"
                        type="text"
                        value={name}
                        placeholder="Indicate your name"
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="contact__field">
                    <label className="contact__label" htmlFor="contact-phone">
                        Phone
                    </label>
                    <input
                        className="contact__input"
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        placeholder="Indicate your phone"
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                </div>

                <div className="contact__field">
                    <label className="contact__label" htmlFor="contact-email">
                        Email
                    </label>
                    <input
                        className="contact__input"
                        id="contact-email"
                        type="email"
                        value={email}
                        placeholder="Indicate your email"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="contact__field contact__field--full">
                    <label className="contact__label" htmlFor="contact-message">
                        Consulta
                    </label>
                    <textarea
                        className="contact__input contact__input--textarea"
                        id="contact-message"
                        value={message}
                        placeholder="Write your question here..."
                        onChange={(e) => setMessage(e.target.value)}
                        rows="5"
                        required
                    />
                </div>

                <div className="contact__actions">
                    <button className="contact__button" type="submit">
                        Submit
                    </button>

                    <button
                        className="contact__button contact__button--clear"
                        type="button"
                        onClick={handleClear}
                        disabled={!name && !phone && !email && !message && !isSent}
                    >
                        Clear
                    </button>
                </div>
            </form>

            {isSent && (
                <div className="contact__result">
                    <p className="contact__result-label">Thank you, {name}!</p>
                    <p className="contact__result-value">
                        We received your message and we will reply to {email}.
                    </p>
                </div>
            )}
        </section>
    );
}

export default Contact;