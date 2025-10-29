import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vVendedor extends Cl_vGeneral {
    constructor() {
        super({ formName: "vendedorForm" });
        this.lblTipo = this.crearHTMLElement({ elementName: "lblTipo" });
        this.inCodigo = this.crearHTMLInputElement({ elementName: "inCodigo" });
        this.inVentas = this.crearHTMLInputElement({ elementName: "inVentas" });
        this.inClientes = this.crearHTMLInputElement({ elementName: "inClientes" });
        this.btCancelar = this.crearHTMLButtonElement({
            elementName: "btCancelar",
            onclick: () => {
                var _a;
                this.show({ ver: false });
                (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.vista.show();
            },
        });
    }
    get codigo() {
        return this.inCodigo.value;
    }
    get ventas() {
        return +this.inVentas.value;
    }
    get clientes() {
        return +this.inClientes.value;
    }
    show({ ver = true, nombreTipo = "", }) {
        super.show({ ver });
        this.lblTipo.innerHTML = nombreTipo;
        this.inCodigo.value = "";
        this.inVentas.value = "";
        this.inClientes.value = "";
        this.inCodigo.focus();
    }
}
