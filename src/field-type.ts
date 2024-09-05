import { equal } from "assert";

export type FieldType = {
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

export const fieldTypes: FieldType[] = [
  {
    id: FieldTypeEnum.TEXT,
    physicalName: "TEXT",
    logicalName: "Testo",
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.FORMATTED_TEXT,
    physicalName: "JSONB",
    logicalName: "Testo formattato",
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.EMAIL,
    physicalName: "VARCHAR(255)",
    logicalName: "Email",
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.HIDDEN_TEXT,
    physicalName: "TEXT",
    logicalName: "Testo Nascosto",
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.NUMBER,
    physicalName: "INTEGER",
    logicalName: "Numero Intero",
    jsonSchema: { type: "number" },
  },
  {
    id: FieldTypeEnum.DATE,
    physicalName: "DATE",
    logicalName: "Data",
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.MEDIA,
    physicalName: "INTEGER[]",
    logicalName: "Media",
    jsonSchema: { type: "object" }, //todo: add properties
  },
  {
    id: FieldTypeEnum.RELATION,
    physicalName: "INTEGER",
    logicalName: "Relazione",
    jsonSchema: { type: "object" }, //todo: add properties
  },
  {
    id: FieldTypeEnum.DECIMAL_NUMBER,
    physicalName: "DECIMAL(128, 64)",
    logicalName: "Numero Decimale",
    jsonSchema: { type: "number" },
  },
  {
    id: FieldTypeEnum.BOOLEAN,
    physicalName: "BOOLEAN",
    logicalName: "Booleano",
    jsonSchema: { type: "boolean" },
  },
];

export const getFieldTypeById = (id: number) => {
  const fieldType = fieldTypes.find((fieldType) => equal(fieldType.id, id));
  if (!fieldType) {
    console.error(`Field type with id ${id} not found`);
    throw new Error(`Field type with id ${id} not found`);
  }
  return fieldType;
};
