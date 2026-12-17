// ======================================================
// CATÁLOGO DE PRODUCTOS - MATEKA
// Para agregar un producto nuevo, copiá uno de los bloques
// { ... }, pegalo al final de la lista (antes del ]) y
// cambiá los datos y el nombre de la foto.
// ======================================================

const TELEFONO_WHATSAPP = "5493754000000"; // <-- Reemplazá por tu número con código de país (sin + ni espacios)

const PRODUCTOS = [
  {
    id: 1,
    nombre: "Mate Imperial — Virola de Acero",
    categoria: "Mates",
    material: "Calabaza forrada",
    precio: 22000,
    imagen: "img/imperial-virola-acero.jpg",
    descripcion: "Mate imperial en tono oscuro con virola de acero cincelada y base firme, diseñado para quienes prefieren un estilo sobrio con detalles tradicionales."
  },
  {
    id: 2,
    nombre: "Mate Imperial — Animal Print",
    categoria: "Mates",
    material: "Calabaza forrada",
    precio: 33000,
    imagen: "img/imperial-animal-print.jpg",
    descripcion: "Mate imperial forrado en cuero estampado tipo animal print con guarda cincelada y base resistente, pensado para destacar con un estilo audaz y tradicional."
  },
  {
    id: 3,
    nombre: "Mate Imperial Roma — Animal Print",
    categoria: "Mates",
    material: "Calabaza forrada",
    precio: 40000,
    imagen: "img/imperial-roma-animal-print.jpg",
    descripcion: "Modelo Imperial Roma con revestimiento animal print y doble detalle metálico cincelado superior e inferior que realza su presencia."
  },
  {
    id: 4,
    nombre: "Mate Imperial — Avejentado",
    categoria: "Mates",
    material: "Calabaza forrada",
    precio: 27000,
    imagen: "img/imperial-avejentado.jpg",
    descripcion: "Mate imperial con acabado en cuero avejentado marrón, guarda metálica labrada y cuatro patas de apoyo que le aportan firmeza y carácter clásico."
  },
  {
    id: 5,
    nombre: "Mate Ranchero",
    categoria: "Mates",
    material: "Madera / Bicolor",
    precio: 28000,
    imagen: "img/ranchero.jpg",
    descripcion: "Mate ranchero con acabado bicolor que combina el tono cálido de su cuerpo con terminación clara, práctico y con identidad campera."
  },
  {
    id: 6,
    nombre: "Mate Imperial — Algarrobo",
    categoria: "Mates",
    material: "Madera de algarrobo",
    precio: 20000,
    imagen: "img/imperial-algarrobo.jpg",
    descripcion: "Mate imperial torneado en madera de algarrobo con vetas naturales y virola labrada, combinando calidez orgánica con terminación artesanal."
  },
  {
    id: 7,
    nombre: "Mate Camionero — Algarrobo",
    categoria: "Mates",
    material: "Madera de algarrobo",
    precio: 15000,
    imagen: "img/camionero-algarrobo.jpg",
    descripcion: "Mate camionero torneado en madera de algarrobo con contraste natural en sus vetas y terminación metálica en el borde, cómodo para cebadas abundantes."
  },
  {
    id: 8,
    nombre: "Mate Torpedo — Virola de Acero",
    categoria: "Mates",
    material: "Calabaza forrada",
    precio: 20000,
    imagen: "img/torpedo-virola-acero.jpg",
    descripcion: "Mate de formato torpedo forrado en cuero oscuro con base reforzada y virola de acero pulido, ideal para quienes buscan comodidad en mano y conservación térmica."
  },
  {
    id: 9,
    nombre: "Mate Camionero — Base de Cuero",
    categoria: "Mates",
    material: "Calabaza",
    precio: 17000,
    imagen: "img/camionero-base-cuero.jpg",
    descripcion: "Mate camionero de boca amplia y base de cuero natural, pensado para cebadas rendidoras y un agarre firme en el día a día o en viaje."
  },
  {
    id: 10,
    nombre: "Bombillón de Alpaca",
    categoria: "Accesorios",
    material: "Alpaca",
    precio: 26000,
    imagen: "img/bombillon-alpaca.jpg",
    descripcion: "Bombillón de alpaca con detalle trenzado en el cuerpo y pala perforada para un buen filtrado, ideal para acompañar mates imperiales o camioneros."
  },
  {
    id: 11,
    nombre: "Matera Canasta Símil",
    categoria: "Accesorios",
    material: "Símil cuero",
    precio: 17000,
    imagen: "img/canasta-simil.jpg",
    descripcion: "Matera tipo canasta de estructura firme en tono negro con pespuntes contrastantes y manija reforzada, cómoda para trasladar tu equipo de mate a todos lados."
  }
];