import Cl_mCompañia from "./Cl_mCompañia.js";
import Cl_mVendedor from "./Cl_mVendedor.js";
import Cl_mNovato from "./Cl_mNovato.js";
import Cl_mExperto from "./Cl_mExperto.js";
import Cl_vCompañia from "./Cl_vCompañia.js";
import { iNovato } from "./Cl_vNovato.js";
import { iExperto } from "./Cl_vExperto.js";

export default class Cl_controlador{
  public modelo: Cl_mCompañia;
  public vista: Cl_vCompañia;
  constructor(modelo: Cl_mCompañia, vista: Cl_vCompañia) {
    this.modelo = modelo;
    this.vista = vista;
  }
  procesarVendedorNovato(data: iNovato) {
    let mNovato = new Cl_mNovato({
      codigo: data.codigo,
      ventas: data.ventas,
      clientes: data.clientes,
      sueldo: data.sueldo,
    });
    this.modelo.procesarVendedor(mNovato);
    this.reportarVendedor({ mVendedor: mNovato });
  }
  procesarVendedorExperto(data: iExperto) {
    let mExperto = new Cl_mExperto({
      codigo: data.codigo,
      ventas: data.ventas,
      clientes: data.clientes,
      anualidad: data.anualidad,
    });
    this.modelo.procesarVendedor(mExperto);
    this.reportarVendedor({ mVendedor: mExperto });
  }
  reportarVendedor({ mVendedor }: { mVendedor: Cl_mVendedor }) {
    this.vista.reportarVendedor({
      dataVendedor: mVendedor.toJSON(),
      promedioExpertos: this.modelo.promedioExpertos(),
    });
    this.vista.show();
  }
}