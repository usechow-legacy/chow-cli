import { compile, JSONSchema } from "json-schema-to-typescript";

export function createEnum(
  name: string,
  values: Array<{ key: string; value: string }>
) {
  return `export enum ${name} {${values.map((v) => `\n\t${v.key} = "${v.value}",`).join("")}\n}`;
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

export function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function getApiUrl(path: string) {
  return `https://api.usechow.com/v1/${path}`;
}
