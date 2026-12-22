import { FaRegBookmark } from "react-icons/fa";
import "./Card.css";

export default function Card({ vehicle, onClick }) {
    const date = new Date().toLocaleDateString("es-ES", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <article className="card" onClick={onClick}>
            <div className="card__image-wrap">
                <img
                    className="card__image"
                    src={vehicle.image}
                    alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                />
                <button
                    type="button"
                    className="card__save-button"
                    aria-label="Save vehicle"
                    onClick={(e) => e.stopPropagation()}
                >
                    <FaRegBookmark className="card__save-icon" />
                </button>
            </div>

            <div className="card__body">
                <p className="card__date">{date}</p>

                <h3 className="card__title">
                    {vehicle.year} {vehicle.make} {vehicle.model}
                </h3>

                <ul className="card__list">
                    <li className="card__item">
                        <span className="card__label">Cilindraje</span>
                        <strong className="card__value">{vehicle.cilindraje}</strong>
                    </li>
                    <li className="card__item">
                        <span className="card__label">Potencia</span>
                        <strong className="card__value">{vehicle.potencia}</strong>
                    </li>
                    <li className="card__item">
                        <span className="card__label">Torque</span>
                        <strong className="card__value">{vehicle.torque}</strong>
                    </li>
                    <li className="card__item">
                        <span className="card__label">Transmisión</span>
                        <strong className="card__value">{vehicle.transmision}</strong>
                    </li>
                    <li className="card__item">
                        <span className="card__label">Tipo de caja</span>
                        <strong className="card__value">{vehicle.tipoCaja}</strong>
                    </li>
                </ul>
            </div>
        </article>
    );
}