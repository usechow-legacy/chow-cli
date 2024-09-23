import { rmdir } from "fs/promises";
import { createDirIfNotExists, removeDir } from "../utils";

export default async function DeleteFiles() {
  await removeDir("models");
  await createDirIfNotExists("models");
}
