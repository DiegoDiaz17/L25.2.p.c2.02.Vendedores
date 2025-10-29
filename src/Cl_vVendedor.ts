import Cl_vGeneral from "./Cl_vGeneral.js";

export default class Cl_vVendedor extends Cl_vGeneral{
    private inCodigo: HTMLInputElement;
    private inVentas: HTMLInputElement;
    private inClientes: HTMLInputElement;
    private lblTipo: HTMLElement;
    private btCancelar: HTMLButtonElement;

    constructor() {
        super ({formName: "vendedorForm"});
        this.lblTipo = this.crearHTMLElement({elementName: "lblTipo"});
        this.inCodigo = this.crearHTMLInputElement({elementName: "inCodigo"});
        this.inVentas = this.crearHTMLInputElement({elementName: "inVentas"});
        this.inClientes = this.crearHTMLInputElement({elementName: "inClientes"});
        this.btCancelar = this.crearHTMLButtonElement({
            elementName: "btCancelar",
            onclick: () => {
                this.show({ver: false});
                this.controlador?.vista.show();
            },
        });
    }
    get codigo(): string{
        return this.inCodigo.value;
    }
    get ventas(): number{
        return +this.inVentas.value;
    }
    get clientes(): number{
        return +this.inClientes.value;
    }
    show({
        ver = true,
        nombreTipo = "",
    }: {
        ver?: boolean;
        nombreTipo?: string;
    }): void{
        super.show({ver});
        this.lblTipo.innerHTML = nombreTipo;
        this.inCodigo.value = "";
        this.inVentas.value = "";
        this.inClientes.value = "";
        this.inCodigo.focus();
    }
}