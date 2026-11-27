// Entry program for the 27 November world-news image.
// The picture is the whole entry, so this script just validates it
// and copies it unchanged to the output folder.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picturePath = join(here, "entry.png");

const ONE_MEBIBYTE = 1024 * 1024;

function checkPictureSize(bytes: number): void {
  if (bytes === 0) throw new Error("entry.png is empty");
  if (bytes > ONE_MEBIBYTE) {
    throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB limit`);
  }
}

checkPictureSize(statSync(picturePath).size);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(picturePath, join(outDir, "entry.png"));

// Closing note: the whole day's news lives in entry.png; this script only delivers that file, byte for byte.
