import { getConfig } from "../configuration";
import { createDirIfNotExists, writeInFile } from "../files";
import { createEnum } from "../utils";

export default async function generateEnum() {
  const { models, modelsDir } = getConfig();
  const fileContent = createEnum("ModelsEnum", models || []);
  await createDirIfNotExists(modelsDir || ".chow");
  await writeInFile(`${modelsDir || ".chow"}/models.ts`, fileContent);
}
