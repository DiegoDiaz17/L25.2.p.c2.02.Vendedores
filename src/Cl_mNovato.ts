import Cl_mVendedor from "./Cl_mVendedor.js";

export default class Cl_mNovato extends Cl_mVendedor{
    private _sueldo: number = 0;
    constructor({
        codigo,
        ventas,
        clientes,
        sueldo,
    }: {
        codigo: string;
        ventas: number;
        clientes: number;
        sueldo: number;
    }) {
        super ({codigo, ventas, clientes});
        this._sueldo = sueldo;
    }
    set sueldo(sueldo: number){
        this._sueldo = +sueldo;
    }
    get sueldo(): number{
        return this._sueldo;
    }
    bono(): number{
        return 10*this.rendimiento();
    }
    pagoMensual(): number {
        return this.sueldo + this.bono();
    }
    toJSON() { 
        return {
            ...super.toJSON(),
            sueldo: this.sueldo,
        };
    }
}