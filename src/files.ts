import { existsSync } from "fs";
import { mkdir, rmdir, writeFile } from "fs/promises";

export async function createDirIfNotExists(dir: string) {
  if (!existsSync(dir)) {
    await mkdir(dir);
  }
}

export async function removeDir(dir: string) {
  await rmdir(dir, { recursive: true });
}

export async function writeInFile(file: string, content: string) {
  await writeFile(file, content);
}
