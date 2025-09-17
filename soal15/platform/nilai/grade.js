export const beriNilai = (siswa, kursus, nilai) => ({
  ...siswa,
  nilai: [...siswa.nilai, { kursus, nilai }]
});
