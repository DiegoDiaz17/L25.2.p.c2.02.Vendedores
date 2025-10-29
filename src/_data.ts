interface iNovato {
  codigo: string;
  ventas: number;
  clientes: number;
  sueldo: number;
}
interface iExperto {
  codigo: string;
  ventas: number;
  clientes: number;
  anualidad: number;
}
let vendedorNovato: iNovato[], vendedorExperto: iExperto[];
vendedorNovato = [
  { codigo: "11", ventas: 20, clientes: 100, sueldo: 50 },
  { codigo: "33", ventas: 40, clientes: 80, sueldo: 100 },
  { codigo: "55", ventas: 15, clientes: 60, sueldo: 150 },
  { codigo: "66", ventas: 10, clientes: 50, sueldo: 50 },
];
vendedorExperto = [
  { codigo: "22", ventas: 30, clientes: 40, anualidad: 3000 },
  { codigo: "77", ventas: 10, clientes: 25, anualidad: 6000 },
  { codigo: "99", ventas: 60, clientes: 120, anualidad: 12000 },
  { codigo: "44", ventas: 8, clientes: 32, anualidad: 2400 },
];
export { vendedorNovato, vendedorExperto };