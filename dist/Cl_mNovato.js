import Cl_mVendedor from "./Cl_mVendedor.js";
export default class Cl_mNovato extends Cl_mVendedor {
    constructor({ codigo, ventas, clientes, sueldo, }) {
        super({ codigo, ventas, clientes });
        this._sueldo = 0;
        this._sueldo = sueldo;
    }
    set sueldo(sueldo) {
        this._sueldo = +sueldo;
    }
    get sueldo() {
        return this._sueldo;
    }
    bono() {
        return 10 * this.rendimiento();
    }
    pagoMensual() {
        return this.sueldo + this.bono();
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { sueldo: this.sueldo });
    }
}
