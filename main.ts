// Cerita Pendek Terbaik untuk Animasi AI
// (u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6, $2)
//
// One complete short story in Bahasa Indonesia, written to be turned into
// an AI animation: a girl who folds her late father's letters into paper
// birds that fly, and the one letter she finally opens instead of folding.
// The program writes the story to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) and self-checks the 1-1000 character gate.
//
// Node standard library only. Deterministic: the same story every run,
// no clock, no randomness, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Setiap subuh, Kirana melipat surat-surat ayahnya menjadi burung kertas. " +
  "Dari atap rumah susun, ia melemparnya satu demi satu \u2014 dan burung-burung itu " +
  "terbang, bukan jatuh, mengepakkan sayap koran yang menguning menuju laut. " +
  "Tetangga menyebutnya sampah yang beterbangan. Kirana tidak peduli. " +
  "Yang tersisa tinggal satu surat, belum pernah dibuka, alamatnya ditulis " +
  "tangan ayahnya yang gemetar: 'Untuk Kirana, saat kau sudah berani.' " +
  "Pagi ini tangannya berhenti di lipatan terakhir. " +
  "Di bawah, jalanan mulai ramai; di atas, langit memerah. " +
  "Kirana menarik napas, lalu membuka surat itu \u2014 bukan melipatnya. " +
  "Di dalamnya hanya satu kalimat: 'Ayah selalu menontonmu dari jendela seberang.' " +
  "Kirana menoleh. Jendela itu gelap, tapi gordennya bergerak, " +
  "seperti seseorang baru saja melambaikan tangan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space.
const chars = [...STORY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`story is ${chars} characters, outside the 1-1000 gate`);
}
if (STORY.trim().length === 0) {
  throw new Error("story is only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, STORY, "utf8");

// Verify the written file round-trips byte-identically.
const back = readFileSync(outFile, "utf8");
if (back !== STORY) {
  throw new Error("entry.txt did not round-trip byte-identically");
}

console.log(
  `wrote ${outFile}: ${chars} characters, ${Buffer.byteLength(STORY, "utf8")} bytes`,
);
