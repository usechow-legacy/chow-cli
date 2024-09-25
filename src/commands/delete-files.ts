import { getConfig } from "../configuration";
import { createDirIfNotExists, removeDir } from "../files";

export default async function DeleteFiles() {
  const { modelsDir } = getConfig();
  await removeDir(modelsDir || ".chow");
  await createDirIfNotExists(modelsDir || ".chow");
}
