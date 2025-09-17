export const enrollKursus = (siswa, kursus) => ({
  ...siswa,
  kursus: [...siswa.kursus, kursus]
});
