function doblarNumeros(numeros) {
  return numeros.map(function(numero) {
    return numero*2;    
  });
}

function filtrarYTransformar(arr) {
  const sumaTotal=arr
  .filter(num => num >= 0)
   .map(numero => numero >=0)
   .reduce((acumulador,valor)=> acumulador + valor,0);
    return sumaTotal;
}

function reordenarPalabras(oracion) {
  return oracion
    .split(' ')
    .map(palabra => palabra.toUpperCase())
    .sort();
}

let nombresConDuplicados = ["Luis", "Ana", "Luis", "Pedro", "Ana"];
let nombresUnicos = new Set(nombresConDuplicados);

function tieneDuplicados(arr) {
  const setUnico = new Set(arr);
  return arr.length !== setUnico.size;
}

let listaDeCompras = new Map([
  ["Leche", 3.50],
  ["Pan", 1.20],
  ["Huevos", 8.00]
]);
listaDeCompras.set("Manzanas", 5.30);

let precioTotal = 0;
listaDeCompras.forEach(precio => {
  precioTotal += precio;
});

function contarPalabras(texto) {
  const conteo = new Map();
  const palabras = texto.toLowerCase().match(/\b\w+\b/g) || [];

  for (const palabra of palabras) {
    const cantidad = conteo.get(palabra) || 0;
    conteo.set(palabra, cantidad + 1);
  }

  return conteo;
}

function invertirMap(map) {
  const mapInvertido = new Map();

  map.forEach((valor, clave) => {
    mapInvertido.set(valor, clave);
  });

  return mapInvertido;
}

let auto = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,
  detalles() {
    return `Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.año}`;
  }
};

function contarLetras(texto) {
  const conteo = {};
  const soloLetras = texto.toLowerCase().replace(/[^a-z]/g, '');

  for (const letra of soloLetras) {
    conteo[letra] = (conteo[letra] || 0) + 1;
  }

  return conteo;
}

function combinarCatalogos(tiendaA, tiendaB) {
  const catalogoFinal = {};

  const procesarTienda = (tienda) => {
    for (const producto in tienda) {
      const precio = tienda[producto];

      if (catalogoFinal[producto] === undefined || precio < catalogoFinal[producto]) {
        catalogoFinal[producto] = precio;
      }
    }
  };

  procesarTienda(tiendaA);
  procesarTienda(tiendaB);

  for (const producto in catalogoFinal) {
    catalogoFinal[producto] = parseFloat(catalogoFinal[producto].toFixed(2));
  }

  return catalogoFinal;
}

const TiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
const TiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };


function gestionarEmpleados(empleados) {
  const datosPorArea = empleados.reduce((acc, empleado) => {
    const area = empleado.area;

    if (!acc[area]) {
      acc[area] = {
        nombres: [],
        salarioTotal: 0,
        conteo: 0
      };
    }

    acc[area].nombres.push(empleado.nombre);
    acc[area].salarioTotal += empleado.salario;
    acc[area].conteo += 1;

    return acc;
  }, {});

  const resultadoFinal = {};

  for (const area in datosPorArea) {
    const datos = datosPorArea[area];
    const promedio = datos.salarioTotal / datos.conteo;

    resultadoFinal[area] = {
      empleados: datos.nombres,
      promedio: promedio
    };
  }

  return resultadoFinal;
}

const listaEmpleados = [
  { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
  { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
  { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
  { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
];