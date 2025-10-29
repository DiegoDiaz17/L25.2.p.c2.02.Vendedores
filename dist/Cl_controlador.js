import Cl_mNovato from "./Cl_mNovato.js";
import Cl_mExperto from "./Cl_mExperto.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarVendedorNovato(data) {
        let mNovato = new Cl_mNovato({
            codigo: data.codigo,
            ventas: data.ventas,
            clientes: data.clientes,
            sueldo: data.sueldo,
        });
        this.modelo.procesarVendedor(mNovato);
        this.reportarVendedor({ mVendedor: mNovato });
    }
    procesarVendedorExperto(data) {
        let mExperto = new Cl_mExperto({
            codigo: data.codigo,
            ventas: data.ventas,
            clientes: data.clientes,
            anualidad: data.anualidad,
        });
        this.modelo.procesarVendedor(mExperto);
        this.reportarVendedor({ mVendedor: mExperto });
    }
    reportarVendedor({ mVendedor }) {
        this.vista.reportarVendedor({
            dataVendedor: mVendedor.toJSON(),
            promedioExpertos: this.modelo.promedioExpertos(),
        });
        this.vista.show();
    }
}
