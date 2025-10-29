import Cl_vNovato from "./Cl_vNovato.js";
import Cl_vExperto from "./Cl_vExperto.js";
import Cl_vGeneral from "./Cl_vGeneral.js";
import Cl_controlador from "./Cl_controlador.js";

interface iVendedor{
    codigo: string;
    ventas: number;
    clientes: number;
    sueldo?: number;
    anualidad?: number;
    mensual?: number;
    rendimiento: number;
    bono: number;
    pagoMensual: number;
}

export default class Cl_vCompañia extends Cl_vGeneral{
    private _vNovato: Cl_vNovato;
    private _vExperto: Cl_vExperto;
    private dataVendedor: HTMLElement;
    private lblPromedioExpertos: HTMLElement;
    private btAgregarNovato: HTMLButtonElement;
    private btAgregarExperto: HTMLButtonElement;

    constructor() {
        super({formName: "mainForm"});
        this._vNovato = new Cl_vNovato;
        this._vExperto = new Cl_vExperto;
        this.dataVendedor = this.crearHTMLElement({elementName: "dataVendedor"});
        this.lblPromedioExpertos = this.crearHTMLElement({elementName: "lblPromedioExpertos"});
        this.btAgregarNovato = this.crearHTMLButtonElement({
            elementName: "btAgregarNovato",
            onclick: () => {
                this.show ({ver: false});
                this.vNovato.show();
            },
        });
        this.btAgregarExperto = this.crearHTMLButtonElement({
            elementName: "btAgregarExperto",
            onclick: () =>{
                this.show ({ver: false});
                this.vExperto.show();
            },
        });
        this.dataVendedor.innerHTML = "";
        this.vNovato.show({ver: false});
        this.vExperto.show({ver: false});
    }
    set controlador(controlador: Cl_controlador){
        super.controlador = controlador;
        this.vNovato.controlador = controlador;
        this.vExperto.controlador = controlador;
    }
    get vNovato() {
        return this._vNovato;
    }
    get vExperto() {
        return this._vExperto;
    }
    reportarVendedor({
        dataVendedor,
        promedioExpertos,
    }: {
        dataVendedor: iVendedor;
        promedioExpertos: number;
    }): void {
    this.dataVendedor.innerHTML += `
      <td class="colNumber">${dataVendedor.codigo}</td>
      <td class="colCurrency">${`$${dataVendedor.ventas.toFixed(
        2
      )}`}</td>
      <td class="colNumber">${dataVendedor.clientes}</td>
      <td class="colNumber">${dataVendedor.sueldo ? dataVendedor.sueldo : "--"}</td>
      <td class="colNumber">${dataVendedor.anualidad ? dataVendedor.anualidad : "--"}</td>
      <td class="colNumber">${dataVendedor.mensual ? dataVendedor.mensual : "--"}</td>
      <td class="colCurrency">${`Bs.${dataVendedor.rendimiento.toFixed(
        2
      )}`}</td>
      <td class="colCurrency">${`Bs.${dataVendedor.bono.toFixed(2)}`}</td>
      <td class="colCurrency">${`Bs.${dataVendedor.pagoMensual.toFixed(2)}`}</td>
    `;
    this.lblPromedioExpertos.innerHTML = promedioExpertos.toFixed(2);
  }
  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver });
    if (ver) {
      this.vNovato.show({ ver: false });
      this.vExperto.show({ ver: false });
    }
  }
}