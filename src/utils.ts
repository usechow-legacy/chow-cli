import { compile, JSONSchema } from "json-schema-to-typescript";
import { mkdir, rmdir, writeFile } from "fs/promises";
import { existsSync } from "fs";

export function createEnum(name: string, values: Array<string>) {
  return `export enum ${name} {
    ${values.map((v) => `${v},`).join("\n  ")}
    }`;
}

export async function createInterface(
  name: string,
  properties: JSONSchema,
  required: Array<string>
) {
  const jsonSchema: JSONSchema = {
    properties,
    required,
    additionalProperties: false,
  };
  const interfaceText = await compile(jsonSchema, name, { bannerComment: "" });
  return interfaceText;
}

export async function createDirIfNotExists(dir: string) {
  if (!existsSync(dir)) {
    await mkdir(dir);
  }
}

export async function removeDir(dir: string) {
  await rmdir(dir, { recursive: true });
}

export function getApiUrl(path: string) {
  return `https://api.usechow.com/v1/${path}`;
}
