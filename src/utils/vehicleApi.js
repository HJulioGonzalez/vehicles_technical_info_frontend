const BASE_URL = "https://vpic.nhtsa.dot.gov/api/vehicles";

// 1. Lista de años, la hacemos nosotros, no viene de la API
export function getYears() {
    const years = [];
    for (let y = 2026; y >= 1980; y--) {
        years.push(y);
    }
    return years;
}

// 2. Todas las marcas de carros, ordenadas A-Z
export async function getMakes() {
    const res = await fetch(
        `${BASE_URL}/GetMakesForVehicleType/car?format=json`
    );
    const data = await res.json();

    return [...data.Results].sort((a, b) =>
        a.MakeName.localeCompare(b.MakeName)
    );
}

// 3. Modelos de una marca en un año, ordenados A-Z
export async function getModels(make, year) {
    const res = await fetch(
        `${BASE_URL}/GetModelsForMakeYear/make/${make}/modelyear/${year}?format=json`
    );
    const data = await res.json();

    return [...data.Results].sort((a, b) =>
        a.Model_Name.localeCompare(b.Model_Name)
    );
}