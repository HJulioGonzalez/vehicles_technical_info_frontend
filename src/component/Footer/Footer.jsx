import { FaFacebook, FaInstagram, FaXTwitter, FaLinkedin, FaGithub } from "react-icons/fa6";
import "./Footer.css"

function Footer() {
    return (
        <footer className={"footer"}>
            <div className={"footer__socials"}>
                <a className={"footer__link"} href="#" aria-label="Facebook">
                    <FaFacebook className={"footer__icon"} />
                </a>
                <a className={"footer__link"} href="#" aria-label="Instagram">
                    <FaInstagram className={"footer__icon"} />
                </a>
                <a className={"footer__link"} href="#" aria-label="X">
                    <FaXTwitter className={"footer__icon"} />
                </a>
                <a className={"footer__link"} href="#" aria-label="LinkedIn">
                    <FaLinkedin className={"footer__icon"} />
                </a>
                <a className={"footer__link"} href="#" aria-label="GitHub">
                    <FaGithub className={"footer__icon"} />
                </a>
            </div>

            <p className={"footer__copyright"}>by Habib Julio, © 2026</p>
        </footer>
    )
}

export default Footer;