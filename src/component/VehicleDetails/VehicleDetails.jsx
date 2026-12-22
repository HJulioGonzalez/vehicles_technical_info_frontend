import "./VehicleDetails.css";

export default function VehicleDetails({ vehicle }) {
    return (
        <article className="vehicle-details">
            <img
                className="vehicle-details__image"
                src={vehicle.image}
                alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            />

            <div className="vehicle-details__body">
                <h3 className="vehicle-details__title">
                    {vehicle.year} {vehicle.make} {vehicle.model}
                </h3>

                <p className="vehicle-details__description">
                    {vehicle.descripcion}
                </p>

                <ul className="vehicle-details__list">
                    <li className="vehicle-details__item">
                        <span className="vehicle-details__label">Cilindraje</span>
                        <strong className="vehicle-details__value">{vehicle.cilindraje}</strong>
                    </li>
                    <li className="vehicle-details__item">
                        <span className="vehicle-details__label">Potencia</span>
                        <strong className="vehicle-details__value">{vehicle.potencia}</strong>
                    </li>
                    <li className="vehicle-details__item">
                        <span className="vehicle-details__label">Torque</span>
                        <strong className="vehicle-details__value">{vehicle.torque}</strong>
                    </li>
                    <li className="vehicle-details__item">
                        <span className="vehicle-details__label">Transmisión</span>
                        <strong className="vehicle-details__value">{vehicle.transmision}</strong>
                    </li>
                    <li className="vehicle-details__item">
                        <span className="vehicle-details__label">Tipo de caja</span>
                        <strong className="vehicle-details__value">{vehicle.tipoCaja}</strong>
                    </li>
                </ul>
            </div>
        </article>
    );
}