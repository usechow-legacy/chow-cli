import { removeConfig, setConfig } from "../configuration";

export default function setDir(dir?: string) {
  if (dir) {
    setConfig({ modelsDir: dir });
  } else {
    removeConfig(false, false, true);
  }
}
