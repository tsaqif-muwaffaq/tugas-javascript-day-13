export const subtotal = (harga, qty) => harga * qty;
export const pajak = (total) => total * 0.1;
export const diskon = (total) => total * 0.2;
export const kembalian = (bayar, total) => bayar - total;