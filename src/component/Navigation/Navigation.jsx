import { Link } from "react-router-dom";
import "./Navigation.css"

function Navigation(){
    return (
        <nav className={"navigation"}>
            <Link className={"navigation__btn"} to="/about">About</Link>
            <Link className={"navigation__btn"} to="/search">Search</Link>
            <Link className={"navigation__btn"} to="/contact">Contact</Link>
        </nav>
    )
}

export default Navigation;