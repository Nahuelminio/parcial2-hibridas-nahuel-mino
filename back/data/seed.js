import "dotenv/config";
import { ObjectId } from "mongodb";
import bcrypt from "bcrypt";
import { db, client } from "../config/db.js";

const CASIO = new ObjectId("66f000000000000000000001");
const SEIKO = new ObjectId("66f000000000000000000002");
const GARMIN = new ObjectId("66f000000000000000000003");
const CITIZEN = new ObjectId("66f000000000000000000004");
const TISSOT = new ObjectId("66f000000000000000000005");

const marcas = [
  {
    _id: CASIO,
    name: "Casio",
    photo: "https://picsum.photos/seed/casio/200/200",
    description: "Marca japonesa conocida por sus relojes digitales y la linea G-Shock",
  },
  {
    _id: SEIKO,
    name: "Seiko",
    photo: "https://picsum.photos/seed/seiko/200/200",
    description: "Fabricante japones con mas de 140 anios de historia en relojeria",
  },
  {
    _id: GARMIN,
    name: "Garmin",
    photo: "https://picsum.photos/seed/garmin/200/200",
    description: "Especialista en relojes inteligentes y GPS para deportistas",
  },
  {
    _id: CITIZEN,
    name: "Citizen",
    photo: "https://picsum.photos/seed/citizen/200/200",
    description: "Marca japonesa pionera en la tecnologia solar Eco-Drive",
  },
  {
    _id: TISSOT,
    name: "Tissot",
    photo: "https://picsum.photos/seed/tissot/200/200",
    description: "Relojeria suiza tradicional desde 1853",
  },
];

const productos = [
  {
    name: "Casio G-Shock GA-2100",
    description: "Reloj resistente a golpes con caja octogonal y resistencia al agua de 200 m",
    price: 180000,
    link: "https://www.casio.com/ar/watches/gshock/",
    img: "ga-2100.jpg",
    category: "deportivos",
    brandId: CASIO,
  },
  {
    name: "Citizen Promaster Eco-Drive",
    description: "Reloj de estilo aviador con carga solar y malla de nylon azul",
    price: 420000,
    link: "https://www.citizenwatch.com/ar/es/promaster",
    img: "promaster.jpg",
    category: "deportivos",
    brandId: CITIZEN,
  },
  {
    name: "Seiko 5 Sports Automatico",
    description: "Automatico con esfera blanca, detalles en rojo y calendario doble",
    price: 350000,
    link: "https://www.seikowatches.com/ar-es/products/seiko5sports",
    img: "seiko.jpg",
    category: "deportivos",
    brandId: SEIKO,
  },
  {
    name: "Casio MTP-1335D Azul",
    description: "Reloj de vestir con esfera azul, dia y fecha, resistencia al agua de 50 m",
    price: 85000,
    link: "https://www.casio.com/ar/watches/casio/",
    img: "mtp.jpg",
    category: "clasicos",
    brandId: CASIO,
  },
  {
    name: "Casio MTP-1302D Gris",
    description: "Clasico de acero con bisel estriado y esfera gris con fecha",
    price: 88000,
    link: "https://www.casio.com/ar/watches/casio/",
    img: "mtp-1335d-2a.jpg",
    category: "clasicos",
    brandId: CASIO,
  },
  {
    name: "Casio LTP-V006D",
    description: "Reloj de dama con esfera clara, numeros romanos y malla de acero",
    price: 65000,
    link: "https://www.casio.com/ar/watches/casio/",
    img: "ltp-v006d-2b.jpg",
    category: "clasicos",
    brandId: CASIO,
  },
  {
    name: "Casio Edifice EFR-S108D",
    description: "Esfera texturizada, caja de acero y malla integrada de estilo deportivo",
    price: 260000,
    link: "https://www.casio.com/ar/watches/edifice/",
    img: "edf.jpg",
    category: "clasicos",
    brandId: CASIO,
  },
  {
    name: "Casio CA-53W Calculadora",
    description: "El clasico digital con calculadora de 8 digitos y cronometro",
    price: 70000,
    link: "https://www.casio.com/ar/watches/casio/",
    img: "ca-53w-1z.jpg",
    category: "digitales",
    brandId: CASIO,
  },
  {
    name: "Casio AQ-230A Ana-Digi",
    description: "Combina agujas y pantalla digital en una caja rectangular de acero",
    price: 95000,
    link: "https://www.casio.com/ar/watches/casio/",
    img: "aq-230a-1d.jpg",
    category: "digitales",
    brandId: CASIO,
  },
  {
    name: "Citizen C7 Automatico Azul",
    description: "Automatico con esfera azul degrade, dia y fecha, sin necesidad de pila",
    price: 390000,
    link: "https://www.citizenwatch.com/ar/es/",
    img: "citizen1.jpeg",
    category: "automaticos",
    brandId: CITIZEN,
  },
  {
    name: "Citizen Tsuyosa Blanco",
    description: "Automatico con malla integrada y esfera blanca tipo sunray",
    price: 410000,
    link: "https://www.citizenwatch.com/ar/es/",
    img: "tsuyosablanco.jpeg",
    category: "automaticos",
    brandId: CITIZEN,
  },
  {
    name: "Citizen Tsuyosa Negro",
    description: "Automatico con malla integrada y esfera negra tipo sunray",
    price: 410000,
    link: "https://www.citizenwatch.com/ar/es/",
    img: "tsuyosanegro.jpeg",
    category: "automaticos",
    brandId: CITIZEN,
  },
  {
    name: "Tissot T-Race Cronografo",
    description: "Cronografo deportivo con esfera negra, detalles en rojo y malla de caucho",
    price: 950000,
    link: "https://www.tissotwatches.com/es-es/t-race.html",
    img: "tissot-t-race.jpg",
    category: "cronografos",
    brandId: TISSOT,
  },
];

const usuarios = [
  {
    name: "Admin ORVEN",
    username: "admin",
    email: "admin@orven.com",
    rol: "admin",
    password: "Orven2026",
  },
  {
    name: "Usuario Demo",
    username: "demo",
    email: "demo@orven.com",
    rol: "user",
    password: "Demo2026",
  },
];

async function seed() {
  const base = db();

  await base.collection("marcas").deleteMany({});
  await base.collection("marcas").insertMany(marcas);
  console.log("marcas:", marcas.length);

  await base.collection("productos").deleteMany({});
  await base.collection("productos").insertMany(productos);
  console.log("productos:", productos.length);

  await base.collection("usuarios").deleteMany({});
  await base.collection("usuarios").insertMany(
    await Promise.all(
      usuarios.map(async (usuario) => ({
        ...usuario,
        password: await bcrypt.hash(usuario.password, 10),
        createdAt: new Date(),
      })),
    ),
  );
  console.log("usuarios:", usuarios.length, "(admin@orven.com / demo@orven.com)");

  await client().close();
}

seed();
