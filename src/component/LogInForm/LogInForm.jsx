import "./LogInForm.css";

function LogInForm() {
    return (
        <form className="login">
            <h2 className="login__title">Log in</h2>
            <p className="login__subtitle">
                Welcome back. Log in to see your saved vehicles.
            </p>

            <div className="login__field">
                <label className="login__label" htmlFor="login-email">
                    Email
                </label>
                <input
                    className="login__input"
                    id="login-email"
                    type="email"
                    placeholder="Indicate your email"
                />
            </div>

            <div className="login__field">
                <label className="login__label" htmlFor="login-password">
                    Password
                </label>
                <input
                    className="login__input"
                    id="login-password"
                    type="password"
                    placeholder="Indicate your password"
                />
            </div>

            <button className="login__button" type="submit">
                Log in
            </button>
        </form>
    );
}

export default LogInForm;