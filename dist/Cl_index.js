import Cl_mCompañia from "./Cl_mCompañia.js";
import Cl_controlador from "./Cl_controlador.js";
import Cl_vCompañia from "./Cl_vCompañia.js";
import Cl_mNovato from "./Cl_mNovato.js";
import Cl_mExperto from "./Cl_mExperto.js";
import { vendedorNovato, vendedorExperto } from "./_data.js";
export default class Cl_index {
    constructor() {
        let vista = new Cl_vCompañia();
        let modelo = new Cl_mCompañia();
        this.controlador = new Cl_controlador(modelo, vista);
        vista.controlador = this.controlador;
        this.iniciarData();
    }
    iniciarData() {
        this.controlador.procesarVendedorNovato(new Cl_mNovato(vendedorNovato[0]));
        this.controlador.procesarVendedorNovato(new Cl_mNovato(vendedorNovato[1]));
        this.controlador.procesarVendedorNovato(new Cl_mNovato(vendedorNovato[2]));
        this.controlador.procesarVendedorNovato(new Cl_mNovato(vendedorNovato[3]));
        this.controlador.procesarVendedorExperto(new Cl_mExperto(vendedorExperto[0]));
        this.controlador.procesarVendedorExperto(new Cl_mExperto(vendedorExperto[1]));
        this.controlador.procesarVendedorExperto(new Cl_mExperto(vendedorExperto[2]));
        this.controlador.procesarVendedorExperto(new Cl_mExperto(vendedorExperto[3]));
    }
}
