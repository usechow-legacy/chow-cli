import { getConfig } from "../configuration";
import { getSession } from "../session";
import { createDirIfNotExists, createInterface, getApiUrl } from "../utils";
import { getFieldTypeById } from "../field-type";
import FullModel from "../types/full-model";
import { writeFile } from "fs";

export default async function generateModels() {
  const { accessToken } = await getSession();
  const { project, models, modelsDir } = getConfig();
  if (!project) {
    throw new Error("No project selected");
  }
  if (!models || models.length === 0) {
    throw new Error("No models selected");
  }

  const fileContent: Array<string> = [];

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
  writeFile(
    `${modelsDir || ".chow"}/models.ts`,
    fileContent.join(""),
    (err) => {
      if (err) {
        throw new Error(`Failed to write file`);
      }
    }
  );
}
