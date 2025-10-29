import Cl_mVendedor from "./Cl_mVendedor.js";
export default class Cl_mExperto extends Cl_mVendedor {
    constructor({ codigo, ventas, clientes, anualidad, }) {
        super({ codigo, ventas, clientes });
        this._anualidad = 0;
        this._anualidad = anualidad;
    }
    set anualidad(anualidad) {
        this._anualidad = +anualidad;
    }
    get anualidad() {
        return this._anualidad;
    }
    mensual() {
        return this.anualidad / 12;
    }
    bono() {
        return 2 * this.rendimiento() * 100;
    }
    pagoMensual() {
        return this.mensual() + this.bono();
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { anualidad: this.anualidad, mensual: this.mensual() });
    }
}
