import Cl_vVendedor from "./Cl_vVendedor.js";
interface iNovato{
    codigo: string;
    ventas: number;
    clientes: number;
    sueldo: number;
}

export default class Cl_vNovato extends Cl_vVendedor{
    private divInSueldo: HTMLElement;
    private inSueldo: HTMLInputElement;
    private btAceptar: HTMLButtonElement;
    constructor(){
        super();
        this.divInSueldo = this.crearHTMLElement({elementName: "divInSueldo"});
        this.inSueldo = this.crearHTMLInputElement({elementName: "inSueldo"});
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarNovato",
            onclick: () => this.controlador?.procesarVendedorNovato({
                codigo: this.codigo,
                ventas: this.ventas,
                clientes: this.clientes,
                sueldo: this.sueldo,
            }),
        });
    }
    get sueldo(): number{
        return +this.inSueldo.value;
    }
    show({ver = true} : {ver?: boolean} = {ver : true}){
        super.show({ver, nombreTipo: "Novato"});
        this.inSueldo.value = "";
        this.divInSueldo.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
export {iNovato};