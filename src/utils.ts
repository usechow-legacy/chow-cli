import { compile, JSONSchema } from "json-schema-to-typescript";
import { existsSync, mkdirSync, writeFileSync } from "fs";

export function createEnum(name: string, values: Array<string>) {
  return `export enum ${name} {
    ${values.map((v) => `${v},`).join("\n  ")}
    }`;
}

export function createInterface(
  name: string,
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
  }).then((ts) => {
    createDirIfNotExists("models");
    writeFileSync(`models/${name}.ts`, ts);
  });
}

function createDirIfNotExists(dir: string) {
  if (!existsSync(dir)) {
    mkdirSync(dir);
  }
}

export function getApiUrl(path: string) {
  return `https://api.usechow.com/v1/${path}`;
}
