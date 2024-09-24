import Configstore from "configstore";
import ConfigurationData from "./types/configuration-data";

export function getConfig() {
  const config = new Configstore("chow");
  const project = config.get("project") as string;
  const models = config.get("models") as Array<string>;
  const modelsDir = config.get("models-dir") as string;
  return { project, models, modelsDir } as ConfigurationData;
}

export function setConfig(data: ConfigurationData) {
  const config = new Configstore("chow");
  if (data.project) {
    config.set("project", data.project);
  }
  if (data.models) {
    config.set("models", data.models);
  }
  if (data.modelsDir) {
    config.set("models-dir", data.modelsDir);
  }
}

export function removeConfig(
  project: boolean,
  models: boolean,
  modelsDir: boolean
) {
  const config = new Configstore("chow");
  if (project) {
    config.delete("project");
  }
  if (models) {
    config.delete("models");
  }
  if (modelsDir) {
    config.delete("models-dir");
  }
}
