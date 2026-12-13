import "./SignUpForm.css";

function SignUpForm() {
    return (
        <form className="signup">
            <h2 className="signup__title">Sign up</h2>
            <p className="signup__subtitle">
                Create your account to save your favorite vehicles.
            </p>

            <div className="signup__field">
                <label className="signup__label" htmlFor="signup-name">
                    Name
                </label>
                <input
                    className="signup__input"
                    id="signup-name"
                    type="text"
                    placeholder="Indicate your name"
                />
            </div>

            <div className="signup__field">
                <label className="signup__label" htmlFor="signup-phone">
                    Phone
                </label>
                <input
                    className="signup__input"
                    id="signup-phone"
                    type="tel"
                    placeholder="Indicate your phone"
                />
            </div>

            <div className="signup__field">
                <label className="signup__label" htmlFor="signup-email">
                    Email
                </label>
                <input
                    className="signup__input"
                    id="signup-email"
                    type="email"
                    placeholder="Indicate your email"
                />
            </div>

            <div className="signup__field">
                <label className="signup__label" htmlFor="signup-password">
                    Password
                </label>
                <input
                    className="signup__input"
                    id="signup-password"
                    type="password"
                    placeholder="Create a password"
                />
            </div>

            <div className="signup__field">
                <label className="signup__label" htmlFor="signup-confirm">
                    Confirm Password
                </label>
                <input
                    className="signup__input"
                    id="signup-confirm"
                    type="password"
                    placeholder="Repeat your password"
                />
            </div>

            <button className="signup__button" type="submit">
                Create account
            </button>
        </form>
    );
}

export default SignUpForm;