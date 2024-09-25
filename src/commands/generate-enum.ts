import { getConfig } from "../configuration";
import { createDirIfNotExists, writeInFile } from "../files";
import { capitalize, createEnum } from "../utils";

export default async function generateEnum() {
  const { models, modelsDir } = getConfig();
  const fileContent = createEnum(
    "ModelsEnum",
    (models || []).map((m) => ({ key: capitalize(m), value: m }))
  );
  await createDirIfNotExists(modelsDir || ".chow");
  await writeInFile(`${modelsDir || ".chow"}/models-enum.ts`, fileContent);
}
