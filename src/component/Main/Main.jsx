import { Routes, Route } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import About from "../About/About";
import "./Main.css";
import Search from "../Search/Search.jsx";
import Contact from "../Contact/Contact.jsx";
import { Navigate } from "react-router-dom";

function Main() {
    return (
        <main className={"main"}>
            <Navigation />

            <Routes>
                <Route path="/" element={<Navigate to="/search" replace />} />
                <Route path="/about" element={<About />} />
                <Route path="/search" element={<Search />} />
                <Route path="/vehicle/:id" element={<Search />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </main>
    );
}

export default Main;