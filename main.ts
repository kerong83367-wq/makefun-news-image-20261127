// The 27 November world-news image entry: the picture is the entry,
// so this script only carries it to the output folder, with a size check.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptFolder = dirname(fileURLToPath(import.meta.url));
const picture = join(scriptFolder, "entry.png");

const ONE_MEBIBYTE = 1024 * 1024;
const pictureBytes = statSync(picture).size;
if (pictureBytes > ONE_MEBIBYTE) {
  throw new Error(`entry.png is ${pictureBytes} bytes, over the 1 MiB limit`);
}
if (pictureBytes === 0) throw new Error("entry.png is empty");

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
copyFileSync(picture, join(destination, "entry.png"));

// Closing note: entry.png holds the whole story for 27 November; this script only delivers it, byte for byte.
