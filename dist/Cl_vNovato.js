import Cl_vVendedor from "./Cl_vVendedor.js";
export default class Cl_vNovato extends Cl_vVendedor {
    constructor() {
        super();
        this.divInSueldo = this.crearHTMLElement({ elementName: "divInSueldo" });
        this.inSueldo = this.crearHTMLInputElement({ elementName: "inSueldo" });
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarNovato",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarVendedorNovato({
                    codigo: this.codigo,
                    ventas: this.ventas,
                    clientes: this.clientes,
                    sueldo: this.sueldo,
                });
            },
        });
    }
    get sueldo() {
        return +this.inSueldo.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Novato" });
        this.inSueldo.value = "";
        this.divInSueldo.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
