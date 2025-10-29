export default class Cl_mVendedor {
    constructor({ codigo, ventas, clientes, }) {
        this._codigo = "";
        this._ventas = 0;
        this._clientes = 0;
        this.codigo = codigo;
        this.ventas = ventas;
        this.clientes = clientes;
    }
    set codigo(codigo) {
        this._codigo = codigo;
    }
    get codigo() {
        return this._codigo;
    }
    set ventas(ventas) {
        this._ventas = +ventas;
    }
    get ventas() {
        return this._ventas;
    }
    set clientes(clientes) {
        this._clientes = +clientes;
    }
    get clientes() {
        return this._clientes;
    }
    rendimiento() {
        return this.ventas / this.clientes * 10;
    }
    bono() {
        return 0;
    }
    pagoMensual() {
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
