const todosLosProductos = [
  // === NICE (https://www.niceshop.com.py/) ===
  {
    id: 1,
    nombre: "Remera M/C Studio Blanco",
    marca: "Nice",
    categoria: "Remeras",
    genero: "Mujer",
    precio: 149900,
    tallas: ["XS", "S", "M", "L", "XL"],
    color: "Blanco",
    colores: ["blanco"],
    descripcion: "Remera manga corta de la línea Studio en tono blanco clásico, ideal para looks casuales o de oficina.",
    imagen: "https://niceshop.com.py/storage/sku/nice-remera-remera-mc-studio-blanco-1-1-1792698689.jpg"
  },
  {
    id: 2,
    nombre: "Top Dama S/M Negro",
    marca: "Nice",
    categoria: "Remeras",
    genero: "Mujer",
    precio: 149900,
    tallas: ["XS", "S", "M", "L"],
    color: "Negro",
    colores: ["negro"],
    descripcion: "Top sin mangas de la línea Trendy en color negro, versátil para combinar con jeans o pantalones sastreros.",
    imagen: "https://niceshop.com.py/storage/sku/general-top-top-dama-sm-negro-1-1-1778167059.jpg"
  },
  {
    id: 3,
    nombre: "Blusa M/C Office",
    marca: "Nice",
    categoria: "Camisas",
    genero: "Mujer",
    precio: 189900,
    tallas: ["S", "M", "L"],
    color: "Blanco",
    colores: ["blanco", "beige"],
    descripcion: "Blusa manga corta de la línea Office con corte prolijo y tela liviana, pensada para jornadas laborales.",
    imagen: "https://niceshop.com.py/storage/sku/nice-blusa-blusa-mc-office-2-1-1794489695-e8592626.jpg"
  },
  {
    id: 4,
    nombre: "Blusa Top Dama Estampada",
    marca: "Nice",
    categoria: "Camisas",
    genero: "Mujer",
    precio: 169900,
    tallas: ["S", "M", "L"],
    color: "Negro Floral",
    colores: ["negro", "rosa", "verde"],
    descripcion: "Blusa sin mangas de tela ligera y fresca, con escote halter anudado al cuello y estampado floral vibrante.",
    imagen: "https://niceshop.com.py/storage/sku/general-blusa-blusa-top-dama-2-1-1760885596.jpg"
  },
  {
    id: 5,
    nombre: "Jean Straight Studio",
    marca: "Nice",
    categoria: "Pantalones",
    genero: "Mujer",
    precio: 173940,
    tallas: ["36", "38", "40", "42"],
    color: "Azul Medio",
    colores: ["azul"],
    descripcion: "Jean corte recto (straight fit) en denim azul medio de acabado suave, con bolsillos funcionales y costuras a tono.",
    imagen: "https://niceshop.com.py/storage/sku/nice-pantalon-pantstraight-studio-jeans-1-1-1792523313.jpg"
  },
  {
    id: 6,
    nombre: "Pantalón Cargo Dama Crudo",
    marca: "Nice",
    categoria: "Pantalones",
    genero: "Mujer",
    precio: 359900,
    tallas: ["S", "M", "L"],
    color: "Crudo",
    colores: ["beige"],
    descripcion: "Pantalón cargo de corte recto en tono crudo neutro, confeccionado en rayón con spandex y bolsillos laterales amplios.",
    imagen: "https://niceshop.com.py/storage/sku/general-pantalon-pantalon-cargo-dama-1-1-1757612371.jpg"
  },
  {
    id: 7,
    nombre: "Short Rojo Dama",
    marca: "Nice",
    categoria: "Shorts y Polleras",
    genero: "Mujer",
    precio: 155940,
    tallas: ["36", "38", "40", "42"],
    color: "Rojo",
    colores: ["rojo"],
    descripcion: "Short femenino de tiro cómodo en color rojo intenso, ideal para looks frescos de verano.",
    imagen: "https://niceshop.com.py/storage/sku/general-short-short-rojo-dama-1-1-1774619505.jpg"
  },
  {
    id: 8,
    nombre: "Bermuda Dama Jeans",
    marca: "Nice",
    categoria: "Shorts y Polleras",
    genero: "Mujer",
    precio: 89900,
    tallas: ["36", "38", "40"],
    color: "Azul Denim",
    colores: ["azul"],
    descripcion: "Bermuda clásica de mezclilla con calce cómodo para el día a día.",
    imagen: "https://niceshop.com.py/storage/sku/general-bermuda-bermuda-dama-jeans-1-1-1729186210.jpg"
  },
  {
    id: 9,
    nombre: "Vestido Shape Broderie",
    marca: "Nice",
    categoria: "Vestidos",
    genero: "Mujer",
    precio: 323940,
    tallas: ["S", "M", "L"],
    color: "Blanco",
    colores: ["blanco"],
    descripcion: "Vestido femenino de la línea Shape confeccionado en tela broderie con textura delicada y caída fresca.",
    imagen: "https://niceshop.com.py/storage/sku/general-vestido-vestido-shape-broderie-3-1-1784296446.jpg"
  },
  {
    id: 10,
    nombre: "Chaleco Shape Broderie",
    marca: "Nice",
    categoria: "Abrigos",
    genero: "Mujer",
    precio: 239900,
    tallas: ["M", "L", "XL"],
    color: "Blanco",
    colores: ["blanco"],
    descripcion: "Chaleco ligero en tela blanca con bordado tipo broderie, ideal para usar en capas o días cálidos.",
    imagen: "https://niceshop.com.py/storage/sku/general-chaleco-chaleco-shape-2-1-1765577679.jpg"
  },

  // === KALUA (https://www.kalua.com.py/) ===
  {
    id: 11,
    nombre: "Remera Cropped de Viscosa Satinada",
    marca: "Kalua",
    categoria: "Remeras",
    genero: "Mujer",
    precio: 106000,
    tallas: ["S", "M", "L"],
    color: "Azul Marino",
    colores: ["azul"],
    descripcion: "Remera mangas cortas de corte cropped en viscosa satinada con acabado brillante, fluida y detalles en espalda.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/R534_2.jpg?v=1776286991&width=1946"
  },
  {
    id: 12,
    nombre: "Remera de Viscosa Melange con Serigrafía",
    marca: "Kalua",
    categoria: "Remeras",
    genero: "Mujer",
    precio: 81200,
    tallas: ["S", "M", "L"],
    color: "Bordo Melange",
    colores: ["rojo", "azul", "verde", "negro", "gris"],
    descripcion: "Remera básica mangas cortas cuello V confeccionada en viscosa melange (96% viscosa, 4% elastano).",
    imagen: "https://www.kalua.com.py/cdn/shop/files/R417-BRM-2.jpg?v=1787250774"
  },
  {
    id: 13,
    nombre: "Blusa de Viscosa con Vivo Estampado y Volados",
    marca: "Kalua",
    categoria: "Camisas",
    genero: "Mujer",
    precio: 91000,
    tallas: ["S", "M", "L"],
    color: "Beige",
    colores: ["beige", "negro"],
    descripcion: "Blusa casual liviana confeccionada en viscosa suave con detalles de vivo estampado y volados.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/N077-BG.jpg?v=1764592856"
  },
  {
    id: 14,
    nombre: "Bermuda de Moletón Light",
    marca: "Kalua",
    categoria: "Shorts y Polleras",
    genero: "Unisex",
    precio: 111300,
    tallas: ["S", "M", "L", "XL"],
    color: "Gris Melange",
    colores: ["gris", "rojo", "negro", "azul"],
    descripcion: "Bermuda de moletón light (96% viscosa, 4% elastano) con bolsillos laterales, pretina engomada y cordón.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/E115-GM-1.jpg?v=1760561269&width=1000"
  },
  {
    id: 15,
    nombre: "Short de Moletón Light con Bolsillos",
    marca: "Kalua",
    categoria: "Shorts y Polleras",
    genero: "Mujer",
    precio: 95200,
    tallas: ["S", "M", "L"],
    color: "Fucsia",
    colores: ["rosa", "negro", "azul", "gris"],
    descripcion: "Short de tiro alto confeccionado en moletón de viscosa y elastano, con bolsillos laterales y cordón ajustable.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/E105_-_FC.jpg?v=1785338970&width=1000"
  },
  {
    id: 16,
    nombre: "Enterizo de Moletón Light con Cinto",
    marca: "Kalua",
    categoria: "Vestidos",
    genero: "Mujer",
    precio: 172200,
    tallas: ["S", "M", "L"],
    color: "Negro",
    colores: ["negro"],
    descripcion: "Enterizo casual de moletón light con escote redondo y cinto en la cintura para un calce favorecedor.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/N088-NG-1.jpg?v=1763990790"
  },
  {
    id: 17,
    nombre: "Canguro de Moletón Básico con Capucha",
    marca: "Kalua",
    categoria: "Abrigos",
    genero: "Unisex",
    precio: 186200,
    tallas: ["M", "L", "XL"],
    color: "Marfil Claro",
    colores: ["beige", "blanco"],
    descripcion: "Buzo canguro de moletón con capucha forrada, bolsillos laterales y serigrafía frontal.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/G230-MFC-2.jpg?v=1780335727"
  },
  {
    id: 18,
    nombre: "Campera Básica de Moletón con Cierre",
    marca: "Kalua",
    categoria: "Abrigos",
    genero: "Unisex",
    precio: 179200,
    tallas: ["S", "M", "L", "XL"],
    color: "Bordo",
    colores: ["rojo", "azul", "gris", "negro"],
    descripcion: "Campera básica de moletón (50% algodón, 50% poliéster) con cierre frontal, ideal para uso diario o deportivo.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/G133-BR-1.jpg?v=1760560370&width=1000"
  },
  {
    id: 19,
    nombre: "Calza de Lycra de Algodón Cintura Alta",
    marca: "Kalua",
    categoria: "Deportivo",
    genero: "Mujer",
    precio: 123900,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro",
    colores: ["negro", "rojo", "azul", "gris", "verde"],
    descripcion: "Calza deportiva de cintura alta (93% algodón, 7% elastano) diseñada para brindar confort y libertad de movimiento.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/P238_NG.png?v=1760561794"
  },
  {
    id: 20,
    nombre: "Campera de Microfibra con Capucha",
    marca: "Kalua",
    categoria: "Deportivo",
    genero: "Mujer",
    precio: 167300,
    tallas: ["L", "XL"],
    color: "Verde Musgo",
    colores: ["verde", "negro", "rojo"],
    descripcion: "Campera deportiva de microfibra liviana con capucha, cuello alto, bolsillos y ruedo irregular moderno.",
    imagen: "https://www.kalua.com.py/cdn/shop/files/G217-VMU-1.jpg?v=1776950975"
  },

  // === RONDINA / ESTILO SUR (https://www.estilosur.com.py/rondina) ===
  {
    id: 21,
    nombre: "Remera con Serigrafía Negro",
    marca: "Rondina",
    categoria: "Remeras",
    genero: "Mujer",
    precio: 110400,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro",
    colores: ["negro"],
    descripcion: "Remera casual de corte relajado con estampado serigráfico frontal, suave y cómoda para todo el día.",
    imagen: "https://f.fcdn.app/imgs/7a6097/www.estilosur.com.py/gimspy/ad41/original/catalogo/RO91545NEG_RO91545NEG_1/1500-1500/remera-con-serigrafia-remera-con-serigrafia.jpg"
  },
  {
    id: 22,
    nombre: "Crop Top de Viscolycra",
    marca: "Rondina",
    categoria: "Remeras",
    genero: "Mujer",
    precio: 135200,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro",
    colores: ["negro", "blanco"],
    descripcion: "Crop top cuello redondo confeccionado en viscolycra elástica, ideal para looks casuales u office.",
    imagen: "https://f.fcdn.app/imgs/88a62a/www.estilosur.com.py/gimspy/4a2c/original/catalogo/ro91683_neg_2/1500-1500/crop-top-negro.jpg"
  },
  {
    id: 23,
    nombre: "Blusa Estampada de Rayón",
    marca: "Rondina",
    categoria: "Camisas",
    genero: "Mujer",
    precio: 129000,
    tallas: ["S", "M", "L"],
    color: "Estampado",
    colores: ["beige", "negro", "azul"],
    descripcion: "Blusa casual de rayón estampado, liviana y fresca para combinar en días de calor.",
    imagen: "https://f.fcdn.app/imgs/8f66ec/www.estilosur.com.py/gimspy/7eaa/original/catalogo/RO91215EST_RO91215EST_1/1500-1500/blusa-estampada-blusa-estampada.jpg"
  },
  {
    id: 24,
    nombre: "Palazzo de Rayón Estampado",
    marca: "Rondina",
    categoria: "Pantalones",
    genero: "Mujer",
    precio: 108500,
    tallas: ["S", "M", "L"],
    color: "Estampado",
    colores: ["beige", "negro"],
    descripcion: "Pantalón palazzo casual confeccionado en rayón fluido, amplio y súper cómodo.",
    imagen: "https://f.fcdn.app/imgs/e3450e/www.estilosur.com.py/gimspy/c1fc/original/catalogo/RO91672EST_RO91672EST_1/1500-1500/palazzo-de-rayon-palazzo-de-rayon.jpg"
  },
  {
    id: 25,
    nombre: "Falda Casual con Bolsillos",
    marca: "Rondina",
    categoria: "Shorts y Polleras",
    genero: "Mujer",
    precio: 149000,
    tallas: ["36", "38", "40", "42"],
    color: "Blanco",
    colores: ["blanco"],
    descripcion: "Falda casual blanca con bolsillos funcionales y calce favorecedor.",
    imagen: "https://f.fcdn.app/imgs/bfe132/www.estilosur.com.py/gimspy/8211/original/catalogo/RO91286BLA_RO91286BLA_1/1500-1500/falda-falda.jpg"
  },
  {
    id: 26,
    nombre: "Vestido Largo de Rayón",
    marca: "Rondina",
    categoria: "Vestidos",
    genero: "Mujer",
    precio: 189000,
    tallas: ["S", "M", "L"],
    color: "Azul Estampado",
    colores: ["azul", "blanco"],
    descripcion: "Vestido largo de rayón suave y liviano con caída fluida, ideal para un look veraniego con estilo.",
    imagen: "https://f.fcdn.app/imgs/ae55d7/www.estilosur.com.py/gimspy/92f2/original/catalogo/RO91213EAZ_RO91213EAZ_1/1500-1500/vestido-largo-vestido-largo.jpg"
  },
  {
    id: 27,
    nombre: "Vestido Estampado Maxi Solera",
    marca: "Rondina",
    categoria: "Vestidos",
    genero: "Mujer",
    precio: 181300,
    tallas: ["S", "M", "L"],
    color: "Rosa Estampado",
    colores: ["rosa", "beige"],
    descripcion: "Vestido largo tipo maxi solera con estampa fresca de verano.",
    imagen: "https://f.fcdn.app/imgs/62c2a4/www.estilosur.com.py/gimspy/df7b/original/catalogo/RO91751ERO_RO91751ERO_1/1500-1500/vestido-estampado-vestido-estampado.jpg"
  },
  {
    id: 28,
    nombre: "Sweater de Hilo Cuello Redondo",
    marca: "Rondina",
    categoria: "Abrigos",
    genero: "Mujer",
    precio: 167200,
    tallas: ["S", "M", "L", "XL"],
    color: "Beige",
    colores: ["beige"],
    descripcion: "Sweater casual de hilo tejido con cuello redondo, ideal para media estación.",
    imagen: "https://f.fcdn.app/imgs/f8eec6/www.estilosur.com.py/gimspy/2c6e/original/catalogo/RO91136EBE_RO91136EBE_1/1500-1500/sweater-de-hilo-sweater-de-hilo.jpg"
  },
  {
    id: 29,
    nombre: "Jogger de Supplex Masculino",
    marca: "Rondina",
    categoria: "Deportivo",
    genero: "Hombre",
    precio: 239200,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro",
    colores: ["negro"],
    descripcion: "Jogger deportivo RND confeccionado en supplex de alta elasticidad, resistencia y ajuste cómodo.",
    imagen: "https://f.fcdn.app/imgs/ba5d92/www.estilosur.com.py/gimspy/81c5/original/catalogo/RD100077NEG_RD100077NEG_1/1500-1500/jogger-de-supplex-jogger-de-supplex.jpg"
  },
  {
    id: 30,
    nombre: "Calza Térmica Masculina RND",
    marca: "Rondina",
    categoria: "Deportivo",
    genero: "Hombre",
    precio: 135000,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro",
    colores: ["negro"],
    descripcion: "Calza térmica masculina confeccionada en tejido suave y abrigado, ideal para entrenamientos en días frescos.",
    imagen: "https://f.fcdn.app/imgs/fe84f9/www.estilosur.com.py/gimspy/f9a8/original/catalogo/RD100020NEG_RD100020NEG_1/1500-1500/calza-termica-calza-termica.jpg"
  }
];

const mapaColoresHex = {
  blanco: "#ffffff",
  negro: "#111111",
  azul: "#4b6b94",
  rosa: "#db7b9b",
  rojo: "#9e0b22",
  beige: "#d8c3a5",
  verde: "#3f5e45",
  gris: "#8c8c8c"
};

let favoritos = JSON.parse(localStorage.getItem("maydan_favoritos")) || [];
let ordenActual = "defecto";
let textoBusqueda = "";
let precioMin = 75000;
let precioMax = 390000;
let paginaActual = 1;
const porPagina = 12;

const marcasSel = new Set();
const categoriasSel = new Set();
const generosSel = new Set();
const tallesSel = new Set();
const coloresSel = new Set();

const grid = document.getElementById("grid-productos");
const contador = document.getElementById("contador-productos");
const paginacionBox = document.getElementById("paginacion");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const checkboxes = document.querySelectorAll(".filtro-check");
const circulosColor = document.querySelectorAll(".color-circulo");
const inputPrecioMin = document.getElementById("precio-min");
const inputPrecioMax = document.getElementById("precio-max");
const barraActiva = document.getElementById("rango-barra-activa");
const rangoValores = document.getElementById("rango-valores");
const btnLimpiar = document.getElementById("btn-limpiar-filtros");
const formBusqueda = document.querySelector(".barrabusqueda");
const inputBusqueda = document.querySelector(".inputbuscador");

// 1. Filtrar y ordenar
function aplicarFiltros() {
  let resultado = todosLosProductos.filter((producto) => {
    const okMarca = marcasSel.size === 0 || marcasSel.has(producto.marca);
    const okCat = categoriasSel.size === 0 || categoriasSel.has(producto.categoria);
    const okGen = generosSel.size === 0 || generosSel.has(producto.genero);

    let okTalle = tallesSel.size === 0;
    if (!okTalle) {
      okTalle = producto.tallas.some((t) => {
        if (tallesSel.has(t)) return true;
        if (tallesSel.has("38") && ["36", "38", "40"].includes(t)) return true;
        if (tallesSel.has("42") && ["42", "44", "46"].includes(t)) return true;
        return false;
      });
    }

    const okColor =
      coloresSel.size === 0 ||
      producto.colores.some((c) => coloresSel.has(c));

    const okPrecio = producto.precio >= precioMin && producto.precio <= precioMax;

    const okTexto =
      producto.nombre.toLowerCase().includes(textoBusqueda) ||
      producto.marca.toLowerCase().includes(textoBusqueda) ||
      producto.categoria.toLowerCase().includes(textoBusqueda) ||
      producto.color.toLowerCase().includes(textoBusqueda);

    return okMarca && okCat && okGen && okTalle && okColor && okPrecio && okTexto;
  });

  if (ordenActual === "menor") {
    resultado.sort((a, b) => a.precio - b.precio);
  } else if (ordenActual === "mayor") {
    resultado.sort((a, b) => b.precio - a.precio);
  }

  mostrarProductos(resultado);
}

function mostrarProductos(lista) {
  grid.innerHTML = "";
  contador.textContent = `${lista.length} ${lista.length === 1 ? "prenda" : "prendas"}`;

  if (lista.length === 0) {
    grid.innerHTML = `
      <div class="sin-resultados">
        No encontramos prendas con los filtros seleccionados.
      </div>
    `;
    paginacionBox.innerHTML = "";
    return;
  }

  const totalPaginas = Math.ceil(lista.length / porPagina);
  if (paginaActual > totalPaginas) paginaActual = 1;

  const inicio = (paginaActual - 1) * porPagina;
  const paginaItems = lista.slice(inicio, inicio + porPagina);

  paginaItems.forEach((producto) => {
    const precioGs = "Gs. " + producto.precio.toLocaleString("es-PY");
    const esFavorito = favoritos.includes(producto.id);

    const tallasHTML = producto.tallas
      .map((talla) => `<span class="talla-pill">${talla}</span>`)
      .join("");

    const coloresHTML = producto.colores
      .map((c) => `<span class="color-dot" style="background-color: ${mapaColoresHex[c] || '#ccc'};"></span>`)
      .join("");

    const contenidoImagen = producto.imagen
      ? `<img class="producto-imagen" src="${producto.imagen}" alt="${producto.nombre}">`
      : `<div class="producto-imagen-vacia"><span>Sin imagen</span></div>`;

    const card = document.createElement("article");
    card.classList.add("producto-card");

    card.innerHTML = `
      <div class="producto-imagen-box">
        ${contenidoImagen}
        <span class="producto-etiqueta">${producto.categoria}</span>
        <button type="button" class="btn-favorito ${esFavorito ? "activo" : ""}" data-id="${producto.id}" aria-label="Agregar a favoritos">
          ${esFavorito ? "♥" : "♡"}
        </button>
      </div>

      <div class="producto-info">
        <div class="producto-fila-top">
          <span class="producto-marca">${producto.marca}</span>
          <div class="producto-colores-dots">${coloresHTML}</div>
        </div>
        <h3 class="producto-nombre">${producto.nombre}</h3>
        <p class="producto-desc">${producto.descripcion}</p>
        <div class="producto-tallas">${tallasHTML}</div>

        <div class="producto-pie">
          <p class="producto-precio">${precioGs}</p>
          <button type="button" class="btn-agregar" onclick="alert('Agregaste: ${producto.nombre} (${precioGs})')">
            Agregar al carrito
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  grid.querySelectorAll(".btn-favorito").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      if (favoritos.includes(id)) {
        favoritos = favoritos.filter((f) => f !== id);
        btn.classList.remove("activo");
        btn.textContent = "♡";
      } else {
        favoritos.push(id);
        btn.classList.add("activo");
        btn.textContent = "♥";
      }
      localStorage.setItem("maydan_favoritos", JSON.stringify(favoritos));
    });
  });

  dibujarPaginacion(totalPaginas);
}

function dibujarPaginacion(totalPaginas) {
  paginacionBox.innerHTML = "";
  if (totalPaginas <= 1) return;

  for (let i = 1; i <= totalPaginas; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `btn-pagina ${i === paginaActual ? "activo" : ""}`;
    btn.textContent = i;
    btn.addEventListener("click", () => {
      paginaActual = i;
      aplicarFiltros();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    paginacionBox.appendChild(btn);
  }

  if (paginaActual < totalPaginas) {
    const btnSig = document.createElement("button");
    btnSig.type = "button";
    btnSig.className = "btn-pagina";
    btnSig.innerHTML = "&rarr;";
    btnSig.addEventListener("click", () => {
      paginaActual++;
      aplicarFiltros();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    paginacionBox.appendChild(btnSig);
  }
}

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");

    const cat = boton.dataset.categoria;
    categoriasSel.clear();
    if (cat !== "Todos") categoriasSel.add(cat);

    checkboxes.forEach((chk) => {
      if (chk.dataset.tipo === "categoria") {
        chk.checked = categoriasSel.has(chk.value);
      }
    });

    paginaActual = 1;
    aplicarFiltros();
  });
});

checkboxes.forEach((chk) => {
  chk.addEventListener("change", () => {
    const tipo = chk.dataset.tipo;
    const val = chk.value;
    const mapa = { marca: marcasSel, categoria: categoriasSel, genero: generosSel, talle: tallesSel };
    const setObjetivo = mapa[tipo];

    if (chk.checked) setObjetivo.add(val);
    else setObjetivo.delete(val);

    if (tipo === "categoria") {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      if (categoriasSel.size === 0) {
        document.querySelector('.btn-filtro[data-categoria="Todos"]')?.classList.add("activo");
      } else if (categoriasSel.size === 1) {
        const unica = [...categoriasSel][0];
        document.querySelector(`.btn-filtro[data-categoria="${unica}"]`)?.classList.add("activo");
      }
    }

    paginaActual = 1;
    aplicarFiltros();
  });
});

circulosColor.forEach((circulo) => {
  circulo.addEventListener("click", () => {
    const color = circulo.dataset.color;
    circulo.classList.toggle("activo");
    if (coloresSel.has(color)) coloresSel.delete(color);
    else coloresSel.add(color);

    paginaActual = 1;
    aplicarFiltros();
  });
});

document.querySelectorAll(".filtro-grupo-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.classList.toggle("cerrado");
  });
});

function actualizarSliderPrecio(quien) {
  let minVal = Number(inputPrecioMin.value);
  let maxVal = Number(inputPrecioMax.value);

  if (minVal > maxVal - 10000) {
    if (quien === "min") {
      minVal = maxVal - 10000;
      inputPrecioMin.value = minVal;
    } else {
      maxVal = minVal + 10000;
      inputPrecioMax.value = maxVal;
    }
  }

  precioMin = minVal;
  precioMax = maxVal;

  const minTotal = Number(inputPrecioMin.min);
  const maxTotal = Number(inputPrecioMin.max);
  const porcMin = ((minVal - minTotal) / (maxTotal - minTotal)) * 100;
  const porcMax = ((maxVal - minTotal) / (maxTotal - minTotal)) * 100;

  barraActiva.style.left = porcMin + "%";
  barraActiva.style.width = (porcMax - porcMin) + "%";
  rangoValores.textContent = `Gs. ${minVal.toLocaleString("es-PY")} — Gs. ${maxVal.toLocaleString("es-PY")}`;

  paginaActual = 1;
  aplicarFiltros();
}

inputPrecioMin.addEventListener("input", () => actualizarSliderPrecio("min"));
inputPrecioMax.addEventListener("input", () => actualizarSliderPrecio("max"));

btnLimpiar.addEventListener("click", () => {
  marcasSel.clear();
  categoriasSel.clear();
  generosSel.clear();
  tallesSel.clear();
  coloresSel.clear();

  checkboxes.forEach((c) => (c.checked = false));
  circulosColor.forEach((c) => c.classList.remove("activo"));
  botonesFiltro.forEach((b) => b.classList.remove("activo"));
  document.querySelector('.btn-filtro[data-categoria="Todos"]')?.classList.add("activo");

  inputPrecioMin.value = 75000;
  inputPrecioMax.value = 390000;
  textoBusqueda = "";
  if (inputBusqueda) inputBusqueda.value = "";

  actualizarSliderPrecio("min");
});

const dropdownOrden = document.getElementById("dropdown-orden");
if (dropdownOrden) {
  const boton = dropdownOrden.querySelector(".dropdown-boton");
  const textoBoton = dropdownOrden.querySelector(".dropdown-texto");
  const opciones = dropdownOrden.querySelectorAll(".dropdown-opcion");

  boton.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownOrden.classList.toggle("abierto");
  });

  opciones.forEach((opcion) => {
    opcion.addEventListener("click", () => {
      opciones.forEach((o) => o.classList.remove("activo"));
      opcion.classList.add("activo");
      textoBoton.textContent = opcion.textContent;
      dropdownOrden.classList.remove("abierto");
      ordenActual = opcion.dataset.valor;
      paginaActual = 1;
      aplicarFiltros();
    });
  });

  document.addEventListener("click", () => {
    dropdownOrden.classList.remove("abierto");
  });
}

if (inputBusqueda) {
  inputBusqueda.addEventListener("input", (e) => {
    textoBusqueda = e.target.value.trim().toLowerCase();
    paginaActual = 1;
    aplicarFiltros();
  });
}

if (formBusqueda) {
  formBusqueda.addEventListener("submit", (e) => {
    e.preventDefault();
    textoBusqueda = inputBusqueda.value.trim().toLowerCase();
    paginaActual = 1;
    aplicarFiltros();
  });
}

actualizarSliderPrecio("min");