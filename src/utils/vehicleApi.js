const BASE_URL = "https://vpic.nhtsa.dot.gov/api/vehicles";

export function getYears() {
    const years = [];
    for (let y = 2026; y >= 1980; y--) {
        years.push(y);
    }
    return years;
}

export async function getMakes() {
    const res = await fetch(
        `${BASE_URL}/GetMakesForVehicleType/car?format=json`
    );
    const data = await res.json();

    return [...data.Results].sort((a, b) =>
        a.MakeName.localeCompare(b.MakeName)
    );
}

export async function getModels(make, year) {
    const res = await fetch(
        `${BASE_URL}/GetModelsForMakeYear/make/${make}/modelyear/${year}?format=json`
    );
    const data = await res.json();

    return [...data.Results].sort((a, b) =>
        a.Model_Name.localeCompare(b.Model_Name)
    );
}