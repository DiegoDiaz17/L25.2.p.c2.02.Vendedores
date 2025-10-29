import Cl_mExperto from "./Cl_mExperto.js";
export default class Cl_mCompañia {
    constructor() {
        this.acPagoMensualExpertos = 0;
        this.cntExpertos = 0;
    }
    procesarVendedor(v) {
        // Solo los expertos aportan al promedio de expertos
        if (v instanceof Cl_mExperto) {
            this.acPagoMensualExpertos += v.pagoMensual();
            this.cntExpertos++;
        }
    }
    promedioExpertos() {
        if (this.cntExpertos === 0)
            return 0;
        return this.acPagoMensualExpertos / this.cntExpertos;
    }
}
