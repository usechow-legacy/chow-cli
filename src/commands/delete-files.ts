import { rmdir } from "fs/promises";
import { createDirIfNotExists, removeDir } from "../utils";
import { getConfig } from "../configuration";

export default async function DeleteFiles() {
  const { modelsDir } = getConfig();
  await removeDir(modelsDir || "models");
  await createDirIfNotExists(modelsDir || "models");
}
