// Converts data/civics.csv into lib/civics-data.json, copying every cell
// verbatim. Run `npm run civics` after editing the CSV. Nothing here
// rewrites, trims beyond surrounding whitespace, or invents text.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const SRC = resolve("data/civics.csv");
const OUT = resolve("lib/civics-data.json");

// RFC 4180 parser: handles quoted fields, doubled quotes and newlines inside quotes.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += c;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

const REQUIRED = [
  "question",
  "correct",
  "wrong1",
  "wrong2",
  "wrong3",
  "category",
  "explanation",
  "question_en",
  "correct_en",
  "wrong1_en",
  "wrong2_en",
  "wrong3_en",
  "explanation_en",
];

const [header, ...body] = parseCsv(readFileSync(SRC, "utf8").replace(/^﻿/, ""));
const missing = REQUIRED.filter((c) => !header.includes(c));
if (missing.length) {
  throw new Error(`civics.csv is missing columns: ${missing.join(", ")}`);
}

const questions = body.map((cells, i) => {
  const get = (col) => (cells[header.indexOf(col)] ?? "").trim();
  const q = {
    id: i + 1,
    category: get("category"),
    sv: {
      question: get("question"),
      correct: get("correct"),
      wrong: [get("wrong1"), get("wrong2"), get("wrong3")],
      explanation: get("explanation"),
    },
    en: {
      question: get("question_en"),
      correct: get("correct_en"),
      wrong: [get("wrong1_en"), get("wrong2_en"), get("wrong3_en")],
      explanation: get("explanation_en"),
    },
  };
  for (const lang of ["sv", "en"]) {
    const blank = [q[lang].question, q[lang].correct, ...q[lang].wrong].some((s) => !s);
    if (blank) throw new Error(`Row ${i + 2}: blank ${lang} question or answer`);
  }
  return q;
});

writeFileSync(OUT, JSON.stringify(questions) + "\n");
console.log(`Wrote ${questions.length} questions to lib/civics-data.json`);
