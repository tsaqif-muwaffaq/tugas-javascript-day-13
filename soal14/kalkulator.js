import { kasir, pajak, diskon, sub } from './index.js';

console.log("subtotal:", kasir.subtotal(10000, 3));
console.log("pajak:", pajak(30000));
console.log("diskon:", diskon(30000));
console.log("sub (alias subtotal):", sub(5000, 2));
console.log("kembalian:", kasir.kembalian(50000, 37000));