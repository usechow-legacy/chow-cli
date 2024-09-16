import { equal } from "assert";

export type Field = {
  id?: number;
  logicalName?: string;
  physicalName?: string;
  jsonSchema?: {
    type: string;
    properties?: object;
  };
  createdAt?: string;
  updatedAt?: string;
};

export enum FieldTypeEnum {
  TEXT = 0,
  FORMATTED_TEXT = 1,
  EMAIL = 2,
  HIDDEN_TEXT = 3,
  NUMBER = 4,
  DATE = 5,
  MEDIA = 6,
  RELATION = 7,
  DECIMAL_NUMBER = 8,
  BOOLEAN = 9,
}

export const fieldTypes: Field[] = [
  {
    id: FieldTypeEnum.TEXT,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.FORMATTED_TEXT,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.EMAIL,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.HIDDEN_TEXT,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.NUMBER,
    jsonSchema: { type: "number" },
  },
  {
    id: FieldTypeEnum.DATE,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.MEDIA,
    jsonSchema: { type: "object" }, //todo: add properties
  },
  {
    id: FieldTypeEnum.RELATION,
    jsonSchema: { type: "object" }, //todo: add properties
  },
  {
    id: FieldTypeEnum.DECIMAL_NUMBER,
    jsonSchema: { type: "number" },
  },
  {
    id: FieldTypeEnum.BOOLEAN,
    jsonSchema: { type: "boolean" },
  },
];

export const getFieldTypeById = (id: number) => {
  const fieldType = fieldTypes.find((fieldType) => fieldType.id === id);
  if (!fieldType) {
    console.error(`Field type with id ${id} not found`);
    throw new Error(`Field type with id ${id} not found`);
  }
  return fieldType;
};
