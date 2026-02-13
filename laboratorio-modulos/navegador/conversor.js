// Módulo ES6 para navegador

// IMPORTANTE: en navegador debes poner la extensión .js
import {
    convertirLongitud,
    celsiusAFahrenheit,
    fahrenheitACelsius,
    celsiusAKelvin,
    UNIDADES_LONGITUD
} from "../es6/conversor.js";

// Si solo quieres reexportar todo:
export {
    convertirLongitud as longitud,
    celsiusAFahrenheit,
    fahrenheitACelsius,
    celsiusAKelvin,
    UNIDADES_LONGITUD
};
