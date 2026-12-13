import { useEffect, useState } from "react";
import "./Search.css";
import { getYears, getMakes, getModels } from "../../utils/vehicleApi";

function Search() {
    // 1. Los 3 valores que el usuario escribe / elige
    const [year, setYear] = useState("");
    const [make, setMake] = useState("");
    const [model, setModel] = useState("");

    // 2. Las listas que vienen de la API
    const [makes, setMakes] = useState([]);
    const [models, setModels] = useState([]);

    // 3. Resultado y loading
    const [result, setResult] = useState(null);
    const [isLoadingMakes, setIsLoadingMakes] = useState(false);
    const [isLoadingModels, setIsLoadingModels] = useState(false);

    // Lista de años, viene de utils
    const years = getYears();

    // Cuando el usuario escribe un YEAR válido, traemos las MARCAS
    useEffect(() => {
        if (!year || !years.includes(Number(year))) return;

        async function loadMakes() {
            setIsLoadingMakes(true);
            setMake("");
            setModel("");
            setModels([]);
            setResult(null);

            try {
                const sortedMakes = await getMakes();
                setMakes(sortedMakes);
            } catch (err) {
                console.log(err);
            } finally {
                setIsLoadingMakes(false);
            }
        }

        loadMakes();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [year]);

    // Cuando el usuario escribe un MAKE válido, traemos los MODELOS
    useEffect(() => {
        if (!year || !make) return;
        // Solo buscamos si el make que escribió sí existe en la lista
        const makeExists = makes.some((item) => item.MakeName === make);
        if (!makeExists) return;

        async function loadModels() {
            setIsLoadingModels(true);
            setModel("");
            setResult(null);

            try {
                const sortedModels = await getModels(make, year);
                setModels(sortedModels);
            } catch (err) {
                console.log(err);
            } finally {
                setIsLoadingModels(false);
            }
        }

        loadModels();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [year, make]);

    function handleSearch(event) {
        event.preventDefault();
        setResult({ year, make, model });
    }

    function handleClear() {
        setYear("");
        setMake("");
        setModel("");
        setMakes([]);
        setModels([]);
        setResult(null);
    }

    // Search solo se habilita si los 3 valores sí existen en las listas
    const isValidYear = years.includes(Number(year));
    const isValidMake = makes.some((item) => item.MakeName === make);
    const isValidModel = models.some((item) => item.Model_Name === model);
    const isSearchDisabled = !isValidYear || !isValidMake || !isValidModel;

    return (
        <section className="search">
            <h2 className="search__title">Find your vehicle</h2>
            <p className="search__subtitle">
                Select year, make and model to see the technical information.
            </p>

            <form className="search__form" onSubmit={handleSearch}>
                {/* YEAR - INPUT + DATALIST */}
                <div className="search__field">
                    <label className="search__label" htmlFor="year">
                        Year
                    </label>
                    <input
                        className="search__select"
                        list="years-list"
                        id="year"
                        value={year}
                        placeholder="Indicate Year"
                        onChange={(e) => setYear(e.target.value)}
                    />
                    <datalist id="years-list">
                        {years.map((y) => (
                            <option key={y} value={y} />
                        ))}
                    </datalist>
                </div>

                {/* MAKE - INPUT + DATALIST */}
                <div className="search__field">
                    <label className="search__label" htmlFor="make">
                        Make
                    </label>
                    <input
                        className="search__select"
                        list="makes-list"
                        id="make"
                        value={make}
                        placeholder={
                            isLoadingMakes ? "Loading makes..." : "Indicate Make"
                        }
                        onChange={(e) => setMake(e.target.value)}
                        disabled={!isValidYear || isLoadingMakes}
                    />
                    <datalist id="makes-list">
                        {makes.map((item) => (
                            <option key={item.MakeId} value={item.MakeName} />
                        ))}
                    </datalist>
                </div>

                {/* MODEL - INPUT + DATALIST */}
                <div className="search__field">
                    <label className="search__label" htmlFor="model">
                        Model
                    </label>
                    <input
                        className="search__select"
                        list="models-list"
                        id="model"
                        value={model}
                        placeholder={
                            isLoadingModels ? "Loading models..." : "Indicate Model"
                        }
                        onChange={(e) => setModel(e.target.value)}
                        disabled={!isValidMake || isLoadingModels}
                    />
                    <datalist id="models-list">
                        {models.map((item) => (
                            <option key={item.Model_ID} value={item.Model_Name} />
                        ))}
                    </datalist>
                </div>

                {/* BOTONES: Search arriba, Clear abajo */}
                <div className="search__actions">
                    <button
                        className="search__button"
                        type="submit"
                        disabled={isSearchDisabled}
                    >
                        Search
                    </button>

                    <button
                        className="search__button search__button--clear"
                        type="button"
                        onClick={handleClear}
                        disabled={!year && !make && !model && !result}
                    >
                        Clear
                    </button>
                </div>
            </form>

            {/* RESULTADO */}
            {result && (
                <div className="search__result">
                    <p className="search__result-label">Your selection</p>
                    <p className="search__result-value">
                        {result.year} {result.make} {result.model}
                    </p>
                </div>
            )}
        </section>
    );
}

export default Search;