import Configstore from "configstore";
import { getSession } from "../session";
import { createInterface, getApiUrl } from "../utils";
import { getFieldTypeById } from "../field-type";
import FullModel from "../types/full-model";

export default async function generateModels() {
  const { accessToken } = await getSession();
  const config = new Configstore("chow");
  const project = config.get("project");
  const models = config.get("models") as string[];
  if (!project) {
    throw new Error("No project selected");
  }
  if (!models || models.length === 0) {
    throw new Error("No models selected");
  }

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
    createInterface(
      data.physical_name,
      Object.fromEntries(
        data.fields
          .map((field) => {
            const propSchema = getFieldTypeById(field.type).jsonSchema;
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
    );
  }
}
