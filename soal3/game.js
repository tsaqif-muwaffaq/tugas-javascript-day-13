export default function hitungTotalPoin(poinArray) {
    return poinArray.reduce((total, poin) => total + poin, 0);
}

export const POIN_MAKSIMAL = 1000;
export const POIN_BONUS = 50;