import { setConfig } from "../configuration";

export default function setDir(dir: string) {
  setConfig({ modelsDir: dir });
}
