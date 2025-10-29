import Cl_mVendedor from "./Cl_mVendedor.js";
import Cl_mExperto from "./Cl_mExperto.js";

export default class Cl_mCompañia{
    private acPagoMensualExpertos: number = 0;
    private cntExpertos: number = 0;

    procesarVendedor(v: Cl_mVendedor) {
        // Solo los expertos aportan al promedio de expertos
        if (v instanceof Cl_mExperto) {
            this.acPagoMensualExpertos += v.pagoMensual();
            this.cntExpertos++;
        }
    }
    promedioExpertos(): number{
        if (this.cntExpertos === 0) return 0;
        return this.acPagoMensualExpertos / this.cntExpertos;
    }
}