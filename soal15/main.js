import buatSiswa from './platform/siswa/profil.js';
import { enrollKursus } from './platform/kursus/enroll.js';
import { beriNilai } from './platform/nilai/grade.js';

let siswa1 = buatSiswa("opi");

siswa1 = enrollKursus(siswa1, "JavaScript");

siswa1 = beriNilai(siswa1, "JavaScript", 95);

console.log("Report Siswa:", siswa1);
