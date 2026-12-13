import "./Modal.css";

function Modal({ isOpen, onClose, children }) {
    if (!isOpen) {
        return null;
    }

    function handleOverlayClick(event) {
        if (event.target === event.currentTarget) {
            onClose();
        }
    }

    return (
        <div className="modal" onClick={handleOverlayClick}>
            <div className="modal__content">
                <button
                    className="modal__close"
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    ✕
                </button>

                {children}
            </div>
        </div>
    );
}

export default Modal;