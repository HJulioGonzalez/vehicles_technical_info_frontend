import './Header.css'
import logo from "../../images/main_logo.png";
import { useState } from "react";
import Modal from "../Modal/Modal.jsx";
import SignUpForm from "../SignUpForm/SignUpForm.jsx";
import LogInForm from "../LogInForm/LogInForm.jsx";

function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isSignUpOpen, setIsSignUpOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    return (
        <>
            <header className={"header"}>
                <div className={"header__left"}>
                    <img
                        className={"header__logo"}
                        src={logo}
                        alt="Car Technical Information logo"
                    />
                    <h1>Car Technical Information</h1>
                </div>

                {!isLoggedIn ? (
                    <div className={"header__actions"}>
                        <button
                            className={"header__btn"}
                            type="button"
                            onClick={() => {
                                setIsLoginOpen(true);
                            }}
                        >
                            Log in
                        </button>

                        <button
                            className={"header__btn"}
                            type="button"
                            onClick={() => {
                                setIsSignUpOpen(true);
                            }}
                        >
                            Sign up
                        </button>
                    </div>
                ) : (
                    <div className={"header__actions"}>
                        <div className={"header__user"}>
                            <span className={"header__avatar"}>H</span>
                            <span className={"header__username"}>Habib</span>
                        </div>
                        <button
                            className={"header__btn header__btn--logout"}
                            type="button"
                            onClick={() => {
                                setIsLoggedIn(false);
                            }}
                        >
                            Log out
                        </button>
                    </div>
                )}

                <Modal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)}>
                    <LogInForm />
                </Modal>

                <Modal isOpen={isSignUpOpen} onClose={() => setIsSignUpOpen(false)}>
                    <SignUpForm />
                </Modal>

            </header>
        </>
    )
}

export default Header