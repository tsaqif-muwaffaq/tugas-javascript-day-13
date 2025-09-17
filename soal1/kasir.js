export default function hitungTotal(hargaArray) {
    return hargaArray.reduce((total,harga) => total + harga, 0);
}