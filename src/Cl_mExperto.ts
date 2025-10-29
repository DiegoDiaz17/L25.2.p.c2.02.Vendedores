import Cl_mVendedor from "./Cl_mVendedor.js";

export default class Cl_mExperto extends Cl_mVendedor{
    public _anualidad: number = 0;
    constructor({
        codigo,
        ventas,
        clientes,
        anualidad,
    }: {
        codigo: string;
        ventas: number;
        clientes: number;
        anualidad: number;
    }) {
        super ({codigo, ventas, clientes});
        this._anualidad = anualidad;
    }
    set anualidad(anualidad: number){
        this._anualidad = +anualidad;
    }
    get anualidad(): number{
        return this._anualidad;
    }
    mensual(): number{
        return this.anualidad/12;
    }
    bono(): number{
        return 2*this.rendimiento()*100;
    }
    pagoMensual(): number {
        return this.mensual() + this.bono();
    }
    toJSON() {
        return {
            ...super.toJSON(),
            anualidad: this.anualidad,
            mensual: this.mensual(),
        };
    }
}