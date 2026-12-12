import './Header.css'
import logo from "../../images/main_logo.png";
import { useState } from "react";


function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    return (
        <>
            <div className={"header"}>
                <div className={"header__left"}>
                    <img
                        className={"header__logo"}
                        src={logo}
                        alt="Car Technical Information logo"
                    />
                    <h1>Car Technical Information</h1>
                </div>
                {!isLoggedIn ? (<div className={"header__actions"}>
                    <a className={"header__btn"} href="/login" onClick={(e)=>{
                        e.preventDefault();
                        setIsLoggedIn(true);
                    }}>Log in</a>
                    <a className={"header__btn"} href="/signup">Sign up</a>
                </div>) : (<div className={"header__actions"}>
                    {/* Estado LOGUEADO - por ahora fijo para probar */}
                    <div className={"header__user"}>
                        <span className={"header__avatar"}>H</span>
                        <span className={"header__username"}>Habib</span>
                    </div>
                    <a className={"header__btn header__btn--logout"} href="/logout" onClick={(e)=>{
                        e.preventDefault();
                        setIsLoggedIn(false);
                    }}>Log out</a>
                </div> )}


            </div>
        </>
    )
}

export default Header
