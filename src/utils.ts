import { compile, JSONSchema } from "json-schema-to-typescript";
import { mkdir, rmdir, writeFile } from "fs/promises";
import { existsSync } from "fs";

export function createEnum(name: string, values: Array<string>) {
  return `export enum ${name} {
    ${values.map((v) => `${v},`).join("\n  ")}
    }`;
}

export function createInterface(
  name: string,
  dir: string,
  properties: JSONSchema,
  required: Array<string>
) {
  const jsonSchema: JSONSchema = {
    properties,
    required,
    additionalProperties: false,
  };
  compile(jsonSchema, name, {
    bannerComment: "/*\n\tDO NOT MODIFY IT BY HAND!\n*/",
  }).then(async (ts) => {
    createDirIfNotExists(dir);
    await writeFile(`${dir}/${name}.ts`, ts);
  });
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
