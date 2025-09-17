import bukuUtils from './buku.js';

const koleksi = [
    { judul: "algoritma", pengarang: "sari", halaman: 250},
    { judul: "pemrograman js", pengarang: "budi", halaman: 400},
    { judul: "basis data", pengarang: "dewi", halaman: 350}
];

console.log(bukuUtils.hitungJumlah(koleksi));
console.log(bukuUtils.cariBuku(koleksi, "pemrograman js"));
console.log(bukuUtils.bukuTebal(koleksi));