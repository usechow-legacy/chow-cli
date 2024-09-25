import { getConfig } from "../configuration";
import { getFieldTypeById } from "../field-type";
import { createDirIfNotExists, writeInFile } from "../files";
import { getSession } from "../session";
import FullModel from "../types/full-model";
import { createInterface, getApiUrl } from "../utils";

export default async function generateModels() {
  const { accessToken } = await getSession();
  const { project, models, modelsDir } = getConfig();
  if (!project) {
    throw new Error("No project selected");
  }
  if (!models || models.length === 0) {
    throw new Error("No models selected");
  }

  const fileContent: Array<string> = [
    "/*\n\tThis file was created by Chow.\n\tDO NOT MODIFY IT BY HAND\n*/",
  ];

  for (const model of models) {
    const response = await fetch(getApiUrl(`models/${model}`), {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        project: project,
      },
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch model ${model}`);
    }
    const data = (await response.json()) as FullModel;

    fileContent.push(
      "\n\n",
      await createInterface(
        data.physical_name,
        Object.fromEntries(
          data.fields
            .map((field) => {
              const propSchema = getFieldTypeById(
                field.type,
                field.relation?.destination_model
              ).jsonSchema;
              if (propSchema) {
                return [field.physical_name, propSchema];
              }
              return undefined;
            })
            .filter((field) => field !== undefined)
        ),
        data.fields
          .filter((field) => field.required)
          .map((field) => field.physical_name)
      )
    );
  }

  await createDirIfNotExists(modelsDir || ".chow");
  await writeInFile(`${modelsDir || ".chow"}/models.ts`, fileContent.join(""));
}
