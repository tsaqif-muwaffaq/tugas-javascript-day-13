import { urutkanBerdasarkanHarga } from "./index.js";

const menu = [
    { nama: "nasi goreng", harga: 20000 },
    { nama: "mie goreng", harga: 15000 },
    { nama: "es teh", harga: 3000 }
];
console.log(urutkanBerdasarkanHarga(menu));