import { readFile, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { webcrypto as crypto } from "node:crypto";

const SOURCE = "wssop/content.html";
const OUTPUT = "src/wssop.enc.json";
const ITERATIONS = 600_000;

function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const write = rl._writeToOutput.bind(rl);
  rl._writeToOutput = (text) => write(text.startsWith(question) ? text : "");
  return new Promise((resolve) =>
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    }),
  );
}

async function readPassword() {
  if (process.env.WSSOP_PASSWORD) {
    return process.env.WSSOP_PASSWORD;
  }
  const password = await ask("WSSOP password: ");
  if ((await ask("Confirm password: ")) !== password) {
    throw new Error("Passwords do not match.");
  }
  return password;
}

const toBase64 = (bytes) => Buffer.from(bytes).toString("base64");

const html = await readFile(SOURCE, "utf8");
const password = await readPassword();
if (password.length < 12) {
  throw new Error("Use a password of at least 12 characters; the ciphertext is public.");
}

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
  "deriveKey",
]);
const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
  material,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"],
);
const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(html));

const payload = { iterations: ITERATIONS, salt: toBase64(salt), iv: toBase64(iv), data: toBase64(new Uint8Array(data)) };
await writeFile(OUTPUT, `${JSON.stringify(payload, null, 2)}\n`);
console.log(`Encrypted ${SOURCE} -> ${OUTPUT}`);
