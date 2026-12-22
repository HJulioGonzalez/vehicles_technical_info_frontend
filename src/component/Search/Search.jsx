import { useState, useEffect } from "react";
import { mockVehicles } from "../../utils/mockVehicles";
import Card from "../Card/Card";
import "./Search.css";
import Preloader from "../Preloader/Preloader";
import NotFound from "../NotFound/NotFound";
import Modal from "../Modal/Modal";
import { useNavigate, useParams } from "react-router-dom";
import VehicleDetails from "../VehicleDetails/VehicleDetails";

export default function Search() {
    const [year, setYear] = useState("");
    const [makeName, setMakeName] = useState("");
    const [model, setModel] = useState("");

    const [showYear, setShowYear] = useState(false);
    const [showMake, setShowMake] = useState(false);
    const [showModel, setShowModel] = useState(false);
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showAll, setShowAll] = useState(false);
    const [isNotFoundOpen, setIsNotFoundOpen] = useState(false);

    const [searchedVehicles, setSearchedVehicles] = useState([]);

    const [cardsPerRow, setCardsPerRow] = useState(
        window.innerWidth <= 900 ? 2 : 3
    );

    const navigate = useNavigate();
    const { id } = useParams();

    const selectedVehicle = mockVehicles.find(
        (v) => String(v.id) === id
    );

    useEffect(() => {
        const handleResize = () => {
            setCardsPerRow(window.innerWidth <= 900 ? 2 : 3);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const visibleVehicles = showAll
        ? searchedVehicles
        : searchedVehicles.slice(0, cardsPerRow);

    const years = [...new Set(mockVehicles.map((v) => v.year))].sort(
        (a, b) => b - a
    );

    const makes = [
        ...new Set(
            mockVehicles
                .filter((v) => !year || String(v.year) === year)
                .map((v) => v.make)
        ),
    ].sort((a, b) => a.localeCompare(b));

    const models = [
        ...new Set(
            mockVehicles
                .filter(
                    (v) =>
                        (!year || String(v.year) === year) &&
                        (!makeName || v.make === makeName)
                )
                .map((v) => v.model)
        ),
    ].sort((a, b) => a.localeCompare(b));

    const filteredYears =
        year.trim() === ""
            ? years.slice(0, 8)
            : years.filter((y) => String(y).includes(year.trim()));

    const filteredMakes =
        makeName.trim() === ""
            ? makes.slice(0, 8)
            : makes.filter((m) =>
                m.toLowerCase().includes(makeName.toLowerCase())
            );

    const filteredModels =
        model.trim() === ""
            ? models.slice(0, 8)
            : models.filter((m) => m.toLowerCase().includes(model.toLowerCase()));

    function handleSearch(e) {
        e.preventDefault();
        if (!year || !makeName || !model) return;

        const found = mockVehicles.find(
            (v) =>
                String(v.year) === year && v.make === makeName && v.model === model
        );

        if (!found) {
            setIsLoading(true);

            setTimeout(() => {
                setIsLoading(false);
                setIsNotFoundOpen(true);
            }, 1200);

            return;
        }

        const alreadyAdded = searchedVehicles.some(
            (v) => v.model.toLowerCase() === found.model.toLowerCase()
        );

        if (alreadyAdded) {
            setMessage("THIS CAR IS ALREADY INDICATED");
            return;
        }
        setIsLoading(true);

        setTimeout(() => {
            setSearchedVehicles((prev) => [...prev, found]);
            handleClear();
            setIsLoading(false);
        }, 1200);
    }

    function handleClear() {
        setYear("");
        setMakeName("");
        setModel("");
        setShowYear(false);
        setShowMake(false);
        setShowModel(false);
        setMessage("");
    }

    function handleBackFromNotFound() {
        setIsNotFoundOpen(false);
        handleClear();
    }

    const isSearchDisabled =
        !year.trim() || !makeName.trim() || !model.trim() || isLoading;

    return (
        <section className="search">
            {isLoading && <Preloader />}

            <Modal isOpen={isNotFoundOpen} onClose={() => setIsNotFoundOpen(false)}>
                <NotFound onBack={handleBackFromNotFound} />
            </Modal>

            <Modal
                isOpen={Boolean(selectedVehicle)}
                onClose={() => navigate("/search")}
            >
                {selectedVehicle && <VehicleDetails vehicle={selectedVehicle} />}
            </Modal>

            <h2 className="search__title">Search Vehicle</h2>

            <form className="search__form" onSubmit={handleSearch}>
                <div className="search__field">
                    <label className="search__label">Year</label>
                    <input
                        className="search__select"
                        type="text"
                        placeholder="Select Year"
                        value={year}
                        onChange={(e) => {
                            setYear(e.target.value);
                            setShowYear(true);
                        }}
                        onFocus={() => setShowYear(true)}
                        onBlur={() => setTimeout(() => setShowYear(false), 200)}
                    />
                    {showYear && filteredYears.length > 0 && (
                        <ul className="search__suggestions">
                            {filteredYears.slice(0, 8).map((y) => (
                                <li
                                    key={y}
                                    className="search__suggestion"
                                    onMouseDown={() => {
                                        setYear(String(y));
                                        setMakeName("");
                                        setModel("");
                                        setShowYear(false);
                                    }}
                                >
                                    {y}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="search__field">
                    <label className="search__label">Make</label>
                    <input
                        className="search__select"
                        type="text"
                        placeholder="Select Make"
                        value={makeName}
                        onChange={(e) => {
                            setMakeName(e.target.value);
                            setShowMake(true);
                        }}
                        onFocus={() => setShowMake(true)}
                        onBlur={() => setTimeout(() => setShowMake(false), 200)}
                    />
                    {showMake && filteredMakes.length > 0 && (
                        <ul className="search__suggestions">
                            {filteredMakes.slice(0, 8).map((name) => (
                                <li
                                    key={name}
                                    className="search__suggestion"
                                    onMouseDown={() => {
                                        setMakeName(name);
                                        setModel("");
                                        setShowMake(false);
                                    }}
                                >
                                    {name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="search__field">
                    <label className="search__label">Model</label>
                    <input
                        className="search__select"
                        type="text"
                        placeholder={
                            !makeName || !year
                                ? "Select Year and Make first"
                                : "Select Model"
                        }
                        value={model}
                        onChange={(e) => {
                            setModel(e.target.value);
                            setShowModel(true);
                        }}
                        onFocus={() => setShowModel(true)}
                        onBlur={() => setTimeout(() => setShowModel(false), 200)}
                        disabled={!makeName || !year}
                    />
                    {showModel && filteredModels.length > 0 && (
                        <ul className="search__suggestions">
                            {filteredModels.slice(0, 8).map((name) => (
                                <li
                                    key={name}
                                    className="search__suggestion"
                                    onMouseDown={() => {
                                        setModel(name);
                                        setShowModel(false);
                                    }}
                                >
                                    {name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="search__actions">
                    <button type="submit" className="search__button" disabled={isSearchDisabled}>
                        Search
                    </button>
                    <button
                        type="button"
                        className="search__button search__button--clear"
                        onClick={handleClear}
                    >
                        Clear
                    </button>
                </div>
            </form>
            {message && <p className="search__message">{message}</p>}
            {searchedVehicles.length > 0 && (
                <>
                    <div className="search__cards">
                        {visibleVehicles.map((vehicle) => (
                            <Card key={vehicle.id} vehicle={vehicle}
                                  onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                            />
                        ))}
                    </div>

                    {searchedVehicles.length > cardsPerRow && !showAll && (
                        <button
                            type="button"
                            className="search__toggle-button"
                            onClick={() => setShowAll(true)}
                        >
                            Show more ....
                        </button>
                    )}

                    {searchedVehicles.length > cardsPerRow && showAll && (
                        <button
                            type="button"
                            className="search__toggle-button"
                            onClick={() => setShowAll(false)}
                        >
                            Hide cars ...
                        </button>
                    )}
                </>
            )}
        </section>
    );
}