import { getSession } from "../session";
import { getApiUrl } from "../utils";
import { checkbox } from "@inquirer/prompts";
import ShortModel from "../types/short-model";
import { getConfig, setConfig } from "../configuration";

export default async function selectModel(all?: boolean) {
  const { project } = getConfig();
  const { accessToken } = await getSession();
  if (!project) {
    throw new Error("No project selected");
  }
  const response = await fetch(getApiUrl("models"), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      project: project,
    },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch models");
  }
  const models = (await response.json()) as Array<ShortModel>;

  if (all) {
    setConfig({ models: models.map((model) => model.physical_name) });
  } else {
    const selectedModels = await checkbox({
      message: "Select a model:",
      choices: models.map((model) => ({
        name: model.logical_name,
        value: model.physical_name,
      })),
    });
    if (!selectedModels || selectedModels.length === 0) {
      throw new Error("No models selected");
    }
    setConfig({ models: selectedModels });
  }
}
