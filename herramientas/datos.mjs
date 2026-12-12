// Datos de la oferta de Valenti Oposiciones (V3). Si cambia la oferta, cambia los
// valores de aquí y la comprobación dirá dónde no cuadra index.html.
const OFERTA = {
  temas: 40,
  temasOficiales: 71,
  temasExamen: 4,
  precioTema: 9,
  precioTemaBloque: 8,
  precioTemaTodos: 7,
  programacion: 90,
  unidades: 12,
  precioUnidad: 5,
  precioUnidadTodas: 3,
  descuentoRedes: 30,
};

import fs from "node:fs";
import path from "node:path";

const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };

export default function (raiz) {
  const o = OFERTA;
  const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8").replace(/\s+/g, " ");
  const errores = [];
  const prob = (100 * (1 - comb(o.temasOficiales - o.temas, o.temasExamen) / comb(o.temasOficiales, o.temasExamen))).toFixed(2);
  const debe = {
    [`probabilidad ${prob} %`]: new RegExp(`${prob.replace(".", "[.,]")}\\s*(<small>)?\\s*%`),
    [`tachado del temario ${o.temas * o.precioTema} €`]: new RegExp(`price--old">\\s*${o.temas * o.precioTema}\\s*€`),
    [`precio final del temario ${o.temas * o.precioTemaTodos} €`]: new RegExp(`price--new">\\s*${o.temas * o.precioTemaTodos}\\s*€`),
    [`tachado de la programación ${o.programacion + o.unidades * o.precioUnidad} €`]: new RegExp(`price--old">\\s*${o.programacion + o.unidades * o.precioUnidad}\\s*€`),
    [`precio final de la programación ${o.programacion + o.unidades * o.precioUnidadTodas} €`]: new RegExp(`price--new">\\s*${o.programacion + o.unidades * o.precioUnidadTodas}\\s*€`),
    [`tema suelto ${o.precioTema} €`]: new RegExp(`=\\s*${o.precioTema}\\s*€`),
    [`programación ${o.programacion} €`]: new RegExp(`=\\s*${o.programacion}\\s*€`),
    [`descuento de ${o.descuentoRedes} €`]: new RegExp(`${o.descuentoRedes}\\s*€`),
  };
  for (const [nombre, re] of Object.entries(debe)) if (!re.test(html)) errores.push(`index.html no tiene el ${nombre} que sale de los datos de herramientas/datos.mjs`);
  const permitidos = new Set([o.temas, o.temasOficiales, o.temasExamen]);
  for (const m of html.matchAll(/(\d+)\s+temas/g)) if (!permitidos.has(Number(m[1]))) errores.push(`index.html dice "${m[0]}" y la oferta es de ${o.temas} temas`);
  if (/v[ií]deo explicativo/i.test(html)) errores.push("index.html menciona el vídeo explicativo, que se descartó");
  return { errores, avisos: [] };
}
