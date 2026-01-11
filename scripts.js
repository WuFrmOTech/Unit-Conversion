const unitType = document.getElementById('unitType');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const form = document.getElementById("converterForm");




const lengthUnits = [
    {value: "m", text: "Meter"},
    {value: "cm", text: "Centimeter"},
    {value: "mm", text: "Millimeter"},
    {value: "ft", text: "Foot"},
    {value: "in", text: "Inch"}
];

const massUnits = [
    {value: "kg", text: "Kilogram"},
    {value: "g", text: "Gram"},
    {value: "mg", text: "Milligram"},
    {value: "lb", text: "Pound"}
];

const temperatureUnits = [
    {value: "c", text: "Celsius"},
    {value: "f", text: "Fahrenheit"},
    {value: "k", text: "Kelvin"}
];

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    const value = parseFloat(document.getElementById("inputValue1").value);
    const from = fromUnit.value;
    const to = toUnit.value;
    const type = unitType.value;

    const converted = convertValue(value, from, to, type);

    document.getElementById("inputValue2").value = converted.toFixed(4); // show result with 4 decimals
});

unitType.addEventListener('change', function() {
    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';

    let units;


    if(unitType.value === 'length') {
        units = lengthUnits;
    } else if(unitType.value === 'mass') {
        units = massUnits;
    } else if(unitType.value === 'temperature') {
        units = temperatureUnits;
    }

    if (!units) return;
    units.forEach(unit => {
        const option1 = new Option(unit.text, unit.value);
        const option2 = new Option(unit.text, unit.value);
        fromUnit.add(option1);
        toUnit.add(option2);
    });
});

function convertValue(value, from, to, type) {
    let result = value;

    if(type === 'length') {
        // all conversions relative to meters
        const toMeters = {
            m: 1,
            cm: 0.01,
            mm: 0.001,
            ft: 0.3048,
            in: 0.0254
        };
        // convert from "from" to meters
        const valueInMeters = value * toMeters[from];
        // convert meters to "to" unit
        result = valueInMeters / toMeters[to];
    }

    else if(type === 'mass') {
        const toKg = {
            kg: 1,
            g: 0.001,
            mg: 0.000001,
            lb: 0.453592
        };
        const valueInKg = value * toKg[from];
        result = valueInKg / toKg[to];
    }

    else if(type === 'temperature') {
        if(from === 'c') {
            if(to === 'f') result = value * 9/5 + 32;
            else if(to === 'k') result = value + 273.15;
        }
        else if(from === 'f') {
            if(to === 'c') result = (value - 32) * 5/9;
            else if(to === 'k') result = (value - 32) * 5/9 + 273.15;
        }
        else if(from === 'k') {
            if(to === 'c') result = value - 273.15;
            else if(to === 'f') result = (value - 273.15) * 9/5 + 32;
        }
    }

    return result;
}
