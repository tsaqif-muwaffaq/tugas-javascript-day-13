import buatCounter from './counter.js';
import { PREFIX } from './counter.js';
import { START_NUMBER as mulaiDari } from './counter.js';

const counter = buatCounter();
console.log(PREFIX, mulaiDari, counter());
console.log(counter());
console.log(counter());
