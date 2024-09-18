import Configstore from "configstore";
import { getSession } from "../session";
import { getApiUrl } from "../utils";
import { checkbox } from "@inquirer/prompts";

export default async function selectModel() {
  const config = new Configstore("chow");
  const project = config.get("project");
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
  const models: Array<{
    id: number;
    logical_name: string;
    physical_name: string;
    description: string;
    section_id: number;
  }> = (await response.json()) as any;

  const selectedModels = await checkbox({
    message: "Select a model:",
    choices: models.map((model) => ({
      name: model.logical_name,
      value: model.physical_name,
    })),
  });
}
