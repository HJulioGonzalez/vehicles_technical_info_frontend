const NHTSA_BASE = "https://vpic.nhtsa.dot.gov/api";

// Plan B si NHTSA vuelve a dar 403: marcas más comunes
const FALLBACK_MAKES = [
    "Acura", "Alfa Romeo", "Audi", "BMW", "Buick", "Cadillac",
    "Chevrolet", "Chrysler", "Dodge", "Ford", "GMC", "Genesis",
    "Honda", "Hyundai", "Infiniti", "Jeep", "Kia", "Land Rover",
    "Lexus", "Lincoln", "Mazda", "Mercedes-Benz", "Mitsubishi",
    "Nissan", "Porsche", "Ram", "Subaru", "Tesla", "Toyota",
    "Volkswagen", "Volvo",
].sort((a, b) => a.localeCompare(b));

// 1. Años: 1980 hasta el año actual
export function getYears() {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let y = currentYear + 1; y >= 1980; y--) {
        years.push(y);
    }
    return years;
}

// 2. Marcas
export async function getMakes() {
    try {
        const res = await fetch(
            `${NHTSA_BASE}/vehicles/GetMakesForVehicleType/car?format=json`
        );
        if (!res.ok) throw new Error("NHTSA dio " + res.status);

        const json = await res.json();
        if (!json.Results) throw new Error("Sin Results");

        const makes = json.Results.map((item) => ({
            id: item.MakeId,
            name: item.MakeName,
        }));

        // Quitar duplicados por nombre
        const unique = [...new Map(makes.map((m) => [m.name, m])).values()];

        // Limpiar basura: "1955 CUSTOM BELAIR", "AAS", etc.
        const cleanMakes = unique.filter((m) => {
            const name = m.name.trim();

            // 1. Que no empiece con número o símbolo
            if (/^[^A-Za-z]/.test(name)) return false;

            // 2. Que no tenga números adentro
            if (/\d/.test(name)) return false;

            // 3. Que no sea de 1 sola letra
            if (name.length < 2) return false;

            // 4. Basura conocida de talleres / prototipos
            const junk = ["AAS", "AC PROPULSION"];
            if (junk.includes(name.toUpperCase())) return false;

            return true;
        });

        return cleanMakes.sort((a, b) => a.name.localeCompare(b.name));
    } catch (err) {
        console.log("Usando marcas locales porque NHTSA falló:", err);
        return FALLBACK_MAKES.map((name, index) => ({ id: index, name }));
    }
}

// 3. Modelos para una marca y un año, por NOMBRE de marca
export async function getModels(makeName, year) {
    if (!makeName || !year) return [];
    try {
        const res = await fetch(
            `${NHTSA_BASE}/vehicles/GetModelsForMakeYear/make=${encodeURIComponent(
                makeName
            )}&modelYear=${year}?format=json`
        );
        if (!res.ok) throw new Error("NHTSA dio " + res.status);

        const json = await res.json();
        if (!json.Results) return [];

        const names = [...new Set(json.Results.map((item) => item.Model_Name))];
        return names.sort((a, b) => a.localeCompare(b));
    } catch (err) {
        console.log("Error cargando models:", err);
        return [];
    }
}