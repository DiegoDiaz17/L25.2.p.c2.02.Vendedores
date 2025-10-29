export default class Cl_mVendedor{
    public _codigo: string = "";
    public _ventas: number = 0;
    public _clientes: number = 0;
    constructor({
        codigo, 
        ventas, 
        clientes,
    }: {
        codigo: string;
        ventas: number;
        clientes: number;
    }){
        this.codigo = codigo;
        this.ventas = ventas;
        this.clientes = clientes;
    }
    set codigo(codigo: string){
        this._codigo = codigo;
    }
    get codigo(): string{
        return this._codigo;
    }
    set ventas(ventas: number){
        this._ventas = +ventas;
    }
    get ventas(): number{
        return this._ventas;
    }
    set clientes(clientes: number){
        this._clientes = +clientes;
    }
    get clientes(): number{
        return this._clientes;
    }
    rendimiento(): number{
        return this.ventas/this.clientes*10;
    }
    bono(): number{
        return 0;
    }
    pagoMensual(): number{
        return 0;
    }
    toJSON() {
        return {
            codigo: this.codigo,
            ventas: this.ventas,
            clientes: this.clientes,
            rendimiento: this.rendimiento(),
            bono: this.bono(),
            pagoMensual: this.pagoMensual(),
        };
    }
}