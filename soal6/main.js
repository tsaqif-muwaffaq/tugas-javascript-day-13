import { cariProduk } from "./toko.js";

const produk = [
    { nama: "laptop gaming", harga: 15000000 },
    { nama: "mouse", harga: 200000 }
];
console.log(cariProduk(produk, "laptop"));