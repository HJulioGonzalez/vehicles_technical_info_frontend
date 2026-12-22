// MOCK - Datos falsos para no gastar la API de VehDB
// Tiene los mismos campos que devuelve VehDB, por eso VehicleDetails no nota la diferencia

const makes = [
    { make: "【entity-Toyota¦canonical_name=Toyota】", model: "Camry", baseCc: 2487, baseCyl: 4 },
    { make: "【entity-Toyota¦canonical_name=Toyota】", model: "Corolla", baseCc: 1798, baseCyl: 4 },
    { make: "【entity-Honda¦canonical_name=Honda】", model: "Civic", baseCc: 1996, baseCyl: 4 },
    { make: "【entity-Honda¦canonical_name=Honda】", model: "Accord", baseCc: 1498, baseCyl: 4 },
    { make: "【entity-Ford¦canonical_name=Ford】", model: "Mustang", baseCc: 4951, baseCyl: 8 },
    { make: "【entity-Ford¦canonical_name=Ford】", model: "F-150", baseCc: 3496, baseCyl: 6 },
    { make: "【entity-Chevrolet¦canonical_name=Chevrolet】", model: "Malibu", baseCc: 1490, baseCyl: 4 },
    { make: "【entity-Chevrolet¦canonical_name=Chevrolet】", model: "Silverado", baseCc: 5328, baseCyl: 8 },
    { make: "【entity-Nissan¦canonical_name=Nissan】", model: "Altima", baseCc: 2488, baseCyl: 4 },
    { make: "【entity-Nissan¦canonical_name=Nissan】", model: "Sentra", baseCc: 1997, baseCyl: 4 },
];

const trims = ["LE", "SE", "XLE", "XSE", "Hybrid LE", "Hybrid SE", "Sport", "Touring"];
const drives = ["FWD", "AWD", "RWD"];
const bodies = ["Sedan", "SUV", "Pickup", "Coupe"];

export const mockVehicles = Array.from({ length: 40 }, (_, i) => {
    const car = makes[i % makes.length];
    const trim = trims[i % trims.length];
    const year = 2022 + (i % 4); // 2022, 2023, 2024, 2025
    const isHybrid = trim.includes("Hybrid");
    const mpgCombined = isHybrid ? 46 + (i % 7) : 25 + (i % 10);

    return {
        uuid: `mock-${i + 1}`,
        make: car.make,
        model: car.model,
        year: year,
        engine: `${(car.baseCc / 1000).toFixed(1)}L ${car.baseCc}CC ${car.baseCyl === 8 ? "V8" : car.baseCyl === 6 ? "V6" : "l4"} GAS DOHC Naturally Aspirated`,
        submodel: trim,
        trim: `${trim} Sedan 4-Door`,
        body: bodies[i % bodies.length],
        drive_type: drives[i % drives.length],
        engine_cc: car.baseCc,
        engine_cylinders: car.baseCyl,
        engine_liter_display: `${(car.baseCc / 1000).toFixed(1)}L`,
        fuel_type_name: isHybrid ? "FULL HYBRID EV-GAS (FHEV)" : "GAS",
        transmission: "Automatic",
        transmission_detail: i % 2 === 0 ? "Automatic (S8)" : "Automatic (AV-S6)",
        vehicle_display_name: `${car.make} ${car.model} ${year} ${trim}`,
        num_doors: 4,
        aspiration: "Naturally Aspirated",
        mpg_city: mpgCombined - 3,
        mpg_highway: mpgCombined + 6,
        mpg_combined: mpgCombined,
        annual_fuel_cost: isHybrid ? 1300 + (i % 5) * 50 : 2100 + (i % 5) * 100,
        co2_gpm: isHybrid ? 170 + (i % 20) : 280 + (i % 40),
        epa_class: "Midsize Cars",
        passenger_volume: 100,
        cargo_volume: 14 + (i % 3),
        ghg_score: isHybrid ? 8 : 6,
        five_year_fuel_savings: isHybrid ? 4750 : 1000,
        smog_rating: 5,
    };
});