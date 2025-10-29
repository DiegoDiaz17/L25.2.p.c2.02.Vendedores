import Cl_vVendedor from "./Cl_vVendedor.js";
interface iExperto{
    codigo: string;
    ventas: number;
    clientes: number;
    anualidad: number;
}

export default class Cl_vExperto extends Cl_vVendedor{
    private divInAnualidad: HTMLElement;
    private inAnualidad: HTMLInputElement;
    private btAceptar: HTMLButtonElement;

    constructor(){
        super();
        this.divInAnualidad = this.crearHTMLElement({elementName: "divInAnualidad"});
        this.inAnualidad = this.crearHTMLInputElement({elementName: "inAnualidad"});
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarExperto",
            onclick: () => this.controlador?.procesarVendedorExperto({
                codigo: this.codigo,
                ventas: this.ventas,
                clientes: this.clientes,
                anualidad: this.anualidad,
            }),
        });
    }
    get anualidad(): number{
        return +this.inAnualidad.value;
    }
    show({ver = true}: {ver?: boolean} = {ver: true}){
        super.show({ver, nombreTipo: "Experto"});
        this.inAnualidad.value = "";
        this.divInAnualidad.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
export {iExperto};