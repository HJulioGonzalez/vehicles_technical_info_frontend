import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getYears, getMakes, getModels } from "../../utils/vehicleApi";
import "./Search.css";

export default function Search() {
    const navigate = useNavigate();

    const [years] = useState(getYears());
    const [makes, setMakes] = useState([]);
    const [models, setModels] = useState([]);

    const [year, setYear] = useState("");
    const [makeName, setMakeName] = useState("");
    const [model, setModel] = useState("");

    const [showYear, setShowYear] = useState(false);
    const [showMake, setShowMake] = useState(false);
    const [showModel, setShowModel] = useState(false);

    useEffect(() => {
        getMakes()
            .then((data) => {
                console.log("MAKES QUE LLEGARON:", data.length, data.slice(0, 3));
                setMakes(data);
            })
            .catch((err) => console.log("Error makes:", err));
    }, []);

    useEffect(() => {
        if (!makeName || !year) {
            setModels([]);
            return;
        }
        setModel("");
        getModels(makeName, year).then((data) => setModels(data));
    }, [makeName, year]);

    // Filtros para el autocompletado
    const filteredYears =
        year.trim() === ""
            ? years.slice(0, 8)
            : years.filter((y) => String(y).includes(year.trim()));

    const filteredMakes =
        makeName.trim() === ""
            ? makes.slice(0, 8)
            : makes.filter((m) =>
                m.name.toLowerCase().includes(makeName.toLowerCase())
            );

    const filteredModels =
        model.trim() === ""
            ? models.slice(0, 8)
            : models.filter((m) => m.toLowerCase().includes(model.toLowerCase()));

    function handleSearch(e) {
        e.preventDefault();
        if (!year || !makeName || !model) return;
        navigate(`/vehicle/${year}/${makeName}/${model}`);
    }

    function handleClear() {
        setYear("");
        setMakeName("");
        setModel("");
        setModels([]);
    }

    return (
        <section className="search">
            <h2 className="search__title">Search Vehicle</h2>

            <form className="search__form" onSubmit={handleSearch}>
                {/* YEAR */}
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
                                        setShowYear(false);
                                    }}
                                >
                                    {y}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* MAKE */}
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
                            {filteredMakes.slice(0, 8).map((m) => (
                                <li
                                    key={m.id}
                                    className="search__suggestion"
                                    onMouseDown={() => {
                                        setMakeName(m.name);
                                        setShowMake(false);
                                    }}
                                >
                                    {m.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* MODEL */}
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
                    <button type="submit" className="search__button">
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
        </section>
    );
}