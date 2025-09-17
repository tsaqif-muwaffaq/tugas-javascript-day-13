export const cariProduk = (daftarProduk, keyword) => 
    daftarProduk.find(p => p.nama.toLowerCase().includes(keyword.toLowerCase()));