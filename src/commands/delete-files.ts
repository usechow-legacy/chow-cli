import { rmdir } from "fs/promises";
import { createDirIfNotExists } from "../utils";

export default async function DeleteFiles() {
  await rmdir("models", { recursive: true });
  await createDirIfNotExists("models");
}
