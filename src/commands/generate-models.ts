import { getConfig } from "../configuration";
import { getSession } from "../session";
import { createInterface, getApiUrl } from "../utils";
import { createDirIfNotExists, writeInFile } from "../files";
import { getFieldTypeById } from "../field-type";
import FullModel from "../types/full-model";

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

  createDirIfNotExists(modelsDir || ".chow");
  writeInFile(`${modelsDir || ".chow"}/models.ts`, fileContent.join(""));
}
