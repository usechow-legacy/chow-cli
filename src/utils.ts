import { Field } from "./field-type";

export function createEnum(name: string, values: Array<string>) {
  return `export enum ${name} {
    ${values.map((v) => `${v},`).join("\n  ")}
    }`;
}

export function createInterface(name: string, fields: Array<Field>) {
  return;
}
