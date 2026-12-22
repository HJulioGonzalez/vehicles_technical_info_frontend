import "./NotFound.css";

export default function NotFound({ onBack }) {
    return (
        <div className="not-found">
            <h2 className="not-found__title">
                Sorry. Requested vehicle could not be found.
            </h2>

            <p className="not-found__text">Try later.</p>

            <button
                type="button"
                className="not-found__back-button"
                onClick={onBack}
            >
                Back
            </button>
        </div>
    );
}