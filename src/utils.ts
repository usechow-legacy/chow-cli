import { compile, JSONSchema } from "json-schema-to-typescript";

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

export function getApiUrl(path: string) {
  return `https://api.usechow.com/v1/${path}`;
}
