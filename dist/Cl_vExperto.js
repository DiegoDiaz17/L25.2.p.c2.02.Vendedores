import Cl_vVendedor from "./Cl_vVendedor.js";
export default class Cl_vExperto extends Cl_vVendedor {
    constructor() {
        super();
        this.divInAnualidad = this.crearHTMLElement({ elementName: "divInAnualidad" });
        this.inAnualidad = this.crearHTMLInputElement({ elementName: "inAnualidad" });
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarExperto",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarVendedorExperto({
                    codigo: this.codigo,
                    ventas: this.ventas,
                    clientes: this.clientes,
                    anualidad: this.anualidad,
                });
            },
        });
    }
    get anualidad() {
        return +this.inAnualidad.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Experto" });
        this.inAnualidad.value = "";
        this.divInAnualidad.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
